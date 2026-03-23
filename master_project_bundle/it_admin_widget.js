/* 👑 ADMIN WIDGET: Total Dashboard Monitor */
var widgetID = 'it_admin_widget';
var gr = new GlideRecord('sp_widget');
if (!gr.get('id', widgetID)) gr.initialize();
gr.id = widgetID;
gr.name = 'IT Admin Control Console';
gr.template = '<div class="row text-center"><div class="col-md-4"><div class="well"><h3>{{data.new}}</h3><p>New Tickets</p></div></div><div class="col-md-4"><div class="well"><h3>{{data.progress}}</h3><p>In Progress</p></div></div><div class="col-md-4"><div class="well"><h3>{{data.resolved}}</h3><p>Solved Total</p></div></div></div>';
gr.script = "(function() { var ga = new GlideAggregate('u_x_coll_it_ticket'); ga.addAggregate('COUNT', 'state'); ga.query(); data.new = 0; data.progress = 0; data.resolved = 0; while (ga.next()) { var st = ga.state; var count = parseInt(ga.getAggregate('COUNT', 'state')); if (st == '1') data.new = count; if (st == '2') data.progress = count; if (st == '6' || st == '7') data.resolved = count; } })();";
gr.insert();
gs.info('✅ SAVED ADMIN WIDGET');
