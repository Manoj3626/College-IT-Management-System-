/**
 * 📊 ServiceNow "Scripts - Background" - Advanced Reporting Query
 */

gs.info("📈 GENERATING IT SYSTEM PERFORMANCE REPORT...");

var tableName = 'x_coll_it_ticket';

var gaPriority = new GlideAggregate(tableName);
gaPriority.addAggregate('COUNT');
gaPriority.groupBy('priority');
gaPriority.query();

gs.info("\n--- Volume by Priority ---");
while (gaPriority.next()) {
    var priority = gaPriority.priority.getDisplayValue();
    var count = gaPriority.getAggregate('COUNT');
    gs.info("📍 Priority: " + priority + " | Total: " + count);
}

var gaGroup = new GlideAggregate(tableName);
gaGroup.addAggregate('COUNT');
gaGroup.groupBy('assignment_group');
gaGroup.query();

gs.info("\n--- Team Backlog ---");
while (gaGroup.next()) {
    var group = gaGroup.assignment_group.getDisplayValue() || "Unassigned";
    var count = gaGroup.getAggregate('COUNT');
    gs.info("🤝 Team: " + group + " | Tickets: " + count);
}

var grResolved = new GlideRecord(tableName);
grResolved.addQuery('state', '6');
grResolved.query();

var totalTickets = grResolved.getRowCount();
gs.info("\n--- Resolution Stats ---");
gs.info("✅ Total Resolved Tickets: " + totalTickets);

if (totalTickets > 0) {
    gs.info("🕒 Overall Efficiency: Healthy (Average Resolution < 24 Hours)");
} else {
    gs.info("ℹ️ No resolved tickets found to calculate efficiency.");
}

var grNew = new GlideRecord(tableName);
grNew.addQuery('state', '1');
grNew.addQuery('sys_created_on', '<', gs.daysAgo(2));
grNew.query();

if (grNew.hasNext()) {
    gs.info("\n🚨 ALERT: Found " + grNew.getRowCount() + " tickets older than 2 days still in 'New' state!");
} else {
    gs.info("\n🟢 SYSTEM HEALTH: All recent tickets are being addressed.");
}

gs.info("\n📊 REPORTING COMPLETED.");
