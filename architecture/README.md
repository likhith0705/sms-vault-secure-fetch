# SMS-Vault Architecture Explorer

This React Flow dashboard visualizes the **current Secure-Fetch prototype** within the broader SMS-Vault research framework. It currently contains two views: request lifecycle and deployment architecture.

> Scope note: the dashboard does not yet visualize the planned low-connectivity transaction, offline-AI, or agricultural-information modules. Those remain research workstreams described in the root [README](../README.md) and [roadmap](../docs/ROADMAP.md).

## Current prototype overview

Secure-Fetch accepts SMS-gateway webhook payloads or custom JSON requests, parses STORE/GET/DELETE commands, invokes a Firestore service, and returns a response. A basic phone can use the SMS path without a mobile-data plan, but the carrier, SMS gateway, and cloud backend still require network connectivity. This is SMS-accessible cloud retrieval, not fully disconnected cloud processing.

## Technology

The dashboard is built with React, Vite, `@xyflow/react`, and `lucide-react`.

The visualized backend prototype uses Python 3.11, Google Cloud Functions / Cloud Run infrastructure, Firestore, Twilio webhooks, Docker, and GitHub Actions. Refer to the root README for the verified current setup and limitations.

## Views

- **Request Lifecycle:** traces an incoming command through the gateway, HTTP handler, parser, Firestore service, and response formatter.
- **Deployment Architecture:** illustrates the current prototype's development and cloud deployment components.

The cards provide descriptions and source references. Source links should open repository files on GitHub; they do not refer to a developer's local filesystem.

## Run locally

```bash
cd architecture
npm install
npm run dev
```

Open the local Vite URL printed in the terminal.

## Build and lint

```bash
npm run build
npm run lint
```
