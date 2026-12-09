"""Firestore Service module for Secure-Fetch.

Provides abstraction for interacting with Google Cloud Firestore database collections.
Handles logging and clean exception parsing.
"""

import logging
from typing import Any, Dict, Optional

from google.cloud import firestore

from secure_fetch.config import settings

logger = logging.getLogger(__name__)


class FirestoreService:
    """Service class encapsulating CRUD operations for Firestore."""

    def __init__(
        self,
        client: Optional[firestore.Client] = None,
        collection_name: Optional[str] = None,
    ) -> None:
        """Initializes the FirestoreService.

        Args:
            client: Optional pre-configured firestore Client. If None, it will be
              initialized lazily.
            collection_name: Optional custom collection name. Defaults to settings value.
        """
        self._client = client
        self.collection_name = collection_name or settings.firestore_collection

    @property
    def client(self) -> firestore.Client:
        """Lazily initializes and returns the Firestore client."""
        if self._client is None:
            logger.info("Initializing Google Cloud Firestore client...")
            # Initialize with custom project ID if provided, otherwise auto-detect
            if settings.gcp_project_id:
                self._client = firestore.Client(project=settings.gcp_project_id)
            else:
                self._client = firestore.Client()
        return self._client

    def get_document(self, document_id: str) -> Optional[Dict[str, Any]]:
        """Retrieves a document from the collection by its ID.

        Args:
            document_id: The document/keyword ID to search.

        Returns:
            The document dictionary containing values, or None if not found.
        """
        logger.info(
            "Fetching document '%s' from collection '%s'...",
            document_id,
            self.collection_name,
        )
        try:
            doc_ref = self.client.collection(self.collection_name).document(document_id)
            doc = doc_ref.get()
            if doc.exists:
                data = doc.to_dict()
                logger.info("Document '%s' retrieved successfully.", document_id)
                return data
            logger.warning("Document '%s' not found.", document_id)
            return None
        except Exception as exc:
            logger.exception(
                "Error retrieving document '%s' from Firestore: %s",
                document_id,
                exc,
            )
            raise

    def set_document(self, document_id: str, data: Dict[str, Any]) -> None:
        """Creates or updates a document in the collection.

        Args:
            document_id: The document/keyword ID.
            data: Key-value pairs to store in the document.
        """
        logger.info(
            "Storing data in document '%s' inside collection '%s'...",
            document_id,
            self.collection_name,
        )
        try:
            doc_ref = self.client.collection(self.collection_name).document(document_id)
            doc_ref.set(data)
            logger.info("Document '%s' stored/updated successfully.", document_id)
        except Exception as exc:
            logger.exception(
                "Error storing document '%s' in Firestore: %s", document_id, exc
            )
            raise

    def delete_document(self, document_id: str) -> bool:
        """Deletes a document from the collection if it exists.

        Args:
            document_id: The document/keyword ID to delete.

        Returns:
            True if the document was found and deleted, False if it did not exist.
        """
        logger.info(
            "Attempting to delete document '%s' from collection '%s'...",
            document_id,
            self.collection_name,
        )
        try:
            doc_ref = self.client.collection(self.collection_name).document(document_id)
            doc = doc_ref.get()
            if doc.exists:
                doc_ref.delete()
                logger.info("Document '%s' deleted successfully.", document_id)
                return True
            logger.warning("Cannot delete. Document '%s' does not exist.", document_id)
            return False
        except Exception as exc:
            logger.exception(
                "Error deleting document '%s' from Firestore: %s", document_id, exc
            )
            raise
