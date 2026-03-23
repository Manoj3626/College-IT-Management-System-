/* 🛠️ TECH WIDGET: Handle Support Queue */
var widgetID = 'it_tech_widget';
var gr = new GlideRecord('sp_widget');
if (!gr.get('id', widgetID)) gr.initialize();
gr.id = widgetID;
gr.name = 'IT Technician Workspace';
gr.template = '<div class="panel panel-primary"><div class="panel-heading">TECH QUEUE ({{data.tickets.length}})</div><div class="panel-body"><div class="list-group"><div ng-repeat="t in data.tickets" class="list-group-item"><b>{{t.number}}</b> - {{t.short}} <span class="label label-info pull-right">{{t.state}}</span><div style="margin-top:10px;"><button class="btn btn-sm btn-success" ng-click="c.updateState(t.sys_id, \'7\')">✅ Resolve</button> <button class="btn btn-sm btn-danger" ng-click="c.updateState(t.sys_id, \'8\')">🔴 Close</button></div></div></div></div></div>';
gr.script = "(function() { data.tickets = []; var grT = new GlideRecord('u_x_coll_it_ticket'); grT.addActiveQuery(); grT.query(); while (grT.next()) { data.tickets.push({ number: grT.getDisplayValue('number'), short: grT.getDisplayValue('short_description'), state: grT.getDisplayValue('state'), sys_id: grT.getUniqueValue() }); } if (input && input.action == 'updateState') { var grUp = new GlideRecord('u_x_coll_it_ticket'); if (grUp.get(input.sys_id)) { grUp.state = input.newState; grUp.update(); } } })();";
gr.client_script = "function($scope) { var c = this; c.updateState = function(id, st) { c.server.get({ action: 'updateState', sys_id: id, newState: st }).then(function() { window.location.reload(); }); }; }";
gr.insert();
gs.info('✅ SAVED TECH WIDGET');
