# SMS-Vault V2 — Proposed Architecture

## Status

This document describes a target research architecture. It is not a diagram of currently deployed or completed services. The current implementation is Secure-Fetch, a narrow SMS-to-cloud text retrieval prototype.

## 1. Layered architecture

```text
+-----------------------------------------------------------+
| User and device interfaces                                |
| Keypad phones | Android | Web | Edge devices              |
+------------------------------+----------------------------+
                               |
+------------------------------v----------------------------+
| Transport and access adapters                             |
| SMS gateway | REST API | Local network | Intermittent IP  |
+------------------------------+----------------------------+
                               |
+------------------------------v----------------------------+
| Shared secure core                                        |
| Identity | Authorization | Validation | Policy | Audit   |
+------------------------------+----------------------------+
                               |
+------------------------------v----------------------------+
| Domain services                                           |
| Transactions | Offline/SMS AI | Agricultural intelligence |
+------------------------------+----------------------------+
                               |
+------------------------------v----------------------------+
| Reliability and synchronization                           |
| Durable queue | Idempotency | Retry | Conflict handling   |
+------------------------------+----------------------------+
                               |
+------------------------------v----------------------------+
| Storage and model/data adapters                           |
| Local store | Cloud store | Local models | Reference data |
+-----------------------------------------------------------+
```

## 2. Layer responsibilities

### Transport adapters
Translate transport-specific payloads into a versioned request envelope. Domain services should not depend directly on Twilio form fields or a specific gateway provider.

### Shared secure core
Establishes actor identity, authentication, authorization, request integrity, expiry, rate limits, policy checks, and audit events. A sender phone number or SMS caller ID alone is not strong authentication.

### Domain services
Implement use cases independently of the transport. The three pillars have separate domain boundaries and tests while sharing common infrastructure contracts.

### Reliability and synchronization
Defines durable acceptance, delivery state, retries, idempotency, ordering, conflict policy, and reconciliation. Message delivery is not equivalent to domain-operation completion.

### Storage and model/data adapters
Separates local persistence from cloud persistence, local model runtimes from remote inference, and changing market data from static reference content. Data provenance and timestamps must be retained.

## 3. Connectivity modes

| Mode | Processing location | External connectivity | Important limitation |
|---|---|---|---|
| SMS-mediated | Remote gateway/backend | Required for delivery and remote processing | Not offline backend execution |
| Intermittent | Local queue plus remote service | Available periodically | Requires retry and reconciliation |
| Local offline | Device or edge hardware | Not required for supported operation | Limited to local code and data |
| Fully disconnected | Isolated local environment | None | Narrow operation set and stale remote state |

## 4. Pillar integration

### Transaction service
Consumes authenticated request envelopes, validates operation policy, records durable request state, applies idempotency, and reconciles with an authoritative service when connected.

### AI service
Selects between local inference and remote inference. The response path must expose which mode was used, and must handle stale local knowledge and unavailable remote gateways.

### Agricultural service
Queries a normalized, provenance-aware market data store. Responses include commodity, market, unit, source, and timestamp, with explicit stale/unavailable states.

## 5. Core interface contracts to define

- Versioned request envelope and correlation ID.
- Actor identity and authorization context.
- Request expiry, idempotency key, and replay policy.
- Transport adapter interface.
- Domain service interface and typed result states.
- Durable queue and retry semantics.
- Storage adapter and synchronization contract.
- Audit event schema and privacy-safe logging.
- Provenance and freshness metadata for external datasets.

## 6. Security and failure boundaries

Threat models must cover user devices, SIMs, carriers, gateways, webhook endpoints, application services, cloud credentials, local storage, model inputs, and third-party data sources.

Design for lost devices, forged requests, replay, duplicate delivery, delayed/out-of-order messages, backend outages, corrupted local state, stale model knowledge, and incorrect market data.

## 7. Current prototype versus target

**Current Secure-Fetch prototype:** SMS gateway webhook, Python command handling, Firestore text operations, and SMS response formatting.

**Target V2 architecture:** provider-independent transport contracts, shared identity and authorization, independently testable pillar services, durable queues, offline execution where technically possible, and explicit synchronization semantics.

Do not describe target components as implemented until source code and tests demonstrate them.
