# SMS-Vault Research Roadmap

This roadmap describes intended research and engineering work. It is not a claim that planned capabilities are implemented.

## Status legend
- **Prototype:** executable code currently exists in this repository.
- **Research:** investigating feasibility, constraints, and design choices.
- **Planned:** scoped direction awaiting implementation.
- **Validated:** supported by repeatable tests or documented evidence.

## Foundation — Secure-Fetch (Prototype)

Current repository functionality:
- Receive SMS-gateway webhook payloads or custom JSON requests.
- Parse STORE, GET, and DELETE commands.
- Use Google Cloud Firestore for text document CRUD operations.
- Return TwiML for Twilio-style requests and plain text for custom clients.
- Run unit tests against mocked database behavior.

Priority hardening:
- Validate Twilio request signatures.
- Authenticate senders and isolate each user's data.
- Add rate limits, command limits, and safe error handling.
- Review logs to avoid leaking message bodies or secrets.
- Define encryption, key management, retention, and deletion semantics.
- Add end-to-end integration tests using test credentials.

## Workstream A — Secure low-connectivity transactions (Research / Planned)

Research questions:
- Which operations can safely be accepted offline and which must wait for an authoritative server?
- How should requests be authenticated and signed on constrained devices?
- How should the system handle duplicate delivery, replay, delayed delivery, expiry, and out-of-order messages?
- Which transaction states should be visible: queued, received, pending, committed, rejected, reconciled?
- How can eventual synchronization avoid duplicate execution and conflicting updates?
- What safeguards are required for financial or other high-impact actions?

Planned outputs:
1. Threat model and trust-boundary diagram.
2. Protocol and transaction-state specification.
3. Idempotency and replay-protection prototype.
4. Failure-mode and retry test suite.
5. Explicit list of operations safe to queue versus operations requiring online authorization.

**Safety constraint:** Do not represent a queued or locally recorded request as a completed financial transaction. Do not attempt offline balance transfers or double-spend-sensitive operations without a sound authorization and reconciliation design.

## Workstream B — Offline and SMS-mediated AI (Research / Planned)

Two distinct modes will be evaluated.

### Local offline inference
- Identify target hardware and memory/compute budgets.
- Benchmark small and quantized models.
- Measure model size, peak memory, latency, energy use, and task quality.
- Explore local retrieval over preloaded reference content.
- Define model update and stale-knowledge behavior.

### SMS-mediated AI access
- Design compact command/response interactions suitable for basic phones.
- Treat SMS as a transport to a connected gateway/backend, not as local model execution.
- Evaluate message length, multipart messages, latency, cost, privacy, abuse prevention, and regional-language support.
- Return brief answers with source and freshness metadata for changing information.

Planned outputs:
1. Hardware and model feasibility matrix.
2. Reproducible benchmark scripts.
3. SMS interaction protocol prototype.
4. Privacy and safety review.

## Workstream C — Agricultural information access (Research / Planned)

Research questions:
- Which official or otherwise verifiable sources provide commodity and mandi prices?
- What are data licensing, update frequency, coverage, and API availability constraints?
- How can commodity names, grades, units, markets, and dates be represented unambiguously?
- Which regional languages and SMS interaction patterns are most usable?
- How should stale, missing, or conflicting prices be communicated?

Planned outputs:
1. Data-source inventory with provenance and terms.
2. Normalized schema: commodity, variety/grade, market, location, unit, price range, source, observed-at timestamp.
3. SMS command and response design.
4. Prototype backed by a verifiable data source.
5. Usability and comprehension evaluation with intended users.

**Data integrity constraint:** Never fabricate live crop rates. Always identify source and timestamp; show an explicit unavailable/stale state when data cannot be verified.

## Workstream D — Shared framework foundations (Research / Planned)

- Define transport adapter interfaces.
- Define request envelope, identity, authorization, expiry, idempotency, and trace identifiers.
- Define durable queue and synchronization semantics.
- Separate local storage and remote storage adapters.
- Document connectivity modes and capability negotiation.
- Add architecture decision records and conformance tests.

## Suggested implementation sequence
1. Secure the existing Secure-Fetch prototype and document its true trust boundaries.
2. Define reusable request/transport contracts without breaking existing commands.
3. Build a non-financial transaction simulator to test idempotency and reconciliation.
4. Benchmark local AI on explicitly selected hardware.
5. Validate agricultural data sources before building a price-response service.
6. Integrate only modules with working tests, documentation, and stated limitations.

## How progress will be measured
- Security: verified signatures, authorization coverage, replay/duplicate tests, and documented threats.
- Reliability: behavior under delay, duplication, loss, reordering, and intermittent connectivity.
- Offline AI: repeatable latency, memory, energy, and task-quality measurements.
- Agriculture: source provenance, freshness, coverage, correctness, and usability.
- Open source: reproducible setup, CI, contribution documentation, issue triage, and external review.
