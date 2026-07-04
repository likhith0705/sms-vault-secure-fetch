"""Utility functions for Secure-Fetch.

Includes logging configuration and TwiML XML generators.
"""

import logging
import sys
from xml.sax.saxutils import escape


def setup_logging(level: int = logging.INFO) -> None:
    """Configures the root logger for standard stdout output.

    Ensures that logging statements format correctly in local development and
    GCP cloud run environments.
    """
    logger = logging.getLogger()
    # Remove existing handlers to prevent duplicates
    if logger.handlers:
        for handler in logger.handlers:
            logger.removeHandler(handler)

    handler = logging.StreamHandler(sys.stdout)
    formatter = logging.Formatter(
        "[%(asctime)s] %(levelname)s in %(module)s (%(filename)s:%(lineno)d): %(message)s"
    )
    handler.setFormatter(formatter)
    logger.addHandler(handler)
    logger.setLevel(level)


def format_twiml(message_text: str) -> str:
    """Wraps message text into a valid Twilio TwiML XML response structure.

    Args:
        message_text: The response body to be sent back as an SMS.

    Returns:
        A TwiML XML string.
    """
    escaped_msg = escape(message_text)
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        "<Response>\n"
        f"    <Message>{escaped_msg}</Message>\n"
        "</Response>"
    )
