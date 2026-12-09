"""Configuration module for Secure-Fetch.

Loads and validates environment variables required for GCP and Twilio integrations.
Supports local development by loading from a `.env` file if present.
"""

import os
from dataclasses import dataclass
from typing import Optional

from dotenv import load_dotenv

# Load environment variables from .env file if it exists (for local development)
load_dotenv()


@dataclass(frozen=True)
class Settings:
    """Application settings loaded from environment variables."""

    # GCP & Firestore Settings
    gcp_project_id: Optional[str] = os.getenv("GCP_PROJECT_ID")
    firestore_collection: str = os.getenv("FIRESTORE_COLLECTION", "vault")

    # Twilio Settings (Optional, depending on validation settings)
    twilio_account_sid: Optional[str] = os.getenv("TWILIO_ACCOUNT_SID")
    twilio_auth_token: Optional[str] = os.getenv("TWILIO_AUTH_TOKEN")
    twilio_phone_number: Optional[str] = os.getenv("TWILIO_PHONE_NUMBER")

    @property
    def is_twilio_configured(self) -> bool:
        """Check if Twilio credentials are fully configured."""
        return bool(self.twilio_account_sid and self.twilio_auth_token)


# Global settings instance
settings = Settings()
