"""Main Google Cloud Function Entrypoint for Secure-Fetch.

Defines the HTTP handler for incoming SMS events and sets up global logging.
"""

from typing import Any, Dict, Tuple

from secure_fetch.sms_handler import handle_sms_request
from secure_fetch.utils import setup_logging

# Setup root logging once upon module import
setup_logging()


def manage_vault_android(request: Any) -> Tuple[str, int, Dict[str, str]]:
    """Google Cloud Function Entrypoint.

    Processes HTTP requests representing incoming SMS texts. Supports standard
    Twilio webhooks and custom client payloads.

    Args:
        request: The Flask request object.

    Returns:
        A tuple of (response_body, status_code, headers).
    """
    return handle_sms_request(request)
