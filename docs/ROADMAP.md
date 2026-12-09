# SMS-Vault V2 — Research and Development Roadmap

This roadmap describes intended work. Status labels distinguish current implementation from planned research and development.

## Current baseline

**Prototype:** Secure-Fetch supports SMS-to-cloud text operations through a Python HTTP handler, Twilio integration, and Firestore. It is not a complete offline-first platform and is not suitable for sensitive production data without security hardening.

## Phase 0 — Research and repository foundation

- Publish the central research problem and three pillars.
- Document current implementation and limitations.
- Define connectivity modes and shared architecture.
- Create threat-model and architecture decision records.
- Establish reproducible development and testing instructions.

**Exit evidence:** clear project scope, architecture note, research questions, and baseline test instructions.

## Phase 1 — Shared V2 foundation

- Define a versioned request envelope and correlation IDs.
- Define identity, authorization, expiry, and request-integrity contracts.
- Separate transport adapters from domain logic.
- Define durable queue, idempotency, and retry semantics.
- Establish privacy-aware audit logging and secret management.
- Verify webhook signatures and enforce per-user data isolation in the SMS prototype.

**Exit evidence:** interface specifications, security review, integration tests, and demonstrated access isolation.

## Phase 2 — Pillar I: Secure low-connectivity transactions

- Build a non-financial transaction simulator.
- Implement durable request states and idempotency.
- Test replay, duplication, delay, reordering, and restarts.
- Add signed receipts and reconciliation behavior.
- Define which operations may be queued and which require online authority.

**Exit evidence:** protocol specification, failure-mode test suite, and reproducible reconciliation demonstration.

## Phase 3 — Pillar II: Offline and SMS-mediated AI

- Select target hardware and representative tasks.
- Benchmark compact/quantized local models.
- Evaluate memory, latency, energy, and task quality.
- Prototype SMS-to-gateway AI interactions separately.
- Compare local and remote modes for privacy, cost, language, and availability.

**Exit evidence:** benchmark report, model/runtime configuration, and a clearly labelled local-versus-remote demonstration.

## Phase 4 — Pillar III: Agricultural intelligence

- Identify verifiable market data sources and licensing conditions.
- Define normalized commodity/market schema.
- Track source, unit, market, and observation timestamp.
- Design concise SMS commands and responses.
- Evaluate Kannada and other regional-language usability.
- Handle stale, missing, ambiguous, and conflicting data.

**Exit evidence:** source assessment, tested data pipeline, and prototype responses with provenance and freshness.

## Phase 5 — Integration and production-readiness assessment

- Integrate the three pillar services through shared contracts.
- Run security, integration, reliability, and load tests.
- Define deployment, monitoring, backup, recovery, and incident procedures.
- Conduct a controlled pilot with explicit user consent and safety boundaries.
- Publish limitations, evaluation results, and future work.

**Exit evidence:** repeatable deployment, test reports, threat model, operational documentation, and pilot findings.

## Evaluation principles

| Dimension | Example evidence |
|---|---|
| Security | Authentication coverage, authorization tests, replay and abuse tests |
| Reliability | Correctness under loss, duplication, delay, reordering, and restarts |
| Offline capability | Demonstrated operation without live network access |
| AI performance | Quality, memory, latency, energy, and model size |
| Agricultural data | Source provenance, freshness, coverage, and unit correctness |
| Accessibility | SMS length, language comprehension, and basic-phone usability |
| Reproducibility | Documented environment, tests, benchmarks, and deployment steps |

## Scope discipline

A planned feature is not an implemented feature. A prototype is not production-ready merely because it runs. Each milestone must be supported by code, tests, measurements, security review, and clearly stated limitations.
