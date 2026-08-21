# Secure-Fetch

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.11-blue.svg" alt="Python Version" />
  <img src="https://img.shields.io/badge/Google%20Cloud-Functions-orange.svg" alt="GCP Cloud Functions" />
  <img src="https://img.shields.io/badge/Google%20Cloud-Firestore-yellow.svg" alt="GCP Firestore" />
  <img src="https://img.shields.io/badge/Twilio-SMS-red.svg" alt="Twilio Integration" />
  <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License" />
  <a href="https://likhith0705.github.io/sms-vault-secure-fetch/"><img src="https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen?logo=github" alt="GitHub Pages Status" /></a>
</p>

---

## 🚀 Interactive Architecture

Explore the complete SMS Vault architecture interactively in your browser:

👉 [**Open Interactive Architecture Dashboard →**](https://likhith0705.github.io/sms-vault-secure-fetch/)

[![Interactive Architecture Map](assets/request_lifecycle_flow.png)](https://likhith0705.github.io/sms-vault-secure-fetch/)

*Note: Click the diagram or the link above to view the full interactive, recruiter-grade visualization featuring custom nodes, code mappings, and animated execution lines.*

---

## 📖 Overview

**Secure-Fetch** is an SMS-based cloud data retrieval system. It allows users to **STORE**, **GET**, and **DELETE** personal text data (such as passwords, Wi-Fi credentials, addresses, or keys) from Google Cloud Firestore by sending simple SMS commands. 

No mobile internet or data package is required on the user's phone, making it highly reliable for remote areas, low-connectivity zones, or offline situations.

---

## 🎨 System Architecture & Diagrams

### ASCII Architecture

```text
+----------------+          SMS Text           +----------------------+
|  Mobile Phone  | ==========================> |  Twilio Webhook API  |
| (No Internet)  | <========================== |                      |
+----------------+         TwiML Reply         +----------------------+
                                                          ||
                                                          || HTTP POST (Payload)
                                                          \/
+-----------------------+   Read/Write doc    +----------------------+
| Google Cloud Database | <=================> | Google Cloud Function|
| (Firestore Document)  |                     |  (Secure-Fetch App)  |
+-----------------------+                     +----------------------+
```

### Deployment Architecture

```mermaid
graph TD
    subgraph User Realm
        Phone["📱 Mobile Device"]
    end

    subgraph Twilio Cloud
        TwilioAPI["📞 Twilio SMS Gateway"]
    end

    subgraph Google Cloud Platform
        subgraph Cloud Run Environment
            GCF["⚡ Cloud Function <br> (Python 3.11 Runtime)"]
        end
        subgraph Serverless Database
            Firestore[("🗄️ GCP Firestore <br> Vault Collection")]
        end
    end

    Phone -- "Sends SMS Command" --> TwilioAPI
    TwilioAPI -- "Triggers HTTP Webhook" --> GCF
    GCF -- "Perform CRUD operations" --> Firestore
    GCF -- "Replies with TwiML XML" --> TwilioAPI
    TwilioAPI -- "Delivers SMS Reply" --> Phone
```

### Sequence Flow Diagram

```mermaid
sequenceDiagram
    autonumber
    actor User as Mobile Phone User
    participant Twilio as Twilio Webhook
    participant GCF as Google Cloud Function
    participant DB as Cloud Firestore

    User->>Twilio: Sends SMS (e.g., "STORE wifi pass123")
    Twilio->>GCF: POST Request (urlencoded Form Data)
    Note over GCF: Configures Settings & <br> Parses incoming payload
    GCF->>GCF: command_parser parses "STORE", "wifi", "pass123"
    alt Command Valid
        GCF->>DB: set_document("wifi", {"value": "pass123"})
        DB-->>GCF: Success acknowledgment
        GCF-->>Twilio: HTTP 200 with XML (TwiML "Success! Data stored.")
    else Parsing / Missing Params Error
        GCF-->>Twilio: HTTP 200 with XML (TwiML "Error details & Usage help")
    end
    Twilio-->>User: Delivers reply SMS
```

### Operation Execution Flowchart

```mermaid
flowchart TD
    Start([Incoming Request Received]) --> Auth[Parse Request Payload]
    Auth --> IsTwilio{Is Request from Twilio?}
    
    IsTwilio -- Yes --> ParseCmd[Extract message body from Form Body]
    IsTwilio -- No --> ParseJSON[Extract message body from JSON payload]
    
    ParseCmd --> ExecParse[Parse using command_parser]
    ParseJSON --> ExecParse
    
    ExecParse --> Valid{IsValid Command?}
    
    Valid -- No (Command Error) --> ErrorMsg[Construct syntax error reply]
    Valid -- Yes --> RunOp{Command Type?}
    
    RunOp -- GET --> GetDoc[Fetch keyword from Firestore]
    GetDoc --> Found{Exists?}
    Found -- Yes --> SuccessGet[Return Document Value]
    Found -- No --> NotFoundGet[Return Key Not Found message]
    
    RunOp -- STORE --> SaveDoc[Write value to Firestore]
    SaveDoc --> SuccessSave[Return Success message]
    
    RunOp -- DELETE --> DelDoc[Delete document from Firestore]
    DelDoc --> DelFound{Exists & Deleted?}
    DelFound -- Yes --> SuccessDel[Return Deletion message]
    DelFound -- No --> NotFoundDel[Return Deletion Error message]
    
    ErrorMsg & SuccessGet & NotFoundGet & SuccessSave & SuccessDel & NotFoundDel --> FormatReply{Format Response}
    
    FormatReply -- Twilio Client --> XmlReply[Wrap in TwiML XML Response]
    FormatReply -- Custom Client --> RawReply[Return raw text string]
    
    XmlReply & RawReply --> End([Return HTTP 200 Response])
```

---

## ⚡ Features

- **Internet-Free Retrieval**: Fetch, store, and manage variables using native SMS capabilities.
- **Dual Client Payload Parsing**:
  - Automatically parses standard Twilio urlencoded webhooks (`Body`/`From`).
  - Supports custom JSON requests (e.g. `{"message": "GET key"}`) from Android or client integrations.
- **Dedicated Database Layer**: Isolated `FirestoreService` decoupling CRUD queries from handlers.
- **Robust Syntax Parser**: Regularized command parser that verifies argument count and values.
- **Detailed Logging**: Logs incoming payloads, service operations, errors, and system warnings to standard output (highly integrated with Google Cloud Logging).
- **Environment Driven**: Isolated configuration file loading values dynamically using `.env`.
- **Full Test Suite**: Fully automated test coverage with mocked Firestore engine.
- **Containerized Development**: Local testing using Docker & Docker Compose setup.

---

## 🛠️ Technology Stack

- **Runtime**: Python 3.11
- **Deployment Platform**: Google Cloud Functions (2nd Gen)
- **Database**: Google Cloud Firestore (Serverless Native mode)
- **Messaging Gateway**: Twilio SMS API
- **Local Sandbox**: Docker, Docker Compose, Google Functions Framework
- **Testing**: Pytest, Pytest-Mock
- **Linter & Formatter**: Black, Flake8, isort

---

## 📂 Folder Structure

```text
secure-fetch/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── workflows/
│       └── ci.yml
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
├── tests/
│   ├── test_commands.py
│   └── test_firestore.py
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── LICENSE
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── CHANGELOG.md
├── PULL_REQUEST_TEMPLATE.md
├── requirements.txt
└── pyproject.toml
```

---

## ⚙️ Installation & Local Setup

### Prerequisite
Ensure you have the following installed:
- Python 3.11+
- Docker & Docker Compose

### 1. Clone the repository
```bash
git clone https://github.com/your-username/secure-fetch.git
cd secure-fetch
```

### 2. Configure Environment Variables
Copy the `.env.example` template:
```bash
cp .env.example .env
```
Update `.env` with your Firestore configuration, project IDs, and Twilio parameters.

### 3. Run Locally with Docker
You can easily spin up the functions framework inside Docker to test webhooks locally:
```bash
docker compose up --build
```
This runs a local server listening at `http://localhost:8080`.

### 4. Direct Local Setup (Virtual Environment)
```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows use: venv\Scripts\activate

# Install with development dependencies
pip install -e .[dev]

# Start server locally
functions-framework --target=manage_vault_android --source=src/secure_fetch/main.py --port=8080 --debug
```

---

## 🧪 Testing

We use `pytest` for unit testing. You can run all test suites locally:

```bash
# Run pytest with stdout logs enabled
pytest -v
```

To run formatting and lint checks:
```bash
# Black
black --check src/ tests/

# isort
isort --check-only src/ tests/

# Flake8
flake8 src/ tests/ --max-line-length=88 --extend-ignore=E203
```

---

## 🚀 Deployment Guide

### Google Cloud Firestore Setup
1. Open the [Google Cloud Console](https://console.cloud.google.com).
2. Create or select a Google Cloud Project.
3. Search for **Firestore** and click **Create Database**.
4. Choose **Native Mode** and select your preferred region.
5. Create a collection named `vault` (or customize via `FIRESTORE_COLLECTION` in environment settings).

### Google Cloud Function Deployment
To deploy the Python function to GCP Cloud Functions, use the following `gcloud` command from the repository root:

```bash
gcloud functions deploy secure-fetch-sms \
    --gen2 \
    --runtime=python311 \
    --region=us-central1 \
    --trigger-http \
    --allow-unauthenticated \
    --entry-point=manage_vault_android \
    --source=. \
    --set-env-vars FIRESTORE_COLLECTION=vault,GCP_PROJECT_ID=your-gcp-project-id
```

### Twilio Configuration
1. Log in to your [Twilio Console](https://www.twilio.com/console).
2. Purchase/obtain a Twilio Phone Number.
3. Navigate to **Phone Numbers > Active Numbers > [Your Phone Number]**.
4. Scroll down to the **Messaging** section.
5. Under **A Message Comes In**, select **Webhook** and paste your deployed Google Cloud Function URL.
6. Set the HTTP method to **HTTP POST**.
7. Click **Save**.

---

## 📲 Usage Examples

To use the service, send an SMS message to your Twilio number with one of the following commands:

### 1. Store Data
**Command:** `STORE <keyword> <value>`
- **SMS Sent:** `STORE wifi home_password_99!`
- **Response:** `Success! Data for 'wifi' has been stored.`

### 2. Retrieve Data
**Command:** `GET <keyword>`
- **SMS Sent:** `GET wifi`
- **Response:** `Data for 'wifi': home_password_99!`

### 3. Delete Data
**Command:** `DELETE <keyword>`
- **SMS Sent:** `DELETE wifi`
- **Response:** `Success! Data for 'wifi' has been deleted.`

---

## 🗺️ Roadmap & Future Improvements

- [ ] **Twilio Signature Verification**: Validate incoming requests to ensure they originate from Twilio.
- [ ] **Multi-user Isolation**: Add user phone number authentication to restrict vault operations per sender.
- [ ] **Encrypted Storage**: Encrypt the data payloads using AES-256 before writing to Firestore.
- [ ] **Command Aliasing**: Support shorter abbreviations (`S`, `G`, `D`).

---

## 🤝 Contributing

We welcome pull requests! Please read our [Contributing Guidelines](CONTRIBUTING.md) to get started.

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
