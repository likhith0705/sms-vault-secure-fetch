# Security Policy

## Scope

The current executable component is Secure-Fetch, an SMS-to-cloud text retrieval prototype. SMS-Vault's offline transaction, offline AI, and agricultural information workstreams are research directions and should not be treated as production-ready services.

## Supported Versions

| Version | Support |
| --- | --- |
| 1.0.x | Security reports accepted |

## Reporting a Vulnerability

Please do not open a public issue for an unpatched vulnerability or include exploit details, credentials, phone numbers, or personal data in a public discussion.

Use GitHub's private vulnerability reporting feature for this repository when available. Otherwise, contact the maintainer privately using the contact options on the repository owner's GitHub profile.

Include the affected component, potential impact, reproducible steps, and any suggested mitigation. Please allow maintainers reasonable time to investigate before public disclosure.

## Deployment Warning

The current prototype should not be used to store production passwords, financial credentials, recovery codes, or other high-sensitivity secrets. Review [the security model and known gaps](docs/SECURITY_MODEL.md) before deploying or extending the system.
