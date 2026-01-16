# Enterprise Identity Pipeline (AEP Simulation)

## Project Overview
This repository contains a reference implementation of an **Identity Resolution Pipeline** designed for the Financial Services industry, modeled after **Adobe Experience Platform (AEP)** architecture. 

It demonstrates the critical capability of **Identity Stitching**: the process of merging anonymous behavioral data (ECID) with known customer records (CRM ID, Email) to create a unified, Real-Time Customer Profile.

## Business Context & Value
In modern financial marketing, the "Identity Graph" is the engine of personalization. Without it, banks risk:
1.  **Disjointed Experiences**: Promoting a checking account to a user who just opened one on their phone.
2.  **Attribution Blindness**: Failing to credit top-of-funnel display ads for conversions that happen in-branch or on desktop.
3.  **Compliance Risks**: Mishandling data privacy by failing to link consent preferences across devices.

**This project solves for these challenges by demonstrating how to:**
- Persistently track anonymous prospects via ECID.
- deterministically link devices to a master customer profile upon authentication.
- Maintain a strictly governed Identity Map that respects PII separation.

## Architecture

### 1. The Identity Graph (`simulation/identity-flow.js`)
A lightweight, dependency-free JavaScript simulation that models the AEP Identity Service logic:
- **ECID Generation**: Simulates the visitor ID service.
- **State Management**: Tracks users from `Anonymous` -> `Authenticated`.
- **Graph Stitching**: Merges ephemeral IDs with persistent CRM records.

### 2. Documentation Strategy (`docs/`)
-   [**Identity Overview**](docs/identity-overview.md): Strategic breakdown of why Identity Service is the backbone of the MarTech stack.
-   [**Identity Map**](docs/identity-map.md): Technical deep-dive into namespaces (ECID, Email, CRM ID) and graph logic.
-   [**Stitching Scenarios**](docs/stitching-scenarios.md): Walkthrough of core user journeys (Prospect vs. Customer).

## Getting Started

### Prerequisites
- Node.js (for running the simulation)

### Running the Simulation
Execute the identity flow script to observe the profile transitions in real-time logs:

```bash
node simulation/identity-flow.js
```

### Expected Output
You will observe the console logs tracing the lifecycle of a user:
1.  **Generation**: A new 38-char ECID is assigned.
2.  **Navigation**: Anonymous state is logged.
3.  **Authentication**: User provides credentials.
4.  **Stitching**: The system outputs the final, merged Identity Map containing ECID, Email, and CRM ID.

---
*This project is a conceptual demonstration for educational and architectural planning purposes. It does not contain production banking data.*
