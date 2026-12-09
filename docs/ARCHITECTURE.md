# Architecture

## Current system: Secure-Fetch prototype

The current implementation is a Python HTTP handler that processes SMS gateway form payloads or custom JSON requests, parses STORE/GET/DELETE commands, calls a Firestore service, and formats a reply.

```text
Phone --SMS--> Carrier/SMS gateway --HTTPS webhook--> Python handler
                                                    |
                                                    v
                                                Firestore
                                                    |
Phone <--SMS reply-- Carrier/SMS gateway <-- response
```

The handset does not need a mobile-data package for the SMS interaction. The gateway and cloud function still need network access. This current design is SMS-accessible cloud retrieval, not fully disconnected cloud access.

## Target framework (proposed)

```text
                 +-------------------------+
                 | User interfaces         |
                 | keypad / smartphone /   |
                 | edge device             |
                 +------------+------------+
                              |
                 +------------v------------+
                 | Transport adapters      |
                 | SMS / local / BLE /     |
                 | intermittent IP         |
                 +------------+------------+
                              |
                 +------------v------------+
                 | Identity & request      |
                 | integrity               |
                 +------------+------------+
                              |
                 +------------v------------+
                 | Domain services         |
                 | policy / command /      |
                 | validation              |
                 +------------+------------+
                              |
                 +------------v------------+
                 | Durable queue &         |
                 | synchronization         |
                 +------------+------------+
                              |
                 +------------v------------+
                 | Storage adapters        |
                 | local / remote          |
                 +-------------------------+
```

This is a research target, not a description of deployed components.

## Architectural boundaries

### Transport
Converts transport-specific payloads into a common request envelope. Domain modules should not depend directly on Twilio-specific form fields.

### Identity and integrity
Defines actor identity, authentication, authorization, request signatures, expiry, and replay defenses. SMS sender ID alone must not be treated as strong authentication.

### Domain services
Implements a use case independently of how a request arrived. Examples under research include safe queued operations, AI query orchestration, and agricultural price lookup.

### Queue and synchronization
Provides durable acceptance, delivery state, retries, idempotency, ordering rules, and reconciliation. The system must not equate message acceptance with domain operation completion.

### Storage
Separates local persistence from cloud persistence and records provenance and timestamps for data that can become stale.

## Connectivity modes

| Mode | User path | Backend requirement | Expected guarantee |
|---|---|---|---|
| SMS-mediated | Basic phone sends SMS | Carrier, gateway, backend online | Remote processing after message delivery |
| Intermittent | App/device queues requests | Backend reachable eventually | Delayed processing and synchronization |
| Local offline | Device/edge device processes locally | No live backend for supported operation | Only capabilities and data already available locally |
| Fully disconnected | Isolated devices exchange locally or not at all | No external network | Narrow, pre-defined operations only |

## Key design decisions still open
- Common request envelope and protocol versioning.
- Per-user identity and key lifecycle for constrained devices.
- Transaction semantics and authoritative source of truth.
- Queue durability and conflict policy.
- Transport provider abstraction.
- Local model/runtime target hardware.
- Data source and freshness policy for agricultural information.

Record final decisions as architecture decision records in this directory.
