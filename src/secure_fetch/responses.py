"""SMS Responses module for Secure-Fetch.

Provides standardized user-friendly templates for SMS replies.
"""

# Common Help Text
HELP_INSTRUCTION = (
    "Valid Commands:\n"
    "- GET <keyword>\n"
    "- STORE <keyword> <value>\n"
    "- DELETE <keyword>"
)

# Success Responses
GET_SUCCESS = "Data for '{keyword}':\n{value}"
STORE_SUCCESS = "Success! Data for '{keyword}' has been stored."
DELETE_SUCCESS = "Success! Data for '{keyword}' has been deleted."

# Error Responses
GET_NOT_FOUND = "Sorry, no data found for the keyword '{keyword}'."
DELETE_NOT_FOUND = "Cannot delete. No data found for the keyword '{keyword}'."
INVALID_COMMAND = f"Invalid command.\n{HELP_INSTRUCTION}"
KEYWORD_MISSING = "Error: Keyword is missing.\nUsage: {command} <keyword> [value]"
VALUE_MISSING = "Error: Value is missing.\nUsage: STORE <keyword> <value>"
SERVER_ERROR = (
    "A server error occurred while processing your request. Please try again later."
)


def build_error_response(error_message: str) -> str:
    """Builds a formatted error reply.

    Args:
        error_message: Brief explanation of the error.

    Returns:
        Formatted error message string.
    """
    return f"{error_message}\n\n{HELP_INSTRUCTION}"
