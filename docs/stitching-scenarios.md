# Stitching Scenarios

This document outlines the three core user journeys demonstrated in the simulation.

## Scenario 1: Anonymous Visit (The "Prospect")
**User State**: Unknown
**Identifiers**: `ECID` only.

1. **Action**: User lands on the "High Yield Savings" landing page from a Google Ad.
2. **Data Capture**: Adobe Launch generates an ECID.
3. **Profile**: A profile fragment is created.
   - `IdentityMap: { ECID: [ ... ] }`
   - `Segment: "Unknown Visitor"`
4. **Marketing Value**: We can retarget this ECID with display ads for Savings Accounts, but we cannot email them.

---

## Scenario 2: Authentication & Stitching (The "Conversion")
**User State**: Transitioning from Unknown to Known.
**Identifiers**: `ECID` + `CRM ID` + `Email`.

1. **Action**: User clicks "Log In" to check their existing Checking Account.
2. **Data Capture**:
   - The persistent ECID is sent in the request.
   - The Authentication Service returns the hashed Email and CRM ID.
3. **Stitching**: AEP receives an event containing all three IDs.
   - The Identity Graph creates a link.
4. **Profile Update**:
   - The anonymous profile is merged into the existing (or new) Known Profile.
   - `IdentityMap: { ECID: [...], CRM_ID: [...], Email: [...] }`
5. **Marketing Value**: We stop showing "New Customer" offers and start showing "Upgrade to Gold Status" offers.

---

## Scenario 3: Cross-Device Return (The "Loyalist")
**User State**: Known (on a new device).
**Identifiers**: New `ECID` --> Stitched to existing `CRM ID`.

1. **Action**: User downloads the Mobile App and logs in.
2. **Data Capture**: 
   - A *new* ECID (mobile) is generated.
   - User provides credentials -> CRM ID is retrieved.
3. **Stitching**: 
   - The Graph links `Mobile ECID` <--> `CRM ID`.
   - Now `Desktop ECID` <--> `CRM ID` <--> `Mobile ECID`.
4. **Result**:
   - The profile now has **2 ECIDs**.
5. **Marketing Value**: If they viewed "Mortgage" on Desktop, we can push a "Mortgage Rates" notification to the Mobile App.
