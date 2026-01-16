# Identity Map & Namespaces

The **Identity Map** is the core data structure within a Real-Time Customer Profile that holds all identifiers associated with an individual.

## Identity Namespaces

We utilize three primary namespaces in this pipeline:

### 1. ECID (Experience Cloud ID)
- **Type**: Cookie/Device-based.
- **Collection Timing**: On first page load.
- **Purpose**: Tracks anonymous browsing behavior (page views, clicks, interest signals).
- **Persistence**: High (until cookie deletion).
- **Authenticated State**: `Ambiguous`

### 2. Email (SHA-256 Hashed)
- **Type**: PI (Personal Information).
- **Collection Timing**: On newsletter signup, application start, or login.
- **Purpose**: Activation channel identifier; links online behavior to email marketing platforms.
- **Authenticated State**: `Authenticated`

### 3. CRM ID (Backend Customer ID)
- **Type**: Cross-Device / Stable ID.
- **Collection Timing**: On successful authentication (Login).
- **Purpose**: The "Golden Record" key. Links web data to core banking systems, transaction history, and offline data.
- **Authenticated State**: `Authenticated`

## Merging Logic (Stitching)

When a user with an existing **ECID** provides an **Email** or **CRM ID**, Adobe Experience Platform's Identity Service "stitches" these identifiers together.

**Graph Logic:**
- **Scenario**: User browses anonymously (ECID 123).
- **Event**: User logs in (CRM ID 999).
- **Result**: The Identity Graph links `ECID 123` <--> `CRM ID 999`. 
- **Benefit**: All historical behavioral data from `ECID 123` is now associated with the profile of `CRM ID 999`.
