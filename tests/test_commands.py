"""Unit tests for the command parser module."""

import pytest

from secure_fetch.command_parser import (
    CommandType,
    InvalidCommandError,
    MissingKeywordError,
    MissingValueError,
    parse_sms_body,
)


def test_parse_valid_get() -> None:
    """Tests that a valid GET command is parsed successfully."""
    parsed = parse_sms_body("GET wifi")
    assert parsed.command_type == CommandType.GET
    assert parsed.keyword == "wifi"
    assert parsed.value is None



def test_parse_valid_get_case_insensitive() -> None:
    """Tests that command parsing is case-insensitive."""
    parsed = parse_sms_body("get WiFi")
    assert parsed.command_type == CommandType.GET
    assert parsed.keyword == "WiFi"
    assert parsed.value is None



def test_parse_valid_store() -> None:
    """Tests that a valid STORE command with value is parsed successfully."""
    parsed = parse_sms_body("STORE database_pass root123!")
    assert parsed.command_type == CommandType.STORE
    assert parsed.keyword == "database_pass"
    assert parsed.value == "root123!"



def test_parse_store_with_multi_word_value() -> None:
    """Tests that STORE command merges all trailing words into value."""
    parsed = parse_sms_body("STORE message hello world secure fetch")
    assert parsed.command_type == CommandType.STORE
    assert parsed.keyword == "message"
    assert parsed.value == "hello world secure fetch"



def test_parse_valid_delete() -> None:
    """Tests that a valid DELETE command is parsed successfully."""
    parsed = parse_sms_body("DELETE session_key")
    assert parsed.command_type == CommandType.DELETE
    assert parsed.keyword == "session_key"
    assert parsed.value is None



def test_parse_invalid_command() -> None:
    """Tests that an unrecognized command raises InvalidCommandError."""
    with pytest.raises(InvalidCommandError) as exc_info:
        parse_sms_body("UPDATE key value")
    assert "Unrecognized command" in str(exc_info.value)



def test_parse_empty_message() -> None:
    """Tests that an empty message raises InvalidCommandError."""
    with pytest.raises(InvalidCommandError):
        parse_sms_body("")
    with pytest.raises(InvalidCommandError):
        parse_sms_body("   ")



def test_parse_get_missing_keyword() -> None:
    """Tests that GET command missing keyword raises MissingKeywordError."""
    with pytest.raises(MissingKeywordError) as exc_info:
        parse_sms_body("GET")
    assert "Keyword is missing" in str(exc_info.value)



def test_parse_store_missing_keyword() -> None:
    """Tests that STORE command missing keyword raises MissingKeywordError."""
    with pytest.raises(MissingKeywordError):
        parse_sms_body("STORE")



def test_parse_store_missing_value() -> None:
    """Tests that STORE command missing value raises MissingValueError."""
    with pytest.raises(MissingValueError) as exc_info:
        parse_sms_body("STORE key")
    assert "Value is missing" in str(exc_info.value)
