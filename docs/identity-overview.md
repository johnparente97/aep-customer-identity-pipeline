# Identity Overview: Financial Services Context

## What is ECID?
The **Experience Cloud ID (ECID)** is a persistent, universal identifier assigned to a device or browser by the Adobe Experience Platform Identity Service. 
- **Format**: 38-character numeric string.
- **Role**: It serves as the primary key for anonymous behavior, allowing us to track user engagement before they authenticate.

## Importance in Financial Services (FSI)
In the financial sector, the customer journey is often fragmented across long consideration cycles and multiple devices.
1. **Compliance & Governance**: FSI requires strict separation of authenticated (known) and unauthenticated data until explicit consent or login occurs.
2. **Journey Continuity**: A user might research "Mortgage Rates" on a mobile device (Anonymous ECID A) and later apply on a desktop (Authenticated CRM ID). Identity Resolution bridges this gap.
3. **Attribution**: Accurately crediting the initial anonymous touchpoint to the final conversion is impossible without robust identity stitching.

## Enabling Personalization & Attribution
By resolving disparate identities (ECID, Email, CRM ID) into a single **Real-Time Customer Profile**, we unlock:
- **Consistent Messaging**: Suppress "Apply Now" ads for users who have already applied, regardless of the device they are using.
- **Next Best Action**: Deliver personalized offers (e.g., "Complete your application") the moment a user authenticates.
- **Full-Funnel Analytics**: View the complete path to conversion from the first anonymous ad click to the final signed contract.
