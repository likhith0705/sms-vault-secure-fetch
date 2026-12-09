# Contributing to SMS-Vault

Thank you for your interest in contributing to SMS-Vault, an offline-first digital infrastructure research framework. The current executable component is Secure-Fetch; other pillars are research directions until implemented and tested. We welcome contributions from developers of all skill levels. Contributions can improve the existing prototype, review research assumptions, add tests, or help develop validated low-connectivity components.

---

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md) in all your interactions with this project.

## How Can I Contribute?

### 1. Reporting Bugs
- Search existing issues to verify the bug hasn't already been reported.
- If you find a new bug, create a new issue using our [Bug Report Template](.github/ISSUE_TEMPLATE/bug_report.md).
- Provide a clear and detailed description, steps to reproduce, and logs if possible.

### 2. Suggesting Enhancements
- If you have an idea for a feature, open a new issue using our [Feature Request Template](.github/ISSUE_TEMPLATE/feature_request.md).
- Describe the feature, its motivation, and potential alternatives.

### 3. Submitting Pull Requests
- Fork the repository and create your branch from `main`.
- Install development dependencies:
  ```bash
  pip install -e .[dev]
  ```
- Write tests to cover your changes.
- Ensure all tests pass and code style guidelines are met before opening a PR:
  ```bash
  # Format verification
  black --check src/ tests/
  isort --check-only src/ tests/
  
  # Linter check
  flake8 src/ tests/ --max-line-length=88 --extend-ignore=E203
  
  # Run unit tests
  pytest
  ```
- Submit a Pull Request using our [Pull Request Template](PULL_REQUEST_TEMPLATE.md).

## Code Style & Formatting

We strictly enforce the following coding style standards:
- **Formatting**: We use `black` for formatting.
- **Import Sorting**: We use `isort` to organize imports.
- **Linting**: We follow PEP8 guidelines, verified using `flake8`.
- **Type Hints**: All function signatures must include type hints.
- **Docstrings**: Provide Google-style docstrings for all classes, methods, and functions.

## Local Development with Docker

To test the application locally inside the Docker container:
1. Ensure Docker is running.
2. Build and start the container:
   ```bash
   docker compose up --build
   ```
3. Test using `curl` or a REST client (e.g. Postman) at `http://localhost:8080`.
