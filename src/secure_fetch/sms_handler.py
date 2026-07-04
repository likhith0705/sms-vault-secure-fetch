"""SMS Handler module for Secure-Fetch.

Extracts command payloads from HTTP requests, processes commands using
the command parser and firestore service, and returns formatted responses.
Supports both Twilio form-data webhooks and custom JSON payloads.
"""

import logging
from typing import Any, Dict, Optional, Tuple

from secure_fetch.command_parser import (
    CommandError,
    CommandType,
    InvalidCommandError,
    MissingKeywordError,
    MissingValueError,
    parse_sms_body,
)
from secure_fetch.firestore_service import FirestoreService
from secure_fetch.responses import (
    DELETE_NOT_FOUND,
    DELETE_SUCCESS,
    GET_NOT_FOUND,
    GET_SUCCESS,
    INVALID_COMMAND,
    SERVER_ERROR,
    STORE_SUCCESS,
    build_error_response,
)
from secure_fetch.utils import format_twiml

logger = logging.getLogger(__name__)


def process_sms_request(request_data: str, firestore_service: FirestoreService) -> str:
    """Parses and executes a command text, returning the response message.

    Args:
        request_data: Raw SMS text command.
        firestore_service: Firestore database service client.

    Returns:
        String response containing the operation results or validation errors.
    """
    try:
        # Parse the command
        parsed = parse_sms_body(request_data)
        keyword = parsed.keyword

        if parsed.command_type == CommandType.GET:
            doc_data = firestore_service.get_document(keyword)
            if doc_data and "value" in doc_data:
                return GET_SUCCESS.format(keyword=keyword, value=doc_data["value"])
            return GET_NOT_FOUND.format(keyword=keyword)

        elif parsed.command_type == CommandType.STORE:
            firestore_service.set_document(keyword, {"value": parsed.value})
            return STORE_SUCCESS.format(keyword=keyword)

        elif parsed.command_type == CommandType.DELETE:
            deleted = firestore_service.delete_document(keyword)
            if deleted:
                return DELETE_SUCCESS.format(keyword=keyword)
            return DELETE_NOT_FOUND.format(keyword=keyword)

        # Fallback for unhandled command type
        return INVALID_COMMAND

    except InvalidCommandError as exc:
        logger.warning("Invalid command parsed: %s", exc)
        return INVALID_COMMAND
    except (MissingKeywordError, MissingValueError) as exc:
        logger.warning("Command syntax validation failed: %s", exc)
        return build_error_response(str(exc))
    except Exception as exc:
        logger.exception("Unexpected error during database operations: %s", exc)
        return SERVER_ERROR


def handle_sms_request(
    request: Any, firestore_service: Optional[FirestoreService] = None
) -> Tuple[str, int, Dict[str, str]]:
    """Flask-compatible entrypoint to process incoming HTTP requests.

    Extracts incoming SMS payload from forms, query parameters, or JSON payloads
    and routes them through the secure-fetch engine.

    Args:
        request: Flask Request object.
        firestore_service: Optional FirestoreService instance.

    Returns:
        A tuple of (response_body, status_code, headers).
    """
    if firestore_service is None:
        firestore_service = FirestoreService()

    incoming_msg = ""
    is_twilio = False

    # 1. Parse standard Twilio Webhook (application/x-www-form-urlencoded)
    if request.form:
        incoming_msg = request.form.get("Body", "").strip()
        is_twilio = True
        logger.info(
            "Parsed Twilio webhook request. From: %s, Body: '%s'",
            request.form.get("From"),
            incoming_msg,
        )

    # 2. Parse custom JSON payload (as used in existing Android client)
    if not incoming_msg and request.is_json:
        request_json = request.get_json(silent=True) or {}
        # Try 'message' key first, then fallback to 'Body'
        incoming_msg = (
            request_json.get("message") or request_json.get("Body") or ""
        ).strip()
        logger.info("Parsed JSON payload. Message: '%s'", incoming_msg)

    # 3. Fallback: Parse query parameters
    if not incoming_msg and request.args:
        incoming_msg = request.args.get("Body", "").strip()
        if incoming_msg:
            is_twilio = "From" in request.args
            logger.info("Parsed query parameters. Message: '%s'", incoming_msg)

    # If message is still empty
    if not incoming_msg:
        logger.warning(
            "Empty message body in request. Headers: %s, Args: %s",
            dict(request.headers),
            dict(request.args),
        )
        response_text = INVALID_COMMAND
    else:
        response_text = process_sms_request(incoming_msg, firestore_service)

    # Build response format
    if is_twilio:
        # Twilio requests expect TwiML XML
        return (
            format_twiml(response_text),
            200,
            {"Content-Type": "text/xml; charset=utf-8"},
        )

    # Custom Android client expects plain text
    return response_text, 200, {"Content-Type": "text/plain; charset=utf-8"}
