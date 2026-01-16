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

## Technical Framework & Implementation

### Framework Simulation
This project does **not** rely on external SDKs or frameworks. Instead, it simulates the architectural framework of **Adobe Experience Platform (AEP)** using vanilla JavaScript (Node.js runtime).

*   **Language**: JavaScript (ES6+)
*   **Runtime**: Node.js
*   **Dependencies**: None (Zero-dependency implementation for transparency)
*   **Concept**: Simulates the *Identity Graph* logic found in enterprise Customer Data Platforms (CDPs).

### Application Logical Flow
1.  **Identity Service**: Generates deterministic and probabilistic IDs.
2.  **Profile Store**: In-memory object representing the Real-Time Customer Profile.
3.  **Event Processor**: Handles "Login" events to trigger identity resolution.

## Usage Instructions

This is a console-based simulation application. Follow the steps below to run the lifecycle demo locally.

### 1. Prerequisites
Ensure you have **Node.js** installed on your machine.
Check by running:
```bash
node -v
```

### 2. execution
Navigate to the project root directory and run the simulation script:

```bash
# Run the simulation
node simulation/identity-flow.js
```

### 3. Understanding the Output
The application acts as a CLI logger, printing the state of the user profile at each stage:
*   **Phase 1 [Anonymous]**: You will see a profile with only an `ECID` and `status: "anonymous"`.
*   **Phase 2 [Login Event]**: Logs will show an attempt to authenticate with `email` and `crmId`.
*   **Phase 3 [Stitched]**: The final profile will show a merged `identityMap` containing all three identifiers linked together, with `status: "known"`.

## Application Link
*   **Simulation Entry Point**: [simulation/identity-flow.js](simulation/identity-flow.js) - This file contains the executable application logic.

