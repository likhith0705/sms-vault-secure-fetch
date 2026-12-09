# SMS-Vault
## Unified Offline-First Digital Infrastructure Framework

<p align="center"><strong>Making essential digital services accessible beyond continuous internet connectivity.</strong></p>

<p align="center">
<img src="https://img.shields.io/badge/Research-Active-blue" alt="Research status" />
<img src="https://img.shields.io/badge/Current%20prototype-Secure--Fetch-green" alt="Current prototype" />
<img src="https://img.shields.io/badge/Python-3.11-blue" alt="Python 3.11" />
<img src="https://img.shields.io/badge/Google%20Cloud-Functions-orange" alt="Google Cloud Functions" />
<img src="https://img.shields.io/badge/Firestore-Database-yellow" alt="Firestore" />
<img src="https://img.shields.io/badge/SMS-Twilio-red" alt="Twilio" />
<img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License" />
</p>

SMS-Vault is an open-source research initiative exploring how digital services can remain useful when mobile internet is unavailable, unreliable, expensive, or inaccessible. It brings together low-bandwidth communication, offline-capable computing, secure request handling, and synchronization research under one modular framework.

**The repository currently contains an SMS-based cloud data retrieval prototype (Secure-Fetch).** Offline transaction workflows, local/offline AI, and agricultural information services are research directions—not implemented or production-ready capabilities.

---

## Why SMS-Vault?

Many essential digital services assume a smartphone, mobile data, and continuous connectivity. That assumption excludes people using basic feature phones, living in low-connectivity regions, or facing expensive and unreliable data access.

SMS-Vault investigates a different design principle: essential digital workflows should degrade gracefully when connectivity is limited, and should not require a smartphone data connection for every interaction.

**Important distinction:** SMS can provide a low-bandwidth communication path from basic phones, but it is not itself an internet-free backend. SMS delivery still depends on cellular network availability, a carrier/SMS gateway, and—when cloud processing is used—a reachable backend. Truly disconnected operation requires local processing, durable queues, or later synchronization.

## Research pillars

| Pillar | Research focus | Current status |
|---|---|---|
| **1. Secure low-connectivity transactions** | Idempotent requests, authentication, transaction state, replay protection, signed receipts, and reconciliation after connectivity returns. | Research / planned |
| **2. Offline and SMS-mediated AI** | Local inference with compact models on capable devices; SMS interfaces to remote AI services where a gateway connection exists; concise multilingual responses. | Research / planned |
| **3. Agricultural information access** | Basic-phone access to crop/commodity prices, mandi information, market locations, and regional-language guidance using verified data sources. | Research / planned |
| **Foundation: Secure-Fetch** | SMS commands to store, retrieve, and delete text data through a cloud backend. | Prototype in this repository |

### Design principles

- **Connectivity-aware:** distinguish fully offline operation, intermittent connectivity, and SMS-only user access.
- **Modular:** keep transport, identity, storage, domain logic, and synchronization separable.
- **Security-first:** minimize sensitive data, authenticate requests, protect integrity, and make threat models explicit.
- **Inclusive:** consider basic keypad phones, low literacy, low bandwidth, and regional languages.
- **Evidence-led:** label prototypes, experiments, and proposed capabilities honestly.
- **Open source:** document decisions and make components reusable by other developers and researchers.

---

## Current implementation: Secure-Fetch

Secure-Fetch is the initial SMS-to-cloud data retrieval prototype in SMS-Vault. It accepts command messages and performs basic data operations against Google Cloud Firestore.

### Supported commands

| Command | Purpose | Example |
|---|---|---|
| `STORE <keyword> <value>` | Store or replace a text value | `STORE wifi home_password` |
| `GET <keyword>` | Retrieve a stored value | `GET wifi` |
| `DELETE <keyword>` | Delete a stored value | `DELETE wifi` |

### Current request path

```text
Basic phone
   | SMS (no mobile-data plan required on the handset)
   v
Carrier network / SMS gateway (Twilio)
   | HTTPS webhook
   v
Secure-Fetch HTTP handler (Python)
   | CRUD operation
   v
Google Cloud Firestore
   |
   v
SMS response via gateway -> phone
```

This flow removes the need for mobile data on the handset, but the gateway and cloud backend still require network connectivity. Describe it as **SMS-accessible / low-connectivity**, not as a fully disconnected cloud system.

### Interactive architecture

[**Open the existing interactive architecture dashboard**](https://likhith0705.github.io/sms-vault-secure-fetch/)

![Secure-Fetch request lifecycle](assets/request_lifecycle_flow.png)

The current implementation includes:
- Twilio form-encoded webhook parsing and custom JSON payload parsing.
- A command parser for STORE, GET, and DELETE.
- A Firestore service abstraction for document operations.
- Plain-text responses for custom clients and TwiML responses for Twilio requests.
- Unit tests using mocked Firestore behavior.
- Docker-based local development and GitHub Actions workflows.

**Security note:** Do not use the current prototype to store production passwords, financial credentials, or other high-sensitivity secrets. Review [the security model](docs/SECURITY_MODEL.md). The inspected request handler does not itself demonstrate Twilio signature validation or sender-scoped authorization; these must be addressed before handling sensitive data.

---

## Proposed architecture

The long-term framework is organized around reusable layers. This is a target architecture for research and gradual implementation; not every layer exists in the current codebase.

```mermaid
flowchart TB
    U["User devices: keypad phones, smartphones, edge devices"]
    T["Transport adapters: SMS, local network, BLE, intermittent internet"]
    I["Identity, authentication and request integrity"]
    C["Core services: command routing, policy, data model"]
    Q["Durable queue, idempotency and synchronization"]
    D["Storage adapters: local store and cloud store"]
    M["Domain modules"]
    U --> T --> I --> C --> Q --> D
    C --> M
    M --> TX["Low-connectivity transaction research"]
    M --> AI["Offline / SMS-mediated AI research"]
    M --> AG["Agricultural information research"]
    M --> SF["Secure-Fetch prototype"]
```

Architecture goals to investigate:
1. Pluggable transports that do not couple domain logic to one SMS provider.
2. Explicit online, intermittent, SMS-mediated, and fully offline operating modes.
3. Request identifiers, idempotency keys, expiry, and replay protection for safe retries.
4. Durable local queues and reconciliation policies for eventual synchronization.
5. Clear trust boundaries between devices, carriers, gateways, cloud services, and data providers.

---

## Research roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md) for milestones and [docs/RESEARCH.md](docs/RESEARCH.md) for research questions and evaluation criteria.

| Workstream | Near-term investigation | Planned evidence |
|---|---|---|
| Secure low-connectivity transactions | Threat model, signed requests/receipts, idempotency, duplicate handling, reconciliation | Protocol specification, failure-mode tests, reference prototype |
| Offline AI | Select target hardware, benchmark compact/quantized models, compare local inference with SMS-to-gateway workflows | Reproducible latency, memory, and quality benchmarks |
| Agricultural intelligence | Identify authoritative market-price sources, freshness and licensing constraints, SMS command design, regional-language usability | Data-source assessment and validated pilot |
| Core framework | Define transport interfaces, queue semantics, sync contracts, security boundaries | Architecture decisions and tested interfaces |

### Scope distinctions that matter

- **SMS-mediated AI is not offline AI:** a basic phone can send an SMS without mobile data, but a cloud model still needs a reachable gateway/backend.
- **Offline transactions need careful limits:** a disconnected device cannot independently confirm the latest remote balance or prevent all double-spend scenarios. Research must define which operations can be queued, authorized, capped, or finalized later.
- **Market information must be timestamped:** crop prices should identify market, commodity, unit, source, and last-updated time. Stale data must never be presented as live.
- **Offline means local capability:** a genuinely offline AI workflow requires a model and required data to be available on the local device or nearby edge hardware.

---

## Repository structure

```text
.
├── .github/                 # Issue templates and CI workflows
├── assets/                  # Existing architecture images
├── architecture/            # Existing interactive architecture dashboard
├── docs/                    # Research vision, architecture, roadmap, security
├── src/secure_fetch/        # Current Secure-Fetch implementation
├── tests/                   # Current unit tests
├── main.py                  # Existing deployment entry point
├── pyproject.toml
├── requirements.txt
├── Dockerfile
├── docker-compose.yml
├── CONTRIBUTING.md
├── SECURITY.md
└── README.md
```

Research module directories will be introduced when there are concrete interfaces and executable prototypes to place in them; empty placeholder packages are intentionally avoided.

## Getting started with the current prototype

### Requirements
- Python 3.11+
- Docker and Docker Compose (optional)
- Google Cloud project with Firestore configured for cloud integration tests
- Twilio account and an SMS-enabled number for end-to-end SMS testing

### Setup

```bash
git clone https://github.com/likhith0705/sms-vault-secure-fetch.git
cd sms-vault-secure-fetch

python -m venv .venv
# Windows PowerShell:
.venv\\Scripts\\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

pip install -e ".[dev]"
```

Configure environment variables using `.env.example`. Do not commit credentials, service-account keys, phone numbers, or real user data.

### Run locally

```bash
functions-framework --target=manage_vault_android --source=src/secure_fetch/main.py --port=8080 --debug
```

Or use Docker:

```bash
docker compose up --build
```

### Run tests and checks

```bash
pytest -v
black --check src/ tests/
isort --check-only src/ tests/
flake8 src/ tests/ --max-line-length=88 --extend-ignore=E203
```

Local unit tests use mocks; passing them does not prove that a live Twilio or Firestore deployment is correctly configured.

## Security

Security is a core research requirement, not a feature to add at the end. Before using this for real users or sensitive data, the project needs verified webhook signatures, sender identity and authorization, per-user data isolation, rate limits, abuse controls, safe logging, encryption/key-management decisions, and documented recovery behavior.

Report vulnerabilities privately using the contact route in [SECURITY.md](SECURITY.md). Do not publish secrets or exploit details in public issues.

## Contributing

Contributions are welcome in documentation, threat modeling, architecture review, tests, transport adapters, offline experimentation, and agricultural data-source evaluation.

Start with [CONTRIBUTING.md](CONTRIBUTING.md), review open issues, and include tests or reproducible evidence for implementation changes. Research proposals should state assumptions, limitations, evaluation criteria, and whether the work is a concept, experiment, or working implementation.

## Project status

SMS-Vault is an evolving independent open-source research project. Secure-Fetch is the current prototype. The other pillars are research objectives and may change as experiments, feasibility studies, and community feedback provide evidence.

## License

Released under the [MIT License](LICENSE).
