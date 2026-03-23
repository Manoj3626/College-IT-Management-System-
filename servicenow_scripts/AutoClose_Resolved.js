/**
 * 🛠️ ServiceNow "Scripts - Background" - Auto-Close Resolved Tickets
 * Run this periodically to close IT tickets that are resolved but not closed yet.
 */

var tableName = 'u_campus_it_ticket';
var daysToClose = 7;

gs.print("🔍 STARTING: Auto-Closing Resolved Tickets (" + daysToClose + " day threshold)...");

var grTicket = new GlideRecord(tableName);
grTicket.addQuery('state', '6'); // Resolved
grTicket.addQuery('sys_updated_on', '<', gs.daysAgo(daysToClose)); // Not touched in X days
grTicket.query();

var count = 0;
while (grTicket.next()) {
    grTicket.state = '7'; // Close
    grTicket.active = false; // Deactivate it
    grTicket.work_notes = "ServiceNow Auto-Close System: Automatically closing incident after " + daysToClose + " days of inactivity in Resolved state.";
    grTicket.update();
    
    count++;
    gs.print("✅ CLOSED: " + grTicket.number);
}

if (count == 0) {
    gs.print("ℹ️ No resolved tickets found meeting the closure criteria.");
} else {
    gs.print("\n✨ SUMMARY: Automatically closed " + count + " IT tickets.");
}

gs.print("\n🏁 AUTO-CLOSE JOB COMPLETED.");
