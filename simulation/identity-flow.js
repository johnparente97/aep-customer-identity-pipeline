/**
 * AEP Identity Graph Simulation
 * -------------------------------------------------------------------------
 * This script simulates the lifecycle of a customer identity in Adobe Experience Platform.
 * It demonstrates:
 * 1. ECID Generation (Experience Cloud ID) for anonymous users.
 * 2. Profile Creation (The "Real-Time Customer Profile").
 * 3. Identity Stitching: Linking ECID with CRM ID and Email upon authentication.
 */

// --- 1. Utility Functions ---

/**
 * Simulates the generation of a 38-character numeric ECID.
 * In a real Adobe implementation, the Visitor ID Service generates this.
 * @returns {string} The simulated ECID.
 */
function generateECID() {
    let ecid = "";
    for (let i = 0; i < 38; i++) {
        ecid += Math.floor(Math.random() * 10);
    }
    return ecid;
}

/**
 * Logger helper to visualize the state transformations.
 * @param {string} stepName - The name of the step in the journey.
 * @param {object} profile - The current state of the user profile.
 */
function logProfileState(stepName, profile) {
    console.log(`\n--- [${stepName}] ---`);
    console.log(JSON.stringify(profile, null, 2));
    console.log("--------------------------------------------------\n");
}

// --- 2. Identity Models ---

/**
 * Represents the Customer Profile in AEP.
 * Initially, this profile may only exist as a fragment linked to an ECID.
 */
class CustomerProfile {
    constructor() {
        this.identityMap = {
            ECID: [],
            email: [],
            crmId: []
        };
        this.status = "anonymous"; // anonymous | known
        this.attributes = {
            segmentMembership: [] // Example of profile data
        };
    }

    /**
     * Initializes a new session with an ECID.
     * This represents a user landing on the site for the first time.
     */
    initializeSession() {
        const newECID = generateECID();
        this.identityMap.ECID.push({
            id: newECID,
            authenticatedState: "ambiguous", // standard ECID state
            primary: true
        });
        
        console.log(`> Generated new ECID: ${newECID}`);
        console.log("> User is currently ANONYMOUS.");
    }

    /**
     * Simulates a user logging in.
     * This triggers Identity Stitching: ECID tells AEP "I belong to this CRM ID".
     * @param {string} email - User's email address.
     * @param {string} crmId - User's backend CRM Identifier.
     */
    login(email, crmId) {
        console.log(`\n> User attempting login with Email: ${email}`);

        // Update Identity Map (Stitching)
        // In AEP, this happens when data flows into the Identity Service.
        
        // Add Email Identity
        this.identityMap.email.push({
            id: email,
            authenticatedState: "authenticated",
            primary: false
        });

        // Add CRM ID Identity
        this.identityMap.crmId.push({
            id: crmId,
            authenticatedState: "authenticated",
            primary: false // Depending on config, CRM ID might become primary
        });

        // Update Profile Status
        this.status = "known";
        
        // Example: Add them to a financial segment roughly based on login
        this.attributes.segmentMembership.push("financial_services_prospect");

        console.log("> Login Successful. Identities stitched.");
        console.log("> User status updated to KNOWN.");
    }
}

// --- 3. Simulation Flow ---

function runSimulation() {
    console.log("AEP Identity Pipeline Simulation Starting...\n");

    // Step 1: User visits the site (Anonymous)
    // ----------------------------------------
    const userProfile = new CustomerProfile();
    userProfile.initializeSession();
    
    logProfileState("Step 1: Anonymous Web Visit", userProfile);

    // Step 2: User browses (Simulated delay or action)
    // ----------------------------------------
    console.log("... User is browsing 'Credit Card Offers' pages ...");
    
    // Step 3: User Authenticates (Identity Stitching)
    // ----------------------------------------
    // They sign in to check their application status.
    const mockEmail = "analytics.pro@example.finance.com";
    const mockCrmId = "crm-882910-x";
    
    userProfile.login(mockEmail, mockCrmId);

    logProfileState("Step 3: Post-Authentication (Stitched Profile)", userProfile);

    console.log("Simulation Complete.");
}

// Execute
runSimulation();
