/* 🎨 STUDENT WIDGET: Personalized View */
var widgetID = 'it_student_widget';
var gr = new GlideRecord('sp_widget');
if (!gr.get('id', widgetID)) gr.initialize();
gr.id = widgetID;
gr.name = 'IT Student Dashboard';
gr.template = '<div class="panel panel-info"><div class="panel-heading">MY TICKETS ({{data.tickets.length}})</div><div class="panel-body"><div class="list-group"><div ng-repeat="t in data.tickets" class="list-group-item"><h4 class="list-group-item-heading">{{t.number}} - {{t.short}}</h4><p class="list-group-item-text"><b>Student ID:</b> {{t.student_id}} | <b>Dept:</b> {{t.dept}}</p><p class="list-group-item-text"><b>Priority:</b> <span class="label label-warning">{{t.priority}}</span> | <b>Assigned To:</b> {{t.assigned}}</p><div class="progress" style="margin-top:10px;"><div class="progress-bar" role="progressbar" style="width: {{t.progress}}%">{{t.state}}</div></div></div></div></div></div>';
gr.script = "(function() { data.tickets = []; var grT = new GlideRecord('u_x_coll_it_ticket'); grT.addActiveQuery(); grT.query(); while(grT.next()) { var p = 0; if (grT.state == '2') p = 50; if (grT.state == '6') p = 100; data.tickets.push({ number: grT.getDisplayValue('number'), short: grT.getDisplayValue('short_description'), student_id: grT.getDisplayValue('u_student_number'), dept: grT.getDisplayValue('u_department'), priority: grT.getDisplayValue('priority'), assigned: grT.getDisplayValue('assigned_to') || 'Waiting...', state: grT.getDisplayValue('state'), progress: p }); } })();";
gr.insert();
gs.info('✅ SAVED STUDENT WIDGET');
