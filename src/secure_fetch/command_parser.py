"""Command Parser module for Secure-Fetch.

Parses raw SMS messages into structured commands and performs input validation.
Defines standard errors for invalid commands, missing keywords, and missing values.
"""

from dataclasses import dataclass
from enum import Enum, auto
from typing import List, Optional


class CommandType(Enum):
    """Supported SMS database commands."""

    GET = auto()
    STORE = auto()
    DELETE = auto()


class CommandError(Exception):
    """Base exception class for command-related errors."""


class InvalidCommandError(CommandError):
    """Raised when an unrecognized command is sent."""


class MissingKeywordError(CommandError):
    """Raised when a command requires a keyword but none is provided."""


class MissingValueError(CommandError):
    """Raised when a STORE command is issued without a value."""


@dataclass(frozen=True)
class ParsedCommand:
    """Represents a structured and validated SMS command."""

    command_type: CommandType
    keyword: str
    value: Optional[str] = None


def parse_sms_body(sms_text: Optional[str]) -> ParsedCommand:
    """Parses raw text from an SMS into a structured ParsedCommand object.

    Args:
        sms_text: The incoming text message.

    Returns:
        A ParsedCommand object.

    Raises:
        InvalidCommandError: If the message starts with an invalid command.
        MissingKeywordError: If the command is GET, STORE, or DELETE but is missing
          the keyword parameter.
        MissingValueError: If the command is STORE but is missing the value parameter.
    """
    if not sms_text or not sms_text.strip():
        raise InvalidCommandError("No command text provided.")

    # Split command by whitespace
    parts: List[str] = sms_text.strip().split()
    raw_command = parts[0].upper()

    # Map raw command string to CommandType enum
    if raw_command == "GET":
        cmd_type = CommandType.GET
    elif raw_command == "STORE":
        cmd_type = CommandType.STORE
    elif raw_command == "DELETE":
        cmd_type = CommandType.DELETE
    else:
        raise InvalidCommandError(f"Unrecognized command: '{parts[0]}'")

    # Validate Keyword
    if len(parts) < 2:
        raise MissingKeywordError(f"Keyword is missing for command '{raw_command}'.")

    keyword = parts[1]

    # Validate Value (only required for STORE command)
    value: Optional[str] = None
    if cmd_type == CommandType.STORE:
        if len(parts) < 3:
            raise MissingValueError(
                f"Value is missing for STORE command. Format: STORE <keyword> <value>"
            )
        # Combine all subsequent parts into a single string for value
        value = " ".join(parts[2:])

    return ParsedCommand(command_type=cmd_type, keyword=keyword, value=value)
