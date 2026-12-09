# Research Overview

## Problem statement

Digital services commonly assume continuous internet access and capable smartphones. This project investigates how selected services can remain accessible under constrained conditions: basic phones, SMS-only user connectivity, intermittent internet, and genuinely disconnected local environments.

The work is exploratory. It does not assume that SMS alone enables a disconnected backend, that an offline device can know current remote state, or that a local AI model is suitable for every device.

## Core terminology

- **SMS-accessible:** the user interacts through SMS; the carrier and a gateway/backend may still be online.
- **Intermittent connectivity:** network access appears and disappears; operations may be queued and synchronized later.
- **Offline-capable:** selected functions run locally without a live network connection.
- **Fully disconnected:** neither endpoint nor service relies on an active external network during the operation.
- **Store-and-forward:** messages are durably retained and forwarded when a path becomes available.
- **Eventual consistency:** replicas may temporarily differ and converge after synchronization.

These modes have different guarantees and should not be conflated.

## Research question 1: secure transactions under constrained connectivity

Can selected non-financial or low-risk transaction workflows tolerate delayed, duplicated, and reordered messages while preserving integrity and clear user-visible status?

Evaluation areas:
- Authentication and authorization under limited device capability.
- Signed requests and receipts.
- Idempotency and replay prevention.
- Expiry, ordering, and duplicate delivery.
- Conflict resolution and authoritative reconciliation.
- Threat model for lost phones, SIM swaps, spoofing, and compromised gateways.

Begin with a simulator and non-financial test operations. Any financial use would require separate safety, legal, regulatory, and security review.

## Research question 2: AI without continuous internet

What useful AI tasks can run locally on constrained hardware, and what tasks can be exposed to basic phones through an SMS gateway?

Compare two approaches:
1. Local inference using compact/quantized models on supported edge devices.
2. SMS-mediated access to a remote inference service through a connected backend.

Measure model footprint, memory, latency, energy, answer quality, language coverage, message count, delivery delay, privacy implications, and operating cost. SMS-mediated remote inference must be labelled as a gateway-backed service, not offline inference.

## Research question 3: agricultural information through basic phones

How can farmers retrieve trustworthy, timely crop and commodity market information without requiring a smartphone or mobile-data application?

Research tasks:
- Identify authoritative or verifiable market-price datasets and access conditions.
- Normalize commodity, variety/grade, market, location, units, price range, source, and timestamp.
- Design short SMS commands and responses.
- Evaluate regional-language naming, ambiguity, and usability.
- Handle stale data, missing market coverage, and conflicting source records transparently.

No live price service should be presented until a source is integrated and its freshness can be verified.

## Initial hypothesis

A modular system that separates transport, identity, domain logic, durable queues, storage, and synchronization can support multiple low-connectivity applications without making SMS or a single cloud provider the system's core abstraction.

This hypothesis requires validation through prototypes and failure-mode testing.

## Expected outputs

- Architecture and threat-model documentation.
- Reproducible experiments and benchmark data.
- Reference implementations for validated components.
- Clear limitations and deployment guidance.
- Open-source interfaces that can be reused and reviewed.
