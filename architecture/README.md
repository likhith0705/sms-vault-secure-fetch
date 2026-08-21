# SMS Vault Architecture Visualization Dashboard

This is a **recruiter-grade, interactive project workflow visualization** for SMS Vault. It illustrates the serverless SMS-based secure data storage architecture, detailing both the request processing lifecycle and the system infrastructure deployment patterns.

---

## 🚀 System Overview

**SMS Vault** is an internet-free, serverless secure storage gateway. It allows users without mobile data or internet access to securely **STORE**, **GET**, and **DELETE** sensitive text-based data (Wi-Fi passwords, emergency backup codes, keys) inside Google Cloud Firestore using basic SMS text messages.

---

## 🛠️ Technology Stack

The actual SMS Vault project is built with:
- **Runtime**: Python 3.11
- **Serverless Hosting**: Google Cloud Functions (2nd Gen / Cloud Run)
- **Database**: Google Cloud Firestore (Native Mode NoSQL Document Store)
- **SMS Gateway**: Twilio SMS API / Webhooks
- **Client Automation**: Tasker Script / Android Webhook triggers
- **Local Dev Sandbox**: Docker & Docker Compose, GCP Functions Framework

The visualization app is built with:
- **Core**: React 19 + Vite 8
- **Workflow Canvas**: React Flow (`@xyflow/react`)
- **Typography & Icons**: Inter Font (Google Fonts) & `lucide-react`
- **Styling**: Tailwind-free glassmorphic Vanilla CSS

---

## 🔁 Main Requests Lifecycle

When a command is received, the message follows a horizontal processing pipeline:
1. **User (Cellular)** ➔ Sends SMS command (e.g. `STORE wifi password123`).
2. **Twilio SMS Gateway** ➔ Receives the SMS and performs an HTTP Webhook POST to the GCF endpoint.
3. **Tasker / Client App** ➔ Alternatively sends a direct JSON request payload to bypass Twilio.
4. **Google Cloud Run (GCF)** ➔ Flask framework triggers the `manage_vault_android` entrypoint.
5. **SMS Handler** (`sms_handler.py`) ➔ Detects incoming request content types, extracts payloads, and routes command body.
6. **Command Parser** (`command_parser.py`) ➔ Validates grammar, command tokens, parameters, and extracts keyword keys and values.
7. **Action Branches**:
   - **STORE** ➔ Maps key-value arguments, invokes `FirestoreService.set_document(key, value)`.
   - **GET** ➔ Invocates `FirestoreService.get_document(key)`. Returns value if found, or maps to not-found error.
   - **DELETE** ➔ Invokes `FirestoreService.delete_document(key)`. Performs removal if existing.
   - **Invalid Command** ➔ Catches parse exceptions and constructs help/usage text replies.
8. **Firestore Service** (`firestore_service.py`) ➔ Triggers the GCP Firestore SDK client client.
9. **Responses** (`responses.py`) ➔ Merges query status with success/error text templates.
10. **TwiML Formatter** (`utils.py`) ➔ Wraps Twilio replies in TwiML XML markup. JSON clients receive plain text.
11. **SMS Gateway / Client** ➔ Returns response to User's mobile screen.

---

## 📦 Deployment Architecture

The secondary view highlights the cloud engineering infrastructure layout:
- **Developer** pushes code to **GitHub**.
- **GitHub Actions** runs CI tests and triggers compilation.
- **Docker** packages the Python environment.
- **gcloud CLI** deploys the container to **GCP Cloud Run** hosting.
- **Cloud Run** maps IAM authentications to **Cloud Firestore** collections and maps incoming API requests via the public **HTTP Endpoint**.

---

## 💻 How to Run the Visualization Locally

To view and interact with this diagram on your local system, run:

1. **Navigate to the architecture folder**:
   ```bash
   cd architecture
   ```

2. **Ensure dependencies are installed**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```

4. **Open the browser**:
   Click on the local URL output in your terminal (usually `http://localhost:5173`) to view the interactive diagram.
