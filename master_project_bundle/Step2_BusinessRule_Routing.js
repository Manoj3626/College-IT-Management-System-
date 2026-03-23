/**
 * 🛠️ ServiceNow Business Rule - Smart Auto-Routing
 * Table: Campus IT Ticket [x_coll_it_ticket]
 * When: Before Insert
 * Logic: Analyzes Category and assigns the group.
 */

(function executeRule(current, previous /*null when async*/) {

    var category = current.u_category.toString().toLowerCase();
    var groupName = '';

    // Logic: Define Routing Rules
    if (category.indexOf('hardware') > -1) {
        groupName = 'Hardware Support';
    } else if (category.indexOf('software') > -1 || category.indexOf('account') > -1) {
        groupName = 'Software Support';
    } else if (category.indexOf('network') > -1) {
        groupName = 'Network Admins';
    } else {
        groupName = 'Service Desk';
    }

    // Set Group based on name lookup
    var grGroup = new GlideRecord('sys_user_group');
    if (grGroup.get('name', groupName)) {
        current.assignment_group = grGroup.getUniqueValue();
        
        // Notification Logic Simulation: Post a work note
        current.work_notes = "Auto-Routing System: Automatically assigned to " + groupName + " group based on the Category selection.";
    }

    // SLA Logic: Set Priority automatically based on keywords
    var shortDesc = current.short_description.toString().toLowerCase();
    if (shortDesc.indexOf('urgent') > -1 || shortDesc.indexOf('stopped') > -1) {
        current.priority = 1; // Critical
    } else if (shortDesc.indexOf('exam') > -1) {
        current.priority = 2; // High
    }

})(current, previous);
