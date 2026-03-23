/**
 * 📧 ServiceNow Scheduled Job Script - Automatic IT Report
 * Run this in "Scripts - Background" to simulate a weekly summary report.
 * In a real instance, you'd place this in "System Definition > Scheduled Jobs".
 */

gs.print("📩 PREPARING WEEKLY IT SUMMARY REPORT...");

var body = "Weekly College IT Report\n";
body += "--------------------------\n";

// Get Total Open Tickets
var grOpen = new GlideRecord('u_campus_it_ticket');
grOpen.addActiveQuery();
grOpen.query();
body += "Total Active Tickets: " + grOpen.getRowCount() + "\n";

// Group by State
var gaState = new GlideAggregate('u_campus_it_ticket');
gaState.addAggregate('COUNT');
gaState.groupBy('state');
gaState.query();

while (gaState.next()) {
    body += "- " + gaState.state.getDisplayValue() + ": " + gaState.getAggregate('COUNT') + "\n";
}

// SIMULATE SENDING EMAIL
// In a real instance, use:
// gs.eventQueue('u_it_system.weekly_report', null, 'it_admin@college.edu', body);

gs.print("\n--- REPORT BODY PREVIEW ---");
gs.print(body);
gs.print("---------------------------");

gs.print("✅ SUCCESS: Simulation of Scheduled Job Notification completed.");
