/**
 * 📊 ServiceNow "Scripts - Background" - Bulk Data Generator
 * Table: Campus IT Ticket [x_coll_it_ticket]
 * This script populates your system with 100+ simulated tickets 
 * for performance testing and dashboard visualization.
 */

var totalTickets = 100;
var tableName = 'x_coll_it_ticket';

gs.info("📊 INITIATING BULK DATA GENERATION (" + totalTickets + " records)...");

// --- 1. SAMPLE DATA MATRICES ---
var categories = ['hardware', 'software', 'network', 'account_access'];
var priorities = ['1', '2', '3', '4'];
var states = ['1', '2', '3', '6', '7']; // New, In Progress, On Hold, Resolved, Closed
var issues = [
    "Laptop screen flickering", "Cannot connect to WiFi in library", "Excel license expired",
    "Printers not working in Block C", "Canvas LMS login error", "Projector bulb burnt out",
    "VPN disconnecting randomly", "Account locked after 3 failed attempts", "Slow internet in dormitory"
];

// --- 2. GET USER & GROUP LISTS ---
var students = [];
var grStudents = new GlideRecord('sys_user');
grStudents.addQuery('active', true);
grStudents.addQuery('user_name', 'STARTSWITH', 'manoj'); // Use our previously created student
grStudents.query();
while (grStudents.next()) students.push(grStudents.getUniqueValue());

var techs = [];
var grTechs = new GlideRecord('sys_user');
grTechs.addQuery('active', true);
grTechs.addQuery('user_name', 'STARTSWITH', 'rahul'); // Use our previously created tech
grTechs.query();
while (grTechs.next()) techs.push(grTechs.getUniqueValue());

var groups = [];
var grGroups = new GlideRecord('sys_user_group');
grGroups.addQuery('active', true);
grGroups.addQuery('name', 'CONTAINS', 'Support');
grGroups.query();
while (grGroups.next()) groups.push(grGroups.getUniqueValue());

// --- 3. GENERATE THE DATA ---
for (var i = 0; i < totalTickets; i++) {
    var grTicket = new GlideRecord(tableName);
    grTicket.initialize();

    // Randomize
    var randomIssue = issues[Math.floor(Math.random() * issues.length)];
    var randomCategory = categories[Math.floor(Math.random() * categories.length)];
    var randomPriority = priorities[Math.floor(Math.random() * priorities.length)];
    var randomState = states[Math.floor(Math.random() * states.length)];

    grTicket.short_description = randomIssue + " (Simulated #" + (i + 1) + ")";
    grTicket.description = "Automated test record generated for performance analysis. Issue context: " + randomIssue;
    grTicket.u_category = randomCategory;
    grTicket.priority = randomPriority;
    grTicket.state = randomState;
    
    // Assign People
    if (students.length > 0) grTicket.u_caller = students[Math.floor(Math.random() * students.length)];
    if (techs.length > 0 && randomState != '1') grTicket.assigned_to = techs[Math.floor(Math.random() * techs.length)];
    if (groups.length > 0) grTicket.assignment_group = groups[Math.floor(Math.random() * groups.length)];

    // Dates (Spread them out over the last 30 days)
    var randomDaysAgo = Math.floor(Math.random() * 30);
    grTicket.sys_created_on = gs.daysAgo(randomDaysAgo);
    
    grTicket.insert();
}

gs.info("✅ SUCCESS: Background script generated " + totalTickets + " incident records!");
gs.info("\n--------------------------------------------------");
gs.info("📌 CHECK YOUR DASHBOARD: You should now see a vibrant ");
gs.info("registry of tickets across all categories and states.");
gs.info("--------------------------------------------------");

gs.info("🚀 BULK DATA GENERATION COMPLETED.");