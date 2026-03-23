/**
 * 🛠️ ServiceNow "Scripts - Background" - Foundation Setup
 * This script automatically creates the Roles, Groups, and Sample Users 
 * for your College IT Project.
 */

gs.info("🏗️ BUILDING SYSTEM FOUNDATION...");

// --- 1. CREATE ROLES ---
var roles = ['x_coll_it.student', 'x_coll_it.technician', 'x_coll_it.admin'];
roles.forEach(function(roleName) {
    var grRole = new GlideRecord('sys_user_role');
    if (!grRole.get('name', roleName)) {
        grRole.initialize();
        grRole.name = roleName;
        grRole.description = "Scoped Role for College IT System " + roleName.split('.')[1];
        grRole.insert();
        gs.info("✅ Created Role: " + roleName);
    }
});

// --- 2. CREATE GROUPS ---
var groups = [
    { name: 'Hardware Support', parent: '' },
    { name: 'Software Support', parent: '' },
    { name: 'IT Admin Group', parent: '' }
];

groups.forEach(function(groupObj) {
    var grGroup = new GlideRecord('sys_user_group');
    if (!grGroup.get('name', groupObj.name)) {
        grGroup.initialize();
        grGroup.name = groupObj.name;
        grGroup.description = "Team for " + groupObj.name;
        var groupID = grGroup.insert();
        gs.info("✅ Created Group: " + groupObj.name);

        // Assign Technician Role to the group
        var grGroupRole = new GlideRecord('sys_group_has_role');
        grGroupRole.initialize();
        grGroupRole.group = groupID;
        grGroupRole.role = getRoleID('x_coll_it.technician');
        grGroupRole.insert();
    }
});

// --- 3. CREATE SAMPLE USERS ---
var samples = [
    { name: 'Manoj Student', user_name: 'manoj.student', role: 'x_coll_it.student' },
    { name: 'Rahul Tech', user_name: 'rahul.tech', role: 'x_coll_it.technician', group: 'Hardware Support' },
    { name: 'Deepa Admin', user_name: 'deepa.admin', role: 'x_coll_it.admin', group: 'IT Admin Group' }
];

samples.forEach(function(u) {
    var grUser = new GlideRecord('sys_user');
    if (!grUser.get('user_name', u.user_name)) {
        grUser.initialize();
        grUser.name = u.name;
        grUser.user_name = u.user_name;
        grUser.email = u.user_name + "@college.edu";
        var userID = grUser.insert();
        gs.info("👤 Created User: " + u.name);

        // Assign Role
        var grUserRole = new GlideRecord('sys_user_has_role');
        grUserRole.initialize();
        grUserRole.user = userID;
        grUserRole.role = getRoleID(u.role);
        grUserRole.insert();

        // Add to Group if specified
        if (u.group) {
            var grMember = new GlideRecord('sys_user_grmember');
            grMember.initialize();
            grMember.user = userID;
            grMember.group = getGroupID(u.group);
            grMember.insert();
        }
    }
});

// HELPER FUNCTIONS
function getRoleID(name) {
    var gr = new GlideRecord('sys_user_role');
    if (gr.get('name', name)) return gr.getUniqueValue();
    return '';
}

function getGroupID(name) {
    var gr = new GlideRecord('sys_user_group');
    if (gr.get('name', name)) return gr.getUniqueValue();
    return '';
}

gs.info("🚀 FOUNDATION SETUP COMPLETED.");
