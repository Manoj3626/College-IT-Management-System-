/**
 * 🛠️ ServiceNow "Scripts - Background" - Full Project Simulation
 * This script demonstrates the entire "College IT Incident Management" process
 * safely from the Background Scripts module.
 */

// --- 1. SET UP THE SCENE (SIMULATION DATA) ---
var studentName = "Manoj A";
var techName = "Rahul R";
var category = "hardware"; // Change to 'software' or 'network' to test routing
var shortDesc = "Monitor flickering in Lab 304";

gs.print("🚀 STARTING: College IT Management System Simulation...");

// --- 2. CREATE THE INCIDENT RECORD (u_campus_it_ticket) ---
var grTicket = new GlideRecord('u_campus_it_ticket');
grTicket.initialize();

// Setting initial values
grTicket.short_description = shortDesc;
grTicket.u_category = category;
grTicket.state = '1'; // New
grTicket.priority = '3'; // Moderate

// --- 3. AUTO-ASSIGNMENT LOGIC (SIMULATED BUSINESS RULE) ---
var groupName = '';
switch (category) {
    case 'hardware': groupName = 'Hardware Support Tier 1'; break;
    case 'software': groupName = 'Software & Account Support'; break;
    case 'network': groupName = 'Network Admins'; break;
    default: groupName = 'Service Desk';
}

// Map Group Name to sys_id
var grGroup = new GlideRecord('sys_user_group');
if (grGroup.get('name', groupName)) {
    grTicket.assignment_group = grGroup.getUniqueValue();
    gs.print("✅ ACTION: Auto-Assigned to Group -> " + groupName);
} else {
    gs.print("⚠️ WARNING: Assignment Group '" + groupName + "' not found. Using default.");
}

// --- 4. FIND AND ASSIGN THE TECHNICIAN (SIMULATED WORKFLOW) ---
var grUser = new GlideRecord('sys_user');
if (grUser.get('name', techName)) {
    grTicket.assigned_to = grUser.getUniqueValue();
    grTicket.state = '2'; // In Progress
    gs.print("✅ ACTION: Assigned to Technician -> " + techName);
}

// --- 5. INSERT THE RECORD ---
var ticketSysID = grTicket.insert();
gs.print("✨ SUCCESS: Ticket " + grTicket.number + " created with sys_id: " + ticketSysID);

// --- 6. SIMULATE RESOLUTION ---
var grUpdate = new GlideRecord('u_campus_it_ticket');
if (grUpdate.get(ticketSysID)) {
    grUpdate.state = '6'; // Resolved
    grUpdate.close_notes = "Resolved by technician. Replaced faulty HDMI cable.";
    grUpdate.update();
    
    gs.print("🏁 FINAL: Ticket has been marked as RESOLVED.");
}

// --- 7. VERIFY THE RESULTS ---
gs.print("--------------------------------------------------");
gs.print("📊 SUMMARY REPORT:");
gs.print("Total Active Campus IT Tickets: " + grUpdate.getRowCount());
gs.print("Current State: " + grUpdate.state.getDisplayValue());
gs.print("Assigned Group: " + grUpdate.assignment_group.getDisplayValue());
gs.print("Assigned Tech: " + grUpdate.assigned_to.getDisplayValue());
gs.print("--------------------------------------------------");

gs.print("🚀 SIMULATION COMPLETED SUCCESSFULLY.");
