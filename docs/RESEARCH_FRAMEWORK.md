# SMS-Vault Research Framework

## 1. Research motivation

A large class of digital services assumes persistent internet connectivity, a capable smartphone, and continuous access to remote infrastructure. Those assumptions are not universal. Users may have only a basic phone, intermittent cellular coverage, limited data budgets, or a need to operate in environments where internet access is unavailable.

SMS-Vault investigates a modular infrastructure framework for selected digital workflows under these constraints. The research combines three pillars—secure low-connectivity transactions, offline and SMS-mediated AI, and agricultural information access—with a shared foundation for transport, identity, authorization, storage, and synchronization.

## 2. Operating modes and terminology

The project distinguishes the following modes because they provide different technical guarantees:

- **SMS-accessible:** a user interacts through SMS. The handset may not need mobile data, but cellular SMS delivery and any remote gateway/backend still require connectivity.
- **Intermittent connectivity:** the endpoint periodically reconnects. Requests can be queued and synchronized later.
- **Local offline operation:** the device or edge system performs a supported operation using locally available code and data, without a live backend.
- **Fully disconnected operation:** the complete workflow is performed without an external network path. Only narrowly defined operations can be supported.
- **Store-and-forward:** requests are durably retained and forwarded when a communication path becomes available.
- **Eventual synchronization:** local and remote state may temporarily differ and must converge according to explicit conflict rules.

## 3. Pillar I — Secure low-connectivity transactions

### Research question
How can selected workflows accept requests under intermittent or absent connectivity while preserving integrity, preventing duplicate execution, and communicating authoritative transaction status?

### Research areas
- Request identity, authentication, authorization, and integrity.
- Durable queues and retry policies.
- Idempotency keys and duplicate delivery handling.
- Expiry, replay protection, ordering, and delayed messages.
- Transaction state models: created, queued, delivered, received, pending, committed, rejected, reconciled.
- Signed receipts and verifiable status.
- Conflict resolution and synchronization with an authoritative service.
- Threats including SIM swap, spoofing, stolen devices, compromised gateways, and replay.

### Evaluation
Use a simulator and non-financial test operations first. Test message loss, duplication, reordering, delay, endpoint restarts, and conflicting updates. Measure correctness, recovery behavior, duplicate execution, and clarity of status reporting.

### Safety boundary
A disconnected device cannot independently know the latest remote balance or guarantee prevention of double spending. A queued request must never be represented as a completed transaction. Financial deployment requires a separate threat model, authorization design, regulatory review, and controlled pilot.

## 4. Pillar II — Offline and SMS-mediated AI

### Research question
Which useful AI tasks can run locally on constrained hardware, and which can be exposed to basic phones through a low-bandwidth SMS interface?

### Track A: Local offline inference
- Select representative target devices and edge hardware.
- Evaluate compact and quantized models.
- Benchmark model footprint, memory, latency, energy use, and task quality.
- Explore retrieval over preloaded, versioned reference material.
- Define update, provenance, and stale-knowledge behavior.

### Track B: SMS-mediated remote inference
- Define concise command/response interactions.
- Route messages through an SMS gateway to a connected inference backend.
- Evaluate message length, multipart delivery, latency, cost, privacy, abuse controls, and language support.
- Communicate that the response is remotely generated and may be delayed or unavailable.

### Evaluation
Publish reproducible benchmark configurations and compare quality, latency, memory, energy, and operating cost. Evaluate language usability and safe failure behavior.

### Terminology boundary
SMS-mediated access to a remote model is not offline AI. Local offline inference requires the model and required reference data to be present on the device or nearby edge hardware.

## 5. Pillar III — Agricultural intelligence for basic phones

### Research question
How can farmers using basic phones access trustworthy, timely crop and commodity market information without requiring a smartphone application or mobile-data connection?

### Research areas
- Identify authoritative or verifiable market-price sources.
- Record data licensing, coverage, update frequency, and access constraints.
- Normalize commodity, variety/grade, market, location, unit, price range, source, and observation timestamp.
- Design short SMS queries and responses.
- Evaluate Kannada and other regional-language terminology and usability.
- Communicate missing, stale, ambiguous, or conflicting records transparently.

### Evaluation
Measure source coverage, data freshness, price and unit correctness, response latency, SMS length, language comprehension, and usability with intended users.

### Data-integrity boundary
Do not fabricate or imply live prices when the source is unavailable. Each result should carry market, unit, source, and timestamp; stale or missing data must be identified explicitly.

## 6. Shared framework hypothesis

A modular system that separates transport, identity, domain logic, durable queues, storage, and synchronization can support multiple low-connectivity applications without coupling each application to one SMS provider or cloud platform.

This is a research hypothesis. It will be evaluated through independent modules, shared interfaces, failure-mode testing, and reproducible deployment experiments.

## 7. Cross-cutting requirements

- Explicit trust boundaries and threat models.
- Least-privilege authorization and per-user data isolation.
- Secure credential and key lifecycle.
- Privacy-aware logging and data minimization.
- Durable queues and idempotent processing.
- Clear operation status and recovery behavior.
- Source provenance and timestamps for changing information.
- Accessible interactions for basic phones and regional languages.
- Reproducible tests, benchmarks, and architecture decisions.

## 8. Current implementation boundary

The current repository contains Secure-Fetch, an SMS-to-cloud text retrieval prototype using a Python HTTP handler, a Twilio webhook integration, and Firestore. It demonstrates a low-data handset interaction path, not a fully disconnected backend.

The three pillars are research directions. Their production readiness must be demonstrated by working code, threat models, tests, benchmarks, and documented limitations—not by architecture diagrams or project descriptions alone.
