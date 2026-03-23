/**
 * 🛠️ ServiceNow "Scripts - Background" - Admin Unified Visibility
 * This script provides a single report of all tickets with their 
 * Approval and Routing Status.
 */

gs.info("📊 ADMIN SYSTEM CONSOLE: Generating Unified Status Report...");

var gr = new GlideRecord('x_coll_it_ticket');
gr.orderByDesc('sys_created_on');
gr.query();

gs.info("\n--------------------------------------------------");
gs.info("TICKET # | CALLER | PRIORITY | STATE | ASSIGNMENT GROUP | TECHNICIAN");
gs.info("--------------------------------------------------");

while (gr.next()) {
    var number = gr.number.getDisplayValue();
    var caller = gr.u_caller.getDisplayValue();
    var priority = gr.priority.getDisplayValue();
    var state = gr.state.getDisplayValue();
    var group = gr.assignment_group.getDisplayValue() || "UNASSIGNED";
    var tech = gr.assigned_to.getDisplayValue() || "NONE";

    // Format the console output for easy reading by Deepa Admin
    gs.info(number + " | " + caller + " | " + priority + " | " + state + " | " + group + " | " + tech);
}

// --- 2. SUMMARY COUNTS ---
var ga = new GlideAggregate('x_coll_it_ticket');
ga.addAggregate('COUNT');
ga.groupBy('state');
ga.query();

gs.info("\n📊 QUICK SUMMARY BY STATE:");
while (ga.next()) {
    gs.info("📍 " + ga.state.getDisplayValue() + ": " + ga.getAggregate('COUNT'));
}

// --- 3. APPROVAL STATUS CHECK ---
var grApprovals = new GlideRecord('sysapproval_approver');
grApprovals.addQuery('source_table', 'x_coll_it_ticket');
grApprovals.addQuery('state', 'requested');
grApprovals.query();

if (grApprovals.hasNext()) {
    gs.info("\n🚨 PENDING APPROVALS: " + grApprovals.getRowCount() + " tickets are waiting for technician/manager approval.");
} else {
    gs.info("\n🟢 ALL APPROVALS ARE CURRENTLY UP TO DATE.");
}

gs.info("\n📊 REPORTING COMPLETED.");
