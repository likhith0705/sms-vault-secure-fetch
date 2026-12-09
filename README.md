# SMS-Vault
## Unified Offline-First Digital Infrastructure Framework

<p align="center">
  <strong>Essential digital services should remain accessible beyond continuous internet connectivity.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Research-Active-blue" alt="Research active" />
  <img src="https://img.shields.io/badge/Current%20prototype-Secure--Fetch-green" alt="Current prototype Secure-Fetch" />
  <img src="https://img.shields.io/badge/Python-3.11-blue" alt="Python 3.11" />
  <img src="https://img.shields.io/badge/Google%20Cloud-Firestore-orange" alt="Google Cloud Firestore" />
  <img src="https://img.shields.io/badge/Transport-SMS-red" alt="SMS transport" />
  <img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License" />
</p>

SMS-Vault is an open-source research initiative exploring how essential digital services can operate across **offline, intermittent-connectivity, and low-bandwidth environments**. The project investigates a shared infrastructure foundation for secure low-connectivity transactions, offline and SMS-mediated AI, and agricultural information access for people using basic mobile phones.

The repository's current executable starting point is **Secure-Fetch**, an SMS-to-cloud text retrieval prototype. The three research pillars described below are the intended direction of the framework; they are not presented as already implemented or production-ready capabilities.

---

## The central idea

Digital infrastructure often assumes that users have a smartphone, affordable mobile data, and a continuous internet connection. Many people and communities cannot rely on those assumptions.

SMS-Vault investigates a different approach: design digital services that can **degrade gracefully when connectivity is limited**, use simple communication channels where appropriate, and perform supported operations locally when a device or edge system is genuinely offline.

The framework separates the user interface and communication transport from identity, authorization, domain logic, storage, and synchronization. This allows multiple services to share common infrastructure without depending on a single transport provider or cloud platform.

> **A crucial distinction:** SMS can let a basic phone interact without mobile data on the handset, but SMS delivery still relies on a cellular network. If a cloud service processes the message, the SMS gateway and backend also need connectivity. Truly offline operation requires local execution and locally available data.

## Three research pillars

### 1. Secure low-connectivity transactions

Research how selected transactions and workflows can remain reliable when requests are delayed, duplicated, reordered, or temporarily disconnected.

Areas of investigation:
- Durable request queues and store-and-forward delivery.
- Authentication, authorization, request integrity, and replay protection.
- Idempotency and duplicate-safe processing.
- Explicit transaction states and signed receipts.
- Conflict handling and reconciliation after connectivity returns.
- Safe limits for operations that cannot be finalized offline.

**Research objective:** develop a reusable transaction layer that clearly distinguishes a locally queued request from a remotely accepted or committed operation.

### 2. Offline and SMS-mediated AI

Investigate two complementary but technically different ways to make AI accessible with limited connectivity.

**Local offline inference**
- Compact and quantized models on capable phones or edge hardware.
- Local retrieval over preloaded knowledge.
- Memory, latency, energy, and task-quality benchmarking.
- Model updates and stale-knowledge handling.

**SMS-mediated AI access**
- Short command-and-response interactions for basic phones.
- A gateway-backed service that routes SMS requests to a connected inference backend.
- Message-length, latency, cost, privacy, and multilingual evaluation.

**Research objective:** identify which useful AI tasks can run fully locally and which can be offered through an SMS interface when a connected gateway is available. SMS-mediated remote inference is not described as offline AI.

### 3. Agricultural intelligence for basic phones

Explore how farmers can access useful, verifiable agricultural market information without needing a smartphone application or mobile-data connection.

Areas of investigation:
- Commodity and mandi-wise price discovery.
- Variety, grade, market, location, and unit normalization.
- Verifiable data sources, licensing, and update frequency.
- Concise SMS queries and responses.
- Kannada and other regional-language interaction.
- Clear source attribution and last-updated timestamps.

**Research objective:** design an inclusive information service that makes agricultural market data easier to access while clearly communicating stale, missing, or unavailable information. No live price is claimed until a verified source is integrated.

---

## A shared infrastructure foundation

The three pillars are intended to reuse common capabilities:

```text
Users and devices
  Keypad phones | Smartphones | Edge devices
                 |
                 v
Communication and access
  SMS | APIs | Local network | Intermittent internet
                 |
                 v
Shared secure core
  Identity | Authorization | Request validation
  Policy | Command routing | Audit
                 |
        +--------+---------+
        |        |         |
        v        v         v
  Transactions  Offline   Agricultural
                AI        intelligence
        |        |         |
        +--------+---------+
                 |
                 v
Storage and synchronization
  Local persistence | Cloud storage
  Durable queues | Reconciliation
```

This is a **proposed target architecture**, not a claim that all components currently exist in the repository. See [the architecture research note](docs/ARCHITECTURE_V2.md).

## Current implementation: Secure-Fetch

Secure-Fetch is the initial prototype in this repository. It demonstrates a narrow SMS-to-cloud retrieval workflow:

1. A user sends a command by SMS.
2. A carrier and SMS gateway deliver the message to an HTTP webhook.
3. The Python handler parses the command.
4. The Firestore service performs the requested text-data operation.
5. A response is returned through the SMS gateway.

Current command interface:

| Command | Purpose |
|---|---|
| `STORE <keyword> <value>` | Store a text value |
| `GET <keyword>` | Retrieve a stored value |
| `DELETE <keyword>` | Delete a stored value |

The current prototype uses Python, Google Cloud Firestore, a Twilio webhook integration, and a serverless HTTP handler. It is a starting point for the wider research—not the completed V2 framework.

### Interactive prototype architecture

[**Explore the existing architecture dashboard**](https://likhith0705.github.io/sms-vault-secure-fetch/)

![Secure-Fetch request lifecycle](assets/request_lifecycle_flow.png)

The dashboard visualizes the current Secure-Fetch request lifecycle. It does not yet represent implemented transaction, offline-AI, or agricultural services.

### Current limitations and responsible use

- The SMS route removes the need for mobile data on the handset, not the need for carrier, gateway, or backend connectivity.
- The current prototype should not be used to store production passwords, financial credentials, recovery codes, or other high-sensitivity secrets.
- Sender authentication, webhook signature validation, per-user authorization, and data isolation require security verification and hardening before sensitive deployment.
- No offline financial transaction, local AI inference, or live agricultural price service is claimed as implemented.

See [the security model and research gaps](docs/RESEARCH_FRAMEWORK.md#security-and-safety-boundaries).

---

## Research roadmap

| Workstream | Initial focus | Intended evidence |
|---|---|---|
| Shared foundation | Transport contracts, identity, request envelope, storage and sync boundaries | Architecture decisions and interface tests |
| Secure transactions | Threat model, idempotency, queues, receipts, reconciliation | Protocol specification and failure-mode tests |
| Offline AI | Hardware selection, model evaluation, quantization and SMS interface | Reproducible model benchmarks |
| Agricultural intelligence | Data-source validation, normalized market schema and SMS UX | Source assessment and validated prototype |
| V2 integration | Security, observability, reliability and deployment | Integration tests and documented pilot results |

The detailed research questions, proposed architecture, and staged milestones are documented in:
- [Research framework](docs/RESEARCH_FRAMEWORK.md)
- [V2 architecture](docs/ARCHITECTURE_V2.md)
- [Roadmap](docs/ROADMAP.md)

## Engineering principles

- **Offline-aware:** state exactly what works locally and what requires a network.
- **Secure by design:** define trust boundaries, identity, authorization, privacy, and recovery.
- **Modular:** separate transports, domain services, storage, and synchronization.
- **Inclusive:** account for basic phones, low bandwidth, regional languages, and simple interaction.
- **Evidence-led:** distinguish prototypes, experiments, planned capabilities, and validated results.
- **Open and reproducible:** document setup, decisions, tests, limitations, and contribution pathways.

## Getting started with the current prototype

Requirements:
- Python 3.11+
- Google Cloud project with Firestore configured for cloud integration
- Twilio account and SMS-enabled number for end-to-end SMS testing
- Docker (optional)

```bash
git clone https://github.com/likhith0705/sms-vault-secure-fetch.git
cd sms-vault-secure-fetch

python -m venv .venv
```

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

macOS/Linux:

```bash
source .venv/bin/activate
```

Install development dependencies:

```bash
pip install -e ".[dev]"
pytest -v
```

Configure credentials and environment variables using `.env.example`. Never commit secrets, service-account keys, real phone numbers, or user data. Consult the existing project configuration and deployment instructions before connecting a live SMS gateway.

## Contributing

Contributions are welcome in documentation, threat modeling, architecture review, tests, reproducible experiments, and implementation of validated components. Research proposals should state assumptions, limitations, evaluation criteria, and whether the contribution is conceptual, experimental, or implemented.

See [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Project status

SMS-Vault is an evolving independent open-source research project. **Secure-Fetch is the current prototype.** The three pillars are research and development directions; their scope and implementation will be refined through experiments, security review, and community feedback.

## License

This project is released under the [MIT License](LICENSE).
