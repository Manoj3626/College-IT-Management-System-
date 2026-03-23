/**
 * 🛰️ ServiceNow "Scripts - Background" - Portal Navigation Logic
 * This script demonstrates the logic for redirecting Users to 
 * their specific Dashboards inside the Service Portal.
 */

gs.info("🌐 INITIATING PORTAL NAVIGATION SETUP...");

// 1. Create a "Navigation Rule" for the Portal
var navigationRule = [
    { role: 'x_coll_it.student', page: '/sp?id=it_student_portal' },
    { role: 'x_coll_it.technician', page: '/sp?id=it_tech_workspace' },
    { role: 'x_coll_it.admin', page: '/sp?id=it_admin_console' }
];

// Simulation of the logic you would put in a "Login Redirection" 
// or "Header Widget" Client Script:

var simulatedCode = [
    "/* --- PORTAL CLIENT SCRIPT --- */",
    "var userRole = '';",
    "if (hasRole('x_coll_it.admin')) userRole = 'admin';",
    "else if (hasRole('x_coll_it.technician')) userRole = 'tech';",
    "else if (hasRole('x_coll_it.student')) userRole = 'student';",
    "",
    "switch (userRole) {",
    "    case 'student': location.href = '/sp?id=it_student_portal'; break;",
    "    case 'tech': location.href = '/sp?id=it_tech_workspace'; break;",
    "    case 'admin': location.href = '/sp?id=it_admin_console'; break;",
    "    default: location.href = '/sp'; ",
    "}"
].join('\n');

gs.info("\n--------------------------------------------------");
gs.info("📝 CLIENT SCRIPT LOGIC (PROTOTYPE):");
gs.info(simulatedCode);
gs.info("--------------------------------------------------");

// 2. CREATE SEPARATE DASHBOARD PAGES (REPRESENTATIVE)
var pages = ['it_student_portal', 'it_tech_workspace', 'it_admin_console'];
pages.forEach(function(pageID) {
    var grPage = new GlideRecord('sp_page');
    if (!grPage.get('id', pageID)) {
        grPage.initialize();
        grPage.id = pageID;
        grPage.title = pageID.split('_')[1].toUpperCase() + " Workspace";
        grPage.sys_scope = getScopeID("x_coll_it");
        grPage.insert();
        gs.info("✅ Created Portal Page: " + pageID);
    }
});

// Helper to find scope ID
function getScopeID(scopeName) {
    var gr = new GlideRecord('sys_app');
    if (gr.get('scope', scopeName)) return gr.getUniqueValue();
    return '';
}

gs.info("\n🚀 SCRIPTS-BACKGROUND PORTAL NAVIGATION COMPLETED.");
