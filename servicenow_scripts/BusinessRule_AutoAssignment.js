/**
 * Business Rule: Auto-Assignment Logic
 * Table: Campus IT Ticket [u_campus_it_ticket]
 * When: Before Insert
 * Logic: Routes tickets to specialized groups based on the category of the issue.
 */

(function executeRule(current, previous /*null when async*/) {

    // 1. Map Categories to Group Names
    var category = current.u_category.toString();
    var groupName = '';

    switch (category) {
        case 'hardware':
            groupName = 'Hardware Support Tier 1';
            break;
        case 'software':
            groupName = 'Software & Account Support';
            break;
        case 'network':
            groupName = 'Network Admins';
            break;
        case 'account_access':
            groupName = 'Software & Account Support';
            break;
        default:
            groupName = 'Service Desk'; // Fallback
    }

    // 2. Find and Set the Assignment Group
    if (groupName) {
        var grGroup = new GlideRecord('sys_user_group');
        if (grGroup.get('name', groupName)) {
            current.assignment_group = grGroup.getUniqueValue();
            
            // 3. Optional: Add a work note for tracking
            current.work_notes = "Auto-Assignment Business Rule: Assigned to " + groupName + " based on category '" + category + "'.";
        }
    }

    // 4. Set Initial Priority based on Category (Business Rule simulation)
    if (category == 'network') {
        current.priority = 2; // High for network issues
    }

})(current, previous);
