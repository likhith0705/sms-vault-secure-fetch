# SMS-Vault

## Unified Offline-First Digital Infrastructure Framework

**Essential digital services beyond continuous internet connectivity.**

![Research Status](https://img.shields.io/badge/Research-Active-blue.svg)
![Current Prototype](https://img.shields.io/badge/Prototype-Secure--Fetch-green.svg)
![Python](https://img.shields.io/badge/Python-3.11-blue.svg)
![Google Cloud](https://img.shields.io/badge/Google%20Cloud-Firestore-orange.svg)
![Communication](https://img.shields.io/badge/Communication-SMS-red.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)

---

# Explore the Interactive Architecture

Explore the Secure-Fetch architecture through our interactive dashboard.

[![SMS-Vault Interactive Architecture Dashboard](assets/request_lifecycle_flow.png)](https://likhith0705.github.io/sms-vault-secure-fetch/)

*Click the architecture preview above to open the live interactive visualization, featuring custom nodes, component details, source mappings, and request lifecycle.*

### 🚀 [OPEN LIVE INTERACTIVE ARCHITECTURE DASHBOARD](https://likhith0705.github.io/sms-vault-secure-fetch/)

> **Architecture note:** The current dashboard visualizes the Secure-Fetch prototype. The unified three-pillar V2 architecture is the proposed research direction and remains under development.

---

# 1. Overview

**SMS-Vault** is an open-source research initiative exploring how essential digital services can remain accessible in environments with limited, intermittent, or no internet connectivity.

The project investigates a unified, modular infrastructure framework designed to reduce dependence on continuous internet access, expensive smartphones, and conventional cloud-dependent application architectures.

The research direction is built around three interconnected pillars:

1. **Secure Low-Connectivity Transactions** – Exploring reliable transaction processing, offline request handling, authentication, authorization, and synchronization in disconnected environments.
2. **Offline and SMS-Mediated Artificial Intelligence** – Investigating local AI inference on constrained hardware and AI accessibility through SMS-based interfaces.
3. **Agricultural Intelligence for Basic Phones** – Exploring access to crop and commodity market information through SMS, enabling farmers with basic keypad phones to access useful agricultural information.

These research pillars share a proposed infrastructure foundation consisting of communication interfaces, identity and authorization, request processing, storage, and synchronization.

The repository currently contains **Secure-Fetch**, an initial SMS-to-cloud data retrieval prototype that serves as the starting point for the broader SMS-Vault research initiative.

> **Research status:** Secure-Fetch is the current prototype. The three research pillars and unified V2 architecture represent ongoing research and planned development, not completed production capabilities.

---

# 2. The Problem We Are Addressing

Modern digital infrastructure frequently assumes that users have:

- Continuous internet connectivity.
- Access to smartphones and modern applications.
- Affordable mobile data.
- Reliable cloud connectivity.
- Sufficient computational resources for advanced applications.

These assumptions do not hold everywhere.

Farmers, rural communities, remote workers, and individuals using basic mobile phones may face connectivity limitations that prevent them from accessing essential digital services.

Even when cellular communication is available, internet-dependent applications may remain inaccessible.

SMS-Vault investigates an alternative approach:

**What if essential digital services could be designed to work across offline, intermittent-connectivity, and low-bandwidth environments?**

Instead of building applications that assume permanent connectivity, SMS-Vault explores infrastructure that can adapt to the connectivity available.

The goal is not to eliminate the internet, but to make essential computing services more resilient and accessible when the internet is unavailable.

---

# 3. Three Core Research Pillars

## Pillar 1: Secure Low-Connectivity Transactions

**Research direction:** Reliable digital transaction processing in environments with intermittent or absent internet connectivity.

Traditional transaction systems generally depend on continuous communication with centralized servers. When connectivity is interrupted, operations may fail or remain inaccessible.

This research pillar investigates mechanisms that allow selected operations to be prepared, queued, validated, and synchronized when connectivity becomes available.

### Areas of research

- Offline request queuing and store-and-forward communication.
- Authentication and authorization in low-connectivity environments.
- Request integrity and replay protection.
- Idempotent transaction processing.
- Duplicate request detection.
- Signed transaction receipts.
- Transaction state management.
- Conflict resolution and synchronization.
- Secure recovery following connectivity interruptions.

### Proposed architecture

```text
User Request
     |
     v
Identity & Authorization
     |
     v
Request Validation
     |
     v
Local Transaction Queue
     |
     v
Connectivity Available?
     |
  +--+--+
  |     |
 Yes    No
  |     |
  v     v
Sync   Retain
Request Locally
  |
  v
Authoritative Validation
  |
  v
Transaction Processing
  |
  v
Receipt & Status Update
```

### Research objective

Develop a reusable transaction-processing layer that can handle delayed, duplicated, and interrupted requests while maintaining clear transaction states and integrity.

**Important limitation:** A disconnected device cannot independently guarantee that a remote financial transaction is authorized or committed. Offline queuing must never be represented as completed settlement. Initial development will use non-financial simulations.

---

## Pillar 2: Offline and SMS-Mediated Artificial Intelligence

**Research direction:** Making useful AI capabilities accessible without requiring continuous internet connectivity or high-end computing hardware.

Most AI services depend on cloud-hosted models, internet connectivity, and relatively capable devices.

SMS-Vault investigates two complementary approaches.

### A. Local Offline AI

Explore AI models that can run directly on devices or nearby edge hardware without an internet connection.

Research areas:

- Small language models.
- Model quantization and compression.
- Edge AI inference.
- Local knowledge retrieval.
- Offline question answering.
- Memory and computational optimization.
- Inference latency and energy consumption.
- Model updates and knowledge freshness.

Proposed workflow:

```text
User
 |
 v
Local Device / Edge Hardware
 |
 v
Offline AI Model
 |
 v
Local Knowledge Retrieval
 |
 v
Generated Response
 |
 v
User
```

### B. SMS-Mediated AI

Investigate how users with basic keypad phones can interact with AI systems through SMS.

A user sends a text message to an SMS gateway. A connected backend processes the request using an AI model and returns a response through SMS.

Proposed workflow:

```text
Basic Keypad Phone
        |
        v
    SMS Request
        |
        v
   SMS Gateway
        |
        v
   AI Backend
        |
        v
   AI Processing
        |
        v
   SMS Response
        |
        v
   Basic Phone
```

Research areas:

- SMS-based AI command interfaces.
- Short-form conversational interactions.
- Multilingual AI responses.
- Low-bandwidth request processing.
- Message-length optimization.
- Response latency and cost.
- Privacy and security.
- Remote model availability.

### Research objective

Determine which useful AI workloads can execute locally without connectivity and which can be delivered through SMS-mediated remote processing.

**Important distinction:** SMS-mediated access to a cloud AI model is not offline AI. Local offline inference requires the model and required knowledge resources to be available on the device or edge system.

---

## Pillar 3: Agricultural Intelligence for Basic Phones

**Research direction:** Making agricultural market information accessible to farmers without requiring smartphones or mobile internet.

Many farmers rely on basic mobile phones and may not have convenient access to digital agricultural platforms.

SMS-Vault investigates an SMS-based agricultural information system that can provide concise and useful information about crop and commodity markets.

### Proposed capabilities

- Crop and commodity price discovery.
- Mandi-wise market rates.
- Commodity and variety identification.
- Market and geographical filtering.
- Regional-language SMS responses.
- Price history and comparison.
- Source attribution.
- Data freshness and timestamp validation.

### Proposed workflow

```text
Farmer
  |
  v
Basic Keypad Phone
  |
  v
SMS Query
  |
  v
SMS Gateway
  |
  v
Agricultural Information Service
  |
  v
Verified Market Data Source
  |
  v
Data Processing & Validation
  |
  v
Regional Language Response
  |
  v
SMS Delivery to Farmer
```

### Example interaction

```text
Farmer:
PRICE TOMATO BANGALORE

System:
Commodity: Tomato
Market: Bengaluru
Price: [Verified market price]
Unit: [Source unit]
Source: [Market data provider]
Updated: [Observation timestamp]
```

The values above are placeholders, not live market information.

### Research areas

- Agricultural market data integration.
- Government and verified market information sources.
- Commodity and market data normalization.
- Data accuracy and freshness.
- SMS-based user interfaces.
- Kannada and other regional languages.
- Low-cost information delivery.
- Handling missing and outdated market information.

### Research objective

Develop an inclusive agricultural information system that allows farmers to access trustworthy market information through basic mobile phones.

---

# 4. Unified SMS-Vault Architecture

The three research pillars are intended to operate through a shared infrastructure foundation rather than as independent applications.

## Proposed V2 Architecture

```text
+------------------------------------------------------+
|                 USER ACCESS LAYER                    |
|                                                      |
|  Keypad Phones | Smartphones | Web | Edge Devices   |
+----------------------------+-------------------------+
                             |
                             v
+------------------------------------------------------+
|             COMMUNICATION & ACCESS LAYER             |
|                                                      |
|      SMS | REST APIs | Local Network | Intermittent  |
+----------------------------+-------------------------+
                             |
                             v
+------------------------------------------------------+
|                SHARED SECURE CORE                    |
|                                                      |
| Identity | Authorization | Validation | Audit       |
| Command Routing | Security Policies                 |
+----------------------------+-------------------------+
                             |
              +--------------+--------------+
              |              |              |
              v              v              v
+------------------+ +----------------+ +------------------+
| TRANSACTION      | | OFFLINE AI     | | AGRICULTURAL     |
| ENGINE           | | ENGINE         | | INTELLIGENCE     |
|                  | |                | |                  |
| Queues           | | Local Models   | | Market Data      |
| Idempotency      | | Edge Inference | | Price Discovery  |
| Receipts         | | SMS AI Access  | | Regional SMS     |
| Reconciliation   | | Local Retrieval| | Data Validation  |
+------------------+ +----------------+ +------------------+
              |              |              |
              +--------------+--------------+
                             |
                             v
+------------------------------------------------------+
|           STORAGE & SYNCHRONIZATION LAYER            |
|                                                      |
| Local Persistence | Cloud Storage | Durable Queues   |
| Conflict Resolution | Data Synchronization          |
+------------------------------------------------------+
```

This architecture is a proposed research target. The individual modules will be developed and evaluated independently before integration.

## Architectural principles

- **Transport independence:** Business logic should not depend on a single SMS provider.
- **Offline awareness:** Clearly distinguish local execution from remote processing.
- **Security by design:** Identity, authorization, privacy, and data integrity are foundational.
- **Modularity:** Each research pillar should have independent services and tests.
- **Resilience:** Support delayed requests, interrupted connectivity, and recovery.
- **Accessibility:** Account for basic phones, limited bandwidth, and regional languages.
- **Interoperability:** Use well-defined interfaces between infrastructure components.

---

# 5. Current Implementation: Secure-Fetch

Secure-Fetch is the initial working prototype within SMS-Vault.

It demonstrates how users can interact with cloud-hosted text data through SMS commands without requiring mobile internet on the handset.

## Current functionality

- Store text values in Google Cloud Firestore.
- Retrieve stored values through SMS.
- Delete stored values through SMS.
- Parse incoming SMS commands.
- Process Twilio webhook payloads.
- Support custom JSON request payloads.
- Generate SMS-compatible responses.

## Supported commands

| Command | Description |
|---|---|
| `STORE <keyword> <value>` | Store a text value |
| `GET <keyword>` | Retrieve a stored value |
| `DELETE <keyword>` | Delete a stored value |

## Current request lifecycle

```text
User sends SMS
      |
      v
Twilio SMS Gateway
      |
      v
Python HTTP Handler
      |
      v
Command Parser
      |
      v
Firestore Service
      |
      v
Google Cloud Firestore
      |
      v
Response Formatter
      |
      v
Twilio SMS Response
      |
      v
User receives response
```

## Current implementation boundaries

The existing prototype demonstrates SMS-accessible cloud retrieval, not fully disconnected cloud processing.

The handset does not need a mobile-data connection to send SMS, but the cellular network, SMS gateway, and cloud backend still require connectivity.

The current implementation also requires additional security work before sensitive production use:

- Twilio webhook signature verification.
- Strong sender authentication.
- Per-user authorization and data isolation.
- Encryption and secure key management.
- Privacy-aware logging.
- Request replay and abuse protection.

The prototype must not be treated as a production password vault or financial transaction service.

---

# 6. Technology Stack

## Current prototype

| Component | Technology |
|---|---|
| Programming Language | Python 3.11 |
| Cloud Platform | Google Cloud Functions 2nd Gen |
| Database | Google Cloud Firestore |
| SMS Gateway | Twilio |
| Local Development | Docker, Docker Compose |
| HTTP Integration | Google Functions Framework |
| Testing | Pytest, Pytest-Mock |
| Code Formatting | Black |
| Linting | Flake8 |
| Import Sorting | isort |

## Proposed V2 research technologies

The following are technologies to investigate and evaluate, not all current project dependencies.

| Research Area | Technologies to Evaluate |
|---|---|
| Secure transactions | Cryptographic signatures, durable queues, idempotency mechanisms |
| Offline storage | SQLite, local persistence, synchronization protocols |
| Offline AI | ONNX Runtime, llama.cpp, quantized language models |
| Edge computing | Raspberry Pi and resource-constrained hardware |
| SMS infrastructure | Twilio and alternative SMS gateway interfaces |
| Agricultural data | Verified agricultural market data APIs |
| Backend architecture | Python, FastAPI, modular services |
| Testing | Pytest, integration and failure-injection testing |

Technology selection will depend on experimental results, deployment constraints, and security requirements.

---

# 7. Repository Structure

```text
sms-vault-secure-fetch/
│
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
│
├── src/
│   └── secure_fetch/
│       ├── __init__.py
│       ├── main.py
│       ├── config.py
│       ├── firestore_service.py
│       ├── command_parser.py
│       ├── sms_handler.py
│       ├── responses.py
│       └── utils.py
│
├── tests/
│   ├── test_commands.py
│   └── test_firestore.py
│
├── architecture/
│
├── docs/
│
├── assets/
│   └── request_lifecycle_flow.png
│
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── LICENSE
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
├── requirements.txt
└── pyproject.toml
```

The `architecture/` and `docs/` directories are intended for architecture visualizations and research documentation. The repository structure will evolve as V2 modules are implemented.

---

# 8. Installation and Local Setup

## Prerequisites

- Python 3.11+
- Docker and Docker Compose (optional)
- Google Cloud project with Firestore configured for cloud integration
- Twilio account and SMS-enabled number for end-to-end SMS testing

## Step 1: Clone the repository

```bash
git clone https://github.com/likhith0705/sms-vault-secure-fetch.git

cd sms-vault-secure-fetch
```

## Step 2: Create a virtual environment

```bash
python -m venv .venv
```

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Linux/macOS:

```bash
source .venv/bin/activate
```

## Step 3: Install dependencies

```bash
pip install -r requirements.txt
```

If the project development dependencies are configured in `pyproject.toml`, install those separately according to the project configuration.

## Step 4: Configure environment variables

Copy the environment template:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure the required Google Cloud and Twilio settings using the actual variable names in `.env.example`.

Never commit service-account credentials, API keys, passwords, or other secrets.

## Step 5: Run locally

Use the existing Docker configuration:

```bash
docker compose up --build
```

Alternatively, run the local Functions Framework using the configured Python entry point.

---

# 9. Testing and Code Quality

SMS-Vault uses Pytest for automated testing of the current Secure-Fetch prototype.

Run the test suite:

```bash
pytest -v
```

Run formatting checks:

```bash
black --check src/ tests/
```

Run import-order checks:

```bash
isort --check-only src/ tests/
```

Run lint checks:

```bash
flake8 src/ tests/ --max-line-length=88 --extend-ignore=E203
```

Research modules added in V2 will require their own unit tests, integration tests, security tests, and reproducible evaluation procedures.

---

# 10. Deployment

## Google Cloud Firestore

1. Open the [Google Cloud Console](https://console.cloud.google.com).
2. Create or select a Google Cloud project.
3. Enable Firestore.
4. Create a Firestore database in Native Mode.
5. Configure the project credentials and collection settings.
6. Apply appropriate IAM permissions.

## Google Cloud Functions

The current prototype uses a Google Cloud Functions 2nd Gen-compatible HTTP deployment model.

Before deployment, verify:

- The actual Python entry point in the source code.
- Required environment variables.
- Dependency configuration.
- Firestore permissions.
- Twilio webhook configuration.

Use the deployment configuration appropriate to the current repository implementation.

**Security warning:** Do not expose a sensitive service without implementing and verifying webhook authentication, authorization, rate limiting, and appropriate access controls. An unauthenticated HTTP endpoint is not a production security recommendation.

## Twilio Configuration

1. Log in to the [Twilio Console](https://www.twilio.com/console).
2. Configure an SMS-enabled Twilio phone number.
3. Navigate to Phone Numbers and select the active number.
4. Locate the Messaging configuration.
5. Configure the incoming message webhook.
6. Enter the deployed HTTP endpoint.
7. Select HTTP POST.
8. Save the configuration.

The webhook must validate incoming requests before processing them in a production deployment.

---

# 11. Research and Development Roadmap

SMS-Vault V2 will evolve through independently testable research and engineering milestones.

## Phase 1: Shared Infrastructure Foundation

- Define the unified architecture.
- Establish transport-independent request contracts.
- Design identity and authorization mechanisms.
- Define data-storage and synchronization interfaces.
- Improve Secure-Fetch security.
- Establish testing and documentation standards.

## Phase 2: Secure Low-Connectivity Transactions

- Develop a transaction simulation environment.
- Implement durable request queues.
- Investigate idempotency and replay protection.
- Develop transaction state management.
- Implement synchronization and reconciliation.
- Evaluate reliability under network failures.

## Phase 3: Offline and SMS-Mediated AI

- Evaluate compact AI models.
- Develop local inference prototypes.
- Benchmark quantized models on constrained hardware.
- Develop SMS-based AI interaction.
- Evaluate response quality, latency, memory, and energy consumption.
- Investigate multilingual capabilities.

## Phase 4: Agricultural Intelligence

- Identify reliable agricultural market data sources.
- Design a normalized commodity and mandi data schema.
- Develop price retrieval and validation pipelines.
- Build SMS-based query and response interfaces.
- Investigate regional-language support.
- Evaluate information accuracy and freshness.

## Phase 5: Unified V2 Integration

- Integrate independently developed research modules.
- Establish shared security and synchronization infrastructure.
- Conduct integration and security testing.
- Evaluate performance and reliability.
- Prepare deployment documentation.
- Conduct controlled pilot evaluations.

## Long-term Vision

Build a reusable, open-source offline-first infrastructure framework that enables developers to create essential digital services for communities with limited access to conventional internet-dependent technology.

---

# 12. Security and Responsible Development

Security is a cross-cutting requirement across all three research pillars.

The project will investigate:

- Strong authentication and authorization.
- Secure communication and request validation.
- Encryption at rest and in transit.
- Secret and cryptographic key management.
- Privacy-preserving data handling.
- Replay and duplicate request protection.
- Secure synchronization.
- Auditability and traceability.
- Safe failure and recovery mechanisms.

The current Secure-Fetch prototype has known security limitations and must not be used to store production credentials or process real financial transactions.

Security improvements will be validated through implementation, testing, and review before production-readiness claims are made.

For vulnerability reporting, refer to [SECURITY.md](SECURITY.md).

---

# 13. Contributing

SMS-Vault is an open-source research initiative, and contributions are welcome.

Areas where contributors can participate include:

- Offline-first architecture research.
- Distributed systems and synchronization.
- Cryptography and secure transaction protocols.
- Edge AI and lightweight model deployment.
- SMS communication infrastructure.
- Agricultural data integration.
- Regional-language accessibility.
- Testing, documentation, and reproducible experiments.

Contributions should clearly identify whether they introduce a conceptual proposal, experimental prototype, or validated implementation.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull request.

---

# 14. Project Status

SMS-Vault is an evolving independent open-source research project.

| Component | Status |
|---|---|
| Secure-Fetch SMS prototype | Initial implementation available |
| Google Cloud Firestore integration | Implemented in prototype |
| SMS command processing | Implemented in prototype |
| Interactive Secure-Fetch dashboard | Existing visualization |
| Unified V2 architecture | Research and design |
| Secure offline transaction engine | Planned research and development |
| Local offline AI | Planned research and development |
| SMS-mediated AI | Planned research and development |
| Agricultural intelligence | Planned research and development |
| Unified V2 integration | Future development |

The project prioritizes technical correctness, reproducible research, security, accessibility, and transparent reporting of implementation progress.

---

# 15. Maintainer

**SMS-Vault** is independently initiated and maintained by **Likhith M.**

GitHub: [@likhith0705](https://github.com/likhith0705)

Repository: [sms-vault-secure-fetch](https://github.com/likhith0705/sms-vault-secure-fetch)

Contributions, technical feedback, architecture discussions, and research collaboration are welcome.

---

# 16. License

SMS-Vault is released under the [MIT License](LICENSE).

---

**SMS-Vault — Building digital infrastructure beyond continuous connectivity.**

*Secure Transactions · Offline AI · Agricultural Intelligence*
