/**
 * 🛰️ ServiceNow "Scripts - Background" - Creating SLA Definitions
 * Table: Campus IT Ticket [x_coll_it_ticket]
 * This script automates the creation of Service Level Agreements (SLAs)
 * for your College IT Project.
 */

gs.info("⏲️ INITIATING SLA DEFINITION SETUP...");

var slaData = [
    {
        name: "College IT: Response SLA (4 Hours)",
        target: "Response",
        duration: "0 04:00:00",
        schedule: "8-5 weekdays",
        condition: "x_coll_it_ticket.priority=1^x_coll_it_ticket.state=1",
        stop: "x_coll_it_ticket.state!=1"
    },
    {
        name: "College IT: Resolution SLA (24 Hours)",
        target: "Resolution",
        duration: "1 00:00:00",
        schedule: "24 x 7",
        condition: "x_coll_it_ticket.state=2",
        stop: "x_coll_it_ticket.state=6^ORx_coll_it_ticket.state=7"
    }
];

slaData.forEach(function(s) {
    var grSLA = new GlideRecord('contract_sla');
    if (!grSLA.get('name', s.name)) {
        grSLA.initialize();
        grSLA.name = s.name;
        grSLA.collection = 'x_coll_it_ticket';
        grSLA.target = s.target;
        grSLA.duration = new GlideDuration(s.duration);
        grSLA.start_condition = s.condition;
        grSLA.stop_condition = s.stop;
        grSLA.active = true;
        
        var grSched = new GlideRecord('cmn_schedule');
        if (grSched.get('name', s.schedule)) {
            grSLA.schedule = grSched.getUniqueValue();
        }
        
        grSLA.insert();
        gs.info("✅ Created SLA Definition: " + s.name);
    }
});

gs.info("\n--------------------------------------------------");
gs.info("📝 NEXT STEPS: Any new tickets created on the ");
gs.info("x_coll_it_ticket table will now have timers ");
gs.info("visible to Technicians to track their deadlines!");
gs.info("--------------------------------------------------");

gs.info("🚀 SLA SYSTEM SETUP COMPLETED.");
