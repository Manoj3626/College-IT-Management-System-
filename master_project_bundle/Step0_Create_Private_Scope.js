/**
 * 🛰️ ServiceNow "Scripts - Background" - Create Private Scoped Application
 * This script demonstrates the core metadata required to build a 
 * Scoped Application via background scripts.
 */

var appName = "College IT Incident Management";
var appScope = "x_coll_it"; // Replace with your own vendor prefix if needed
var appDescription = "Private scope for isolating College IT business logic and security.";

gs.info("🚀 INITIATING PRIVATE SCOPE CREATION...");

// --- 1. SEARCH FOR EXISTING SCOPE ---
var grScope = new GlideRecord('sys_app');
if (grScope.get('scope', appScope)) {
    gs.info("✅ SCOPE ALREADY EXISTS: " + appScope + " (" + grScope.name + ")");
} else {
    // --- 2. CREATE THE SCOPE METADATA ---
    grScope.initialize();
    grScope.name = appName;
    grScope.scope = appScope;
    grScope.short_description = appDescription;
    grScope.active = true;
    
    // Set Versioning and Access
    grScope.version = "1.0.0";
    grScope.can_edit_in_studio = true;
    grScope.runtime_access_tracking = "none"; // Simplified for this simulation
    
    var appID = grScope.insert();
    
    gs.info("✨ SUCCESS: Created Private Scoped App with sys_id: " + appID);
    gs.info("📌 All subsequent tables should now be prefixed with: " + appScope + "_");
}

// --- 2. CREATE A SYSTEM PROPERTY FOR THE SCOPE ---
var grProp = new GlideRecord('sys_properties');
if (!grProp.get('name', appScope + ".active")) {
    grProp.initialize();
    grProp.name = appScope + ".active";
    grProp.value = "true";
    grProp.description = "Global toggle for the College IT system.";
    grProp.sys_scope = grScope.getUniqueValue(); // Link to our new scope
    grProp.insert();
    gs.info("✅ Set System Property: " + appScope + ".active");
}

gs.info("\n--------------------------------------------------");
gs.info("📝 NEXT STEPS: Now you can switch to this context in the ");
gs.info("Application Picker or Studio to begin building!");
gs.info("--------------------------------------------------");
