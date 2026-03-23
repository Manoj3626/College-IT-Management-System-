/**
 * 🎨 ServiceNow "Scripts - Background" - Creating Portal Widget via JS
 * Table: Service Portal Widget [sp_widget]
 * This script creates a complete, professional Dashboard Widget 
 * programmatically within the private scope.
 */

var widgetName = "College IT Scoped Dashboard";
var widgetID = "x_coll_it_dashboard";

gs.info("🎨 INITIATING PORTAL WIDGET CREATION...");

var grWidget = new GlideRecord('sp_widget');
if (!grWidget.get('id', widgetID)) {
    grWidget.initialize();
    grWidget.name = widgetName;
    grWidget.id = widgetID;
    grWidget.sys_scope = getScopeID("x_coll_it");

    // --- 1. SERVER SCRIPT ---
    grWidget.script = [
        "(function() {",
        "    var userID = gs.getUserID();",
        "    var hasAdmin = gs.hasRole('x_coll_it.admin');",
        "    var hasTech = gs.hasRole('x_coll_it.technician');",
        "    var hasStudent = gs.hasRole('x_coll_it.student');",
        "    data.role = hasAdmin ? 'admin' : (hasTech ? 'tech' : (hasStudent ? 'student' : 'guest'));",
        "    data.tickets = [];",
        "    var gr = new GlideRecord('x_coll_it_ticket');",
        "    gr.addActiveQuery();",
        "    if (data.role == 'student') { gr.addQuery('u_caller', userID); }",
        "    else if (data.role == 'tech') { var myGroups = j2js(gs.getUser().getMyGroups()); gr.addQuery('assignment_group', 'IN', myGroups); }",
        "    gr.query();",
        "    while (gr.next()) {",
        "        data.tickets.push({",
        "            number: gr.number.getDisplayValue(),",
        "            short: gr.short_description.getDisplayValue(),",
        "            state: gr.state.getDisplayValue(),",
        "            sys_id: gr.getUniqueValue()",
        "        });",
        "    }",
        "})();"
    ].join('\n');

    // --- 2. CLIENT CONTROLLER ---
    grWidget.client_script = [
        "function($scope, spUtil) {",
        "    var c = this;",
        "    c.viewTicket = function(sys_id) {",
        "        window.location = '?id=ticket&table=x_coll_it_ticket&sys_id=' + sys_id;",
        "    };",
        "}"
    ].join('\n');

    // --- 3. HTML TEMPLATE ---
    grWidget.template = [
        "<div class='panel panel-primary'>",
        "    <div class='panel-heading'>Scoped IT Workplace ({{data.role}})</div>",
        "    <div class='panel-body'>",
        "        <div class='list-group'>",
        "            <a ng-repeat='t in data.tickets' class='list-group-item' ng-click='c.viewTicket(t.sys_id)'>",
        "                {{t.number}} - {{t.short}} <span class='label label-info pull-right'>{{t.state}}</span>",
        "            </a>",
        "        </div>",
        "    </div>",
        "</div>"
    ].join('\n');

    // --- 4. CSS ---
    grWidget.css = ".list-group-item { cursor: pointer; border-left: 5px solid #4f46e5; margin-bottom: 5px; }";

    grWidget.insert();
    gs.info("✅ SUCCESS: Background script created the Portal Widget record!");
} else {
    gs.info("⚠️ WIDGET ALREADY EXISTS: " + widgetID);
}

// Helper to find scope ID
function getScopeID(scopeName) {
    var gr = new GlideRecord('sys_app');
    if (gr.get('scope', scopeName)) return gr.getUniqueValue();
    return '';
}

gs.info("🚀 SCRIPTS-BACKGROUND PORTAL SETUP COMPLETED.");
