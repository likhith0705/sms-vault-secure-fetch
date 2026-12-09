"""Unit tests for FirestoreService and SMS Handler database routing."""

from unittest.mock import MagicMock

import pytest

from secure_fetch.firestore_service import FirestoreService
from secure_fetch.sms_handler import process_sms_request


@pytest.fixture
def mock_firestore_client() -> MagicMock:
    """Fixture returning a mocked Firestore client."""
    client = MagicMock()
    # Mock chain: client.collection().document()
    client.collection.return_value = client
    client.document.return_value = client
    return client



def test_firestore_get_document_success(mock_firestore_client: MagicMock) -> None:
    """Tests firestore get_document returns document content when it exists."""
    # Setup mock document snapshots
    mock_doc = MagicMock()
    mock_doc.exists = True
    mock_doc.to_dict.return_value = {"value": "secure_secret"}
    mock_firestore_client.get.return_value = mock_doc

    service = FirestoreService(client=mock_firestore_client)
    res = service.get_document("my_key")

    assert res == {"value": "secure_secret"}
    mock_firestore_client.collection.assert_called_once_with("vault")
    mock_firestore_client.document.assert_called_once_with("my_key")
    mock_firestore_client.get.assert_called_once()



def test_firestore_get_document_not_found(
    mock_firestore_client: MagicMock,
) -> None:
    """Tests firestore get_document returns None if document is missing."""
    mock_doc = MagicMock()
    mock_doc.exists = False
    mock_firestore_client.get.return_value = mock_doc

    service = FirestoreService(client=mock_firestore_client)
    res = service.get_document("missing_key")

    assert res is None



def test_firestore_set_document(mock_firestore_client: MagicMock) -> None:
    """Tests setting a document writes correct keys to firestore."""
    service = FirestoreService(client=mock_firestore_client)
    service.set_document("api_key", {"value": "abcd-1234"})

    mock_firestore_client.set.assert_called_once_with({"value": "abcd-1234"})



def test_firestore_delete_document_exists(mock_firestore_client: MagicMock) -> None:
    """Tests document deletion returns True when the document exists."""
    mock_doc = MagicMock()
    mock_doc.exists = True
    mock_firestore_client.get.return_value = mock_doc

    service = FirestoreService(client=mock_firestore_client)
    res = service.delete_document("my_key")

    assert res is True
    mock_firestore_client.delete.assert_called_once()



def test_firestore_delete_document_not_exists(
    mock_firestore_client: MagicMock,
) -> None:
    """Tests document deletion returns False when the document doesn't exist."""
    mock_doc = MagicMock()
    mock_doc.exists = False
    mock_firestore_client.get.return_value = mock_doc

    service = FirestoreService(client=mock_firestore_client)
    res = service.delete_document("missing_key")

    assert res is False
    mock_firestore_client.delete.assert_not_called()



def test_process_sms_request_get_found(mock_firestore_client: MagicMock) -> None:
    """Tests SMS processor correctly handles GET command success."""
    mock_doc = MagicMock()
    mock_doc.exists = True
    mock_doc.to_dict.return_value = {"value": "my_val"}
    mock_firestore_client.get.return_value = mock_doc

    service = FirestoreService(client=mock_firestore_client)
    reply = process_sms_request("GET test_key", service)

    assert "Data for 'test_key':" in reply
    assert "my_val" in reply



def test_process_sms_request_get_not_found(
    mock_firestore_client: MagicMock,
) -> None:
    """Tests SMS processor returns error reply when GET keyword is missing."""
    mock_doc = MagicMock()
    mock_doc.exists = False
    mock_firestore_client.get.return_value = mock_doc

    service = FirestoreService(client=mock_firestore_client)
    reply = process_sms_request("GET test_key", service)

    assert "no data found for the keyword 'test_key'" in reply
