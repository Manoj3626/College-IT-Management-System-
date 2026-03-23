/* 🚀 UNIVERSAL DELETE FEATURE INSTALLER (STUDENT, TECH, ADMIN) 🚀 */
/* Run this entire script in Scripts - Background */

// =======================================================
// 1. UPDATE STUDENT PORTAL
// =======================================================
var ds1 = new GlideRecord('sp_widget');
if (ds1.get('id', 'it_student_widget')) {
    
    ds1.template = '<div class="portal-container" style="padding:20px;">' +
    '  <div style="background: #2c3e50; color: white; padding: 20px; border-radius: 15px; margin-bottom: 25px; text-align: center; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">' +
    '    <h2 style="margin:0; font-weight:800; letter-spacing: 2px;">🎓 STUDENT SERVICE PORTAL</h2>' +
    '  </div>' +
    '  <div class="panel panel-default" style="border-radius:15px; border:none; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">' +
    '    <div class="panel-heading" style="background: #3498db; color: white; border-radius: 15px 15px 0 0; padding:15px;"><h3 class="panel-title" style="font-weight:700;">🚀 Create New IT Request</h3></div>' +
    '    <div class="panel-body" style="padding:25px;">' +
    '      <div class="row">' +
    '        <div class="col-md-6 form-group"><label style="font-weight:700; color:#34495e;">Full Name</label><input class="form-control" ng-model="c.newTicket.name" placeholder="Enter your name"></div>' +
    '        <div class="col-md-6 form-group"><label style="font-weight:700; color:#34495e;">Student ID</label><input class="form-control" ng-model="c.newTicket.sid" placeholder="e.g., P123"></div>' +
    '      </div>' +
    '      <div class="form-group"><label style="font-weight:700; color:#34495e;">Pick Department</label>' +
    '        <select class="form-control" ng-model="c.newTicket.dept"><option value="COMPUTER SCIENCE (CSE)">COMPUTER SCIENCE (CSE)</option><option value="ELECTRICAL (EEE)">ELECTRICAL (EEE)</option><option value="ELECTRONICS (ECE)">ELECTRONICS (ECE)</option><option value="MECHANICAL (MECH)">MECHANICAL (MECH)</option><option value="INFORMATION TECH (IT)">INFORMATION TECH (IT)</option></select>' +
    '      </div>' +
    '      <div class="form-group"><label style="font-weight:700; color:#34495e;">Issue Description</label><textarea class="form-control" ng-model="c.newTicket.short" rows="3" placeholder="Describe your problem..."></textarea></div>' +
    '      <div class="form-group" style="padding:15px; background: #f1f2f6; border-radius:10px; border: 1px dashed #bdc3c7;">' +
    '        <label style="font-weight:700;"><i class="fa fa-camera-retro"></i> Attach Proof / Screenshots (Optional)</label><input type="file" id="ticketFile" class="form-control" style="background:white; margin-top:10px;">' +
    '      </div>' +
    '      <button class="btn btn-primary btn-block" style="padding:12px; font-weight:800; border-radius:10px;" ng-click="c.submitFullTicket()">🚀 SUBMIT REQUEST</button>' +
    '    </div>' +
    '  </div>' +
    '  <h3 style="color: #2c3e50; font-weight: 800; margin-top: 40px; border-bottom: 2px solid #3498db; padding-bottom: 5px;">📜 Ticket History (Recent)</h3>' +
    '  <div class="ticket-list" style="margin-top:20px;">' +
    '    <div ng-repeat="item in data.tickets" class="ticket-card" style="background:white; margin-bottom:15px; padding:25px; border-radius:15px; border:1px solid #eee; box-shadow: 0 4px 10px rgba(0,0,0,0.05); position:relative;">' +
    '      <span class="label label-info pull-right" style="padding:7px 15px; border-radius:20px; font-weight:700; font-size:11px;">{{item.state}}</span>' +
    '      <h4 style="margin-top:0; color:#34495e; font-weight:800; font-size:18px;">{{item.short}}</h4>' +
    '      <div style="font-size:14px; color:#7f8c8d; margin-top:10px; display:flex; flex-wrap:wrap; align-items:center; gap:15px;">' +
    '        <span><i class="fa fa-user" style="color:#3498db;"></i> <b>Name:</b> {{item.name}}</span>' +
    '        <span><i class="fa fa-id-card" style="color:#e67e22;"></i> <b>ID:</b> {{item.sid}}</span>' +
    '        <span><i class="fa fa-graduation-cap" style="color:#27ae60;"></i> <b>Dept:</b> {{item.dept}}</span>' +
    '        <span><i class="fa fa-wrench" style="color:#27ae60;"></i> <b style="color:#27ae60;">Tech Response:</b> ' +
    '           <span ng-if="item.files.length > 0">' +
    '              <span ng-repeat="f in item.files" style="display:inline-block; margin-left:10px; background:#e8f8f5; border:1px solid #2ecc71; border-radius:10px; padding:2px 8px;">' +
    '                 <a href="/sys_attachment.do?sys_id={{f.sys_id}}" target="_blank" style="font-weight:bold; color:#27ae60; text-decoration:none;">✅ {{f.name}}</a>' +
    '                 <span ng-click="c.deleteFile(f.sys_id)" style="cursor:pointer; color:#e74c3c; margin-left:5px; font-weight:900;" title="Delete File">✖</span>' +
    '              </span>' +
    '           </span>' +
    '           <span ng-if="item.files.length == 0" style="color:#bdc3c7; font-size:12px; margin-left:5px; font-style:italic;">No response file yet</span>' +
    '        </span>' +
    '      </div>' +
    '    </div>' +
    '  </div>' +
    '  <div ng-if="data.tickets.length == 0" class="text-center" style="padding:50px; color:#bdc3c7;"><i class="fa fa-folder-open-o fa-3x"></i><h4 style="margin-top:15px;">No record found yet. Your history will appear here.</h4></div>' +
    '</div>';

    ds1.client_script = "api.controller = function($scope, spUtil) { var c = this; c.newTicket = {name: '', sid: '', dept: 'COMPUTER SCIENCE (CSE)', short: ''}; c.submitFullTicket = function() { var fileInput = document.getElementById('ticketFile'); var file = fileInput ? fileInput.files[0] : null; if (!c.newTicket.name || !c.newTicket.short) { spUtil.addErrorMessage('Please fill Name and Issue.'); return; } c.server.get({ action: 'addTicket', name: c.newTicket.name, sid: c.newTicket.sid, dept: c.newTicket.dept, short: c.newTicket.short }).then(function(r) { var newSysID = r.data.newTicketID; if (file && newSysID) { var xhr = new XMLHttpRequest(); xhr.open('POST', '/api/now/attachment/upload', true); xhr.setRequestHeader('Accept', 'application/json'); xhr.setRequestHeader('X-UserToken', window.g_ck); xhr.onload = function() { spUtil.addInfoMessage('Ticket & Proof Submitted!'); finishReset(); }; var fd = new FormData(); fd.append('table_name', 'u_x_coll_it_ticket'); fd.append('table_sys_id', newSysID); fd.append('file', file); xhr.send(fd); } else { spUtil.addInfoMessage('Ticket Submitted Successfully!'); finishReset(); } }); function finishReset() { c.data.tickets = []; c.newTicket.short = ''; c.newTicket.name = ''; c.newTicket.sid = ''; if (fileInput) fileInput.value = ''; c.server.refresh(); } }; c.deleteFile = function(sys_id) { if (confirm('Are you sure you want to permanently delete this file? 🗑️')) { c.server.get({ action: 'deleteFile', fileID: sys_id }).then(function() { spUtil.addInfoMessage('File Deleted! 🗑️'); c.server.refresh(); }); } }; };";

    ds1.script = "(function() { var tbl = 'u_x_coll_it_ticket'; if (input && input.action == 'deleteFile') { var dAtt = new GlideRecord('sys_attachment'); if (dAtt.get(input.fileID)) { dAtt.deleteRecord(); } } if (input && input.action == 'addTicket') { var grNew = new GlideRecord(tbl); grNew.initialize(); grNew.u_student_number = (input.name || 'Student') + ' (' + (input.sid || 'N/A') + ')'; grNew.u_department = input.dept; grNew.short_description = input.short || 'General Issue'; var newID = grNew.insert(); data.newTicketID = newID; } data.tickets = []; var grLog = new GlideRecord(tbl); grLog.orderByDesc('sys_created_on'); grLog.query(); while(grLog.next()) { var fileList = []; var att = new GlideRecord('sys_attachment'); att.addQuery('table_name', tbl); att.addQuery('table_sys_id', grLog.getUniqueValue()); att.query(); while(att.next()) { var fName = att.getValue('file_name'); if (fName.indexOf('FIX_') === 0) { fileList.push({ sys_id: att.getUniqueValue(), name: fName.replace('FIX_', '') }); } } var raw = grLog.getDisplayValue('u_student_number') || 'Student (N/A)'; var sn = raw.includes('(') ? raw.split(' (')[0] : raw; var sid = raw.includes('(') ? raw.split(' (')[1].replace(')') : 'N/A'; data.tickets.push({ name: sn, sid: sid, dept: grLog.getDisplayValue('u_department') || 'General', short: grLog.getDisplayValue('short_description') || 'No Issue', state: grLog.getDisplayValue('state') || 'New', files: fileList }); } })();";
    
    ds1.update();
}

// =======================================================
// 2. UPDATE TECH PORTAL
// =======================================================
var ds2 = new GlideRecord('sp_widget');
if (ds2.get('id', 'it_tech_widget')) {
    
    ds2.template = '<div class="tech-workspace" style="padding:20px;">' +
    '  <div style="background:#008aa8; color:white; padding:15px; border-radius:10px; margin-bottom:25px; text-align:center;">' +
    '    <h3 style="margin:0; font-weight:700; letter-spacing:2px;">🛠️ IT TECHNICIAN WORKSPACE</h3>' +
    '  </div>' +
    '  <div class="panel panel-default" style="border-radius:10px; box-shadow:0 4px 10px rgba(0,0,0,0.1);">' +
    '    <div class="panel-heading" style="background:#008aa8; color:white; font-weight:700;">🛠️ TECH WORK QUEUE</div>' +
    '    <table class="table table-hover">' +
    '      <thead style="background:#f8f9fa;"><tr><th>Student Name</th><th>Student ID</th><th>Department</th><th>What Issue?</th><th>🖼️ View Student File</th><th style="width:130px;">Status</th><th style="width:200px;">📤 Attach Fix</th><th class="text-center">Action</th></tr></thead>' +
    '      <tbody>' +
    '        <tr ng-repeat="t in data.tickets">' +
    '          <td><strong>{{t.name}}</strong></td>' +
    '          <td>{{t.sid}}</td>' +
    '          <td><span class="label label-info" style="padding:5px 10px; font-weight:700;"><i class="fa fa-graduation-cap"></i> {{t.dept}}</span></td>' +
    '          <td>{{t.short}}</td>' +
    '          <td>' +
    '            <div ng-if="t.files.length > 0">' +
    '               <div ng-repeat="file in t.files" style="margin-bottom:5px; background:#fdf2e9; border:1px solid #e67e22; padding:2px 5px; border-radius:5px; display:inline-block;">' +
    '                  <a href="/sys_attachment.do?sys_id={{file.sys_id}}" target="_blank" style="font-weight:bold; color:#d35400; text-decoration:none;"><i class="fa fa-picture-o"></i> {{file.name}}</a>' +
    '                  <span ng-click="c.deleteFile(file.sys_id)" style="cursor:pointer; color:#c0392b; margin-left:5px; font-weight:900;" title="Delete File">✖</span>' +
    '               </div>' +
    '            </div>' +
    '            <span ng-if="t.files.length == 0" style="color:#bdc3c7; font-size:12px; font-style:italic;">No files attached</span>' +
    '          </td>' +
    '          <td>' +
    '            <select class="form-control input-sm" ng-model="t.stateVal" ng-change="c.updateStatus(t.id, t.stateVal)">' +
    '              <option value="1">Waiting for Team</option><option value="2">In Progress</option><option value="3">Resolved</option><option value="4">Closed</option>' +
    '            </select>' +
    '          </td>' +
    '          <td>' +
    '             <div ng-if="t.techFiles.length > 0" style="margin-bottom:8px; border-bottom:1px solid #eee; padding-bottom:5px;">' +
    '                 <div ng-repeat="tf in t.techFiles" style="margin-bottom:3px; background:#eafaf1; border:1px solid #2ecc71; padding:2px 5px; border-radius:5px; display:inline-block;">' +
    '                    <a href="/sys_attachment.do?sys_id={{tf.sys_id}}" target="_blank" style="font-weight:bold; color:#27ae60; text-decoration:none;"><i class="fa fa-check"></i> {{tf.name}}</a>' +
    '                    <span ng-click="c.deleteFile(tf.sys_id)" style="cursor:pointer; color:#c0392b; margin-left:5px; font-weight:900;" title="Delete File">✖</span>' +
    '                 </div>' +
    '             </div>' +
    '             <input type="file" id="file_{{t.id}}" style="font-size:10px; margin-bottom:5px; max-width:160px;">' +
    '             <button class="btn btn-primary btn-xs" ng-click="c.attachFix(t.id)"><i class="fa fa-upload"></i> Upload</button>' +
    '          </td>' +
    '          <td class="text-center">' +
    '            <button class="btn btn-danger btn-sm" style="font-weight:700;" ng-click="c.updateStatus(t.id, \'3\')">FAST RESOLVE</button>' +
    '          </td>' +
    '        </tr>' +
    '      </tbody>' +
    '    </table>' +
    '  </div>' +
    '</div>';

    ds2.client_script = "api.controller = function($scope, spUtil) { var c = this; c.updateStatus = function(sys_id, stateVal) { c.server.get({ action: 'updateStatus', sys_id: sys_id, state: stateVal }).then(function() { spUtil.addInfoMessage('Status Updated!'); c.server.refresh(); }); }; c.deleteFile = function(sys_id) { if (confirm('Delete this file? 🗑️')) { c.server.get({ action: 'deleteFile', fileID: sys_id }).then(function() { spUtil.addInfoMessage('File Deleted! 🗑️'); c.server.refresh(); }); } }; c.attachFix = function(sys_id) { var fileInput = document.getElementById('file_' + sys_id); var file = fileInput.files[0]; if (!file) { spUtil.addErrorMessage('Please choose a file first!'); return; } var xhr = new XMLHttpRequest(); xhr.open('POST', '/api/now/attachment/upload', true); xhr.setRequestHeader('Accept', 'application/json'); xhr.setRequestHeader('X-UserToken', window.g_ck); xhr.onload = function() { if (xhr.status === 200 || xhr.status === 201) { spUtil.addInfoMessage('Tech Fix Attached!'); fileInput.value = ''; c.server.refresh(); } else { spUtil.addErrorMessage('Upload Failed.'); } }; var formData = new FormData(); formData.append('table_name', 'u_x_coll_it_ticket'); formData.append('table_sys_id', sys_id); formData.append('file', file, 'FIX_' + file.name); xhr.send(formData); }; };";

    ds2.script = "(function() { var tbl = 'u_x_coll_it_ticket'; if (input && input.action == 'deleteFile') { var dAtt = new GlideRecord('sys_attachment'); if (dAtt.get(input.fileID)) { dAtt.deleteRecord(); } } if (input && input.action == 'updateStatus') { var up = new GlideRecord(tbl); if (up.get(input.sys_id)) { up.state = input.state; up.update(); } } data.tickets = []; var gr = new GlideRecord(tbl); gr.orderByDesc('sys_created_on'); gr.query(); while (gr.next()) { var studentFiles = []; var technicianFiles = []; var att = new GlideRecord('sys_attachment'); att.addQuery('table_name', tbl); att.addQuery('table_sys_id', gr.getUniqueValue()); att.query(); while (att.next()) { var fName = att.getValue('file_name'); if (fName.indexOf('FIX_') === 0) { technicianFiles.push({ name: fName.replace('FIX_', ''), sys_id: att.getUniqueValue() }); } else { studentFiles.push({ name: fName, sys_id: att.getUniqueValue() }); } } var raw = gr.getDisplayValue('u_student_number') || 'Student (N/A)'; var sn = raw.includes('(') ? raw.split(' (')[0] : raw; var sid = raw.includes('(') ? raw.split(' (')[1].replace(')') : 'N/A'; data.tickets.push({ id: gr.getUniqueValue(), name: sn, sid: sid, dept: gr.getDisplayValue('u_department') || 'General', short: gr.getDisplayValue('short_description'), stateVal: gr.getValue('state') || '1', files: studentFiles, techFiles: technicianFiles }); } })();";

    ds2.update();
}

// =======================================================
// 3. UPDATE ADMIN PORTAL
// =======================================================
var ds3 = new GlideRecord('sp_widget');
if (ds3.get('id', 'it_admin_widget')) {
    
    ds3.template = '<div class="admin-workspace" style="padding:20px;">' +
    '  <div style="background:#2c3e50; color:white; padding:15px; border-radius:10px; margin-bottom:25px; text-align:center; box-shadow:0 4px 10px rgba(0,0,0,0.1);">' +
    '    <h3 style="margin:0; font-weight:800; letter-spacing:2px;">🛡️ ADMIN COMMAND CENTER</h3>' +
    '  </div>' +
    '  <div class="row" style="margin-bottom:25px;">' +
    '    <div class="col-md-3"><div style="background:#34495e; color:white; padding:20px; border-radius:10px; text-align:center; border-bottom:4px solid #2c3e50;"><h4 style="margin:0; text-transform:uppercase; font-size:12px; font-weight:700;">Total Tickets</h4><h2 style="margin:10px 0 0; font-weight:800;">{{c.data.total}}</h2></div></div>' +
    '    <div class="col-md-3"><div style="background:#e67e22; color:white; padding:20px; border-radius:10px; text-align:center; border-bottom:4px solid #d35400;"><h4 style="margin:0; text-transform:uppercase; font-size:12px; font-weight:700;">In Progress</h4><h2 style="margin:10px 0 0; font-weight:800;">{{c.data.inProg}}</h2></div></div>' +
    '    <div class="col-md-3"><div style="background:#27ae60; color:white; padding:20px; border-radius:10px; text-align:center; border-bottom:4px solid #2ecc71;"><h4 style="margin:0; text-transform:uppercase; font-size:12px; font-weight:700;">Resolved Fixes</h4><h2 style="margin:10px 0 0; font-weight:800;">{{c.data.resolved}}</h2></div></div>' +
    '    <div class="col-md-3"><div style="background:#7f8c8d; color:white; padding:20px; border-radius:10px; text-align:center; border-bottom:4px solid #95a5a6;"><h4 style="margin:0; text-transform:uppercase; font-size:12px; font-weight:700;">Closed Files</h4><h2 style="margin:10px 0 0; font-weight:800;">{{c.data.closed}}</h2></div></div>' +
    '  </div>' +
    '  <div class="panel panel-default" style="border-radius:10px; box-shadow:0 4px 10px rgba(0,0,0,0.1);">' +
    '    <div class="panel-heading" style="background:#2c3e50; color:white; font-weight:800;"><i class="fa fa-list"></i> MASTER INCIDENT LOG</div>' +
    '    <table class="table table-striped table-hover">' +
    '      <thead style="background:#f1f2f6;"><tr><th>Date Logged</th><th>Student Details</th><th>Dept</th><th>Issue Overview</th><th>🖼️ View Uploaded Files</th><th>Final Status</th></tr></thead>' +
    '      <tbody>' +
    '        <tr ng-repeat="tick in data.tickets">' +
    '          <td style="font-size:12px; color:#7f8c8d;"><strong>{{tick.time}}</strong></td>' +
    '          <td><i class="fa fa-user" style="color:#2980b9;"></i> <strong>{{tick.name}}</strong><br><small><i class="fa fa-id-card"></i> {{tick.sid}}</small></td>' +
    '          <td><span class="label label-primary" style="padding:4px 8px; font-weight:bold;">{{tick.dept}}</span></td>' +
    '          <td><strong>{{tick.short}}</strong></td>' +
    '          <td>' +
    '            <div ng-if="tick.files.length > 0">' +
    '               <div ng-repeat="file in tick.files" style="margin-bottom:5px; padding:2px 5px; border-radius:5px; border:1px solid #ccc; background:#fafafa; display:inline-block;">' +
    '                  <span ng-if="!file.isFix"><a href="/sys_attachment.do?sys_id={{file.sys_id}}" target="_blank" style="font-weight:bold; color:#d35400; text-decoration:none;"><i class="fa fa-user"></i> Student: {{file.name}}</a></span>' +
    '                  <span ng-if="file.isFix"><a href="/sys_attachment.do?sys_id={{file.sys_id}}" target="_blank" style="font-weight:bold; color:#27ae60; text-decoration:none;"><i class="fa fa-wrench"></i> Tech Fix: {{file.name}}</a></span>' +
    '                  <!-- ⚡ ADMIN LEVEL DELETE -->' +
    '                  <span ng-click="c.deleteFile(file.sys_id)" style="cursor:pointer; color:#c0392b; margin-left:5px; font-weight:900;" title="Delete File">✖</span>' +
    '               </div>' +
    '            </div>' +
    '            <span ng-if="tick.files.length == 0" style="color:#bdc3c7; font-size:12px; font-style:italic;">No Evidence</span>' +
    '          </td>' +
    '          <td><span class="label label-{{tick.stateColor}}" style="font-size:11px; padding:5px 10px;">{{tick.state}}</span></td>' +
    '        </tr>' +
    '      </tbody>' +
    '    </table>' +
    '  </div>' +
    '</div>';

    ds3.client_script = "api.controller = function($scope, spUtil) { var c = this; c.deleteFile = function(sys_id) { if (confirm('ADMIN ACTION: Permanently delete this file? 🗑️')) { c.server.get({ action: 'deleteFile', fileID: sys_id }).then(function() { spUtil.addInfoMessage('File Permanently Erased! 🗑️'); c.server.refresh(); }); } }; };";

    ds3.script = "(function() { var tbl = 'u_x_coll_it_ticket'; if (input && input.action == 'deleteFile') { var dAtt = new GlideRecord('sys_attachment'); if (dAtt.get(input.fileID)) { dAtt.deleteRecord(); } } var metrics = new GlideAggregate(tbl); metrics.addAggregate('COUNT', 'state'); metrics.query(); data.total = 0; data.inProg = 0; data.resolved = 0; data.closed = 0; while (metrics.next()) { var state = metrics.getValue('state'); var cx = parseInt(metrics.getAggregate('COUNT', 'state')); data.total += cx; if (state == '2') data.inProg += cx; if (state == '3') data.resolved += cx; if (state == '4') data.closed += cx; } data.tickets = []; var gr = new GlideRecord(tbl); gr.orderByDesc('sys_created_on'); gr.query(); while (gr.next()) { var files = []; var att = new GlideRecord('sys_attachment'); att.addQuery('table_name', tbl); att.addQuery('table_sys_id', gr.getUniqueValue()); att.query(); while(att.next()) { var fName = att.getValue('file_name'); if (fName.indexOf('FIX_') === 0) { files.push({ name: fName.replace('FIX_', ''), sys_id: att.getUniqueValue(), isFix: true }); } else { files.push({ name: fName, sys_id: att.getUniqueValue(), isFix: false }); } } var st = gr.getValue('state'); var sc = 'default'; if (st == '1') sc = 'warning'; if (st == '2') sc = 'info'; if (st == '3') sc = 'success'; if (st == '4') sc = 'default'; var raw = gr.getDisplayValue('u_student_number') || 'Unknown'; var sn = raw.includes('(') ? raw.split(' (')[0] : raw; var sid = raw.includes('(') ? raw.split(' (')[1].replace(')', '') : 'N/A'; data.tickets.push({ time: gr.getDisplayValue('sys_created_on').split(' ')[0], name: sn, sid: sid, dept: gr.getDisplayValue('u_department') || 'Default', short: gr.getDisplayValue('short_description'), state: gr.getDisplayValue('state') || 'Pending', stateColor: sc, files: files }); } })();";

    ds3.update();
}

gs.info("✅ UNIVERSAL DELETE FEATURE INSTALLED SUCESSFULLY ACROSS ALL 3 PORTALS!");
