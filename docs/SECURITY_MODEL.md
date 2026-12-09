# Security Model and Known Gaps

## Scope

This document describes security considerations for the current Secure-Fetch prototype and the proposed SMS-Vault research framework. It is not a certification or claim that the current prototype is production-secure.

## Current prototype trust boundaries

1. User handset and its SIM.
2. Mobile carrier and SMS delivery network.
3. Twilio SMS gateway and webhook service.
4. Publicly reachable HTTP function endpoint.
5. Application command parser and authorization logic.
6. Firestore project, credentials, and stored documents.
7. Logs, diagnostics, and deployment configuration.

## Known hardening priorities

The current handler parses Twilio form data and custom JSON requests and performs Firestore operations. The inspected handler does not itself demonstrate Twilio signature validation or sender-scoped authorization. Treat these as important gaps to verify and address before exposing sensitive operations.

- Validate provider webhook signatures using the provider's official verification method.
- Authenticate each sender; do not trust a caller-supplied phone number alone.
- Enforce per-user data isolation at the storage layer.
- Rate-limit requests and guard against SMS abuse and unexpected costs.
- Avoid logging message bodies, credentials, and sensitive identifiers.
- Use secret management rather than committing credentials or service-account keys.
- Define encryption at rest/in transit and key rotation responsibilities.
- Limit message size, command length, storage quotas, and retention.
- Make destructive operations explicit and auditable.
- Test malformed, replayed, duplicated, delayed, and reordered requests.

## Sensitive-data warning

Do not store real passwords, financial credentials, recovery codes, or highly sensitive personal data using the current prototype. A basic SMS command interface does not provide end-to-end secrecy, robust sender authentication, or guaranteed confidentiality from carriers and gateways.

## Research-specific threat areas

### Low-connectivity transactions
SIM swap, sender spoofing, replay, message duplication, out-of-order delivery, stolen devices, false success acknowledgments, stale account state, and double execution.

### SMS-mediated AI
Sensitive prompt leakage to carriers/gateways/providers, abuse and cost exhaustion, prompt injection through untrusted input, misleading outputs, and stale knowledge.

### Agricultural data
Data tampering, stale or misattributed prices, unit/grade ambiguity, spoofed sources, and false claims of live market data.

## Reporting vulnerabilities

Please do not publish exploit details or secrets in public issues. Contact the repository maintainer privately through the contact options on the GitHub profile/repository. Include affected component, impact, reproduction details, and a safe way to follow up.
