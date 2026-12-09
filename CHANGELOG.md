# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Changed
- Repositioned SMS-Vault as a unified offline-first digital infrastructure research framework.
- Clarified that Secure-Fetch is the current SMS-to-cloud prototype and that transactions, offline AI, and agricultural intelligence remain research workstreams.
- Added research, architecture, roadmap, and security-model documentation.


The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-07-04

### Added
- Complete repository restructuring into a professional, production-grade layout.
- Decoupled Firestore collection interactions into a dedicated `FirestoreService`.
- Reimplemented parsing into `command_parser.py` using enum-based command typing and custom command exception handlers.
- Consolidated all SMS responses inside `responses.py`.
- Implemented dual-format webhook parsing supporting standard Twilio Form-Data and custom JSON payloads in `sms_handler.py`.
- Added configuration loading via `dotenv` and type-safe `Settings` wrapper in `config.py`.
- Created comprehensive Docker workspace using `Dockerfile` and `docker-compose.yml` mapped to local live reloads.
- Configured GitHub CI/CD Actions pipeline running format (Black), import order (isort), lint (Flake8), and unit tests.
- Designed comprehensive test suite covering command parse logic, failure validation, and mock Firestore CRUD operations.
- Added professional markdown documents (`README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `LICENSE`).
