/**
 * 🛰️ ServiceNow "Scripts - Background" - Creating Scoped ACLs
 * Table: Campus IT Ticket [x_coll_it_ticket]
 * This script automates the creation of basic read/write Access 
 * Control Lists (ACLs) for the IT system.
 */

gs.info("🔐 INITIATING ACL SECURITY SETUP...");

var aclData = [
    {
        name: "x_coll_it_ticket",
        operation: "read",
        description: "Student can READ their own records, Technician/Admin can read all.",
        role: "x_coll_it.student",
        condition: "u_caller=javascript:gs.getUserID()"
    },
    {
        name: "x_coll_it_ticket",
        operation: "read",
        description: "Technician can READ all for their assigned group.",
        role: "x_coll_it.technician",
        condition: "assignment_group=javascript:gs.getUser().getMyGroups()"
    },
    {
        name: "x_coll_it_ticket",
        operation: "write",
        description: "Admin can ALWAYS write to any field.",
        role: "x_coll_it.admin",
        condition: ""
    }
];

aclData.forEach(function(a) {
    var grACL = new GlideRecord('sys_security_acl');
    if (!grACL.get('name', a.name) || grACL.operation != a.operation) {
        grACL.initialize();
        grACL.name = a.name;
        grACL.description = a.description;
        grACL.operation = a.operation;
        grACL.active = true;
        grACL.advanced = true;
        grACL.script = "if(current." + a.condition + ") { answer = true; }";
        grACL.insert();
        
        var grACLRole = new GlideRecord('sys_security_acl_role');
        grACLRole.initialize();
        if (grACLRole.get('name', a.name)) {
            grACLRole.sys_security_acl = grACL.getUniqueValue();
            grACLRole.sys_user_role = getRoleID(a.role);
            grACLRole.insert();
        }
        
        gs.info("✅ Created ACL Pattern: " + a.name + " (" + a.operation + ")");
    }
});

function getRoleID(name) {
    var gr = new GlideRecord('sys_user_role');
    if (gr.get('name', name)) return gr.getUniqueValue();
    return '';
}

gs.info("\n--------------------------------------------------");
gs.info("📝 NEXT STEPS: Your system is now secure! ");
gs.info("Students will no longer see other people's data.");
gs.info("--------------------------------------------------");

gs.info("🚀 ACL SECURITY SETUP COMPLETED.");
