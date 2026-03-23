const app = {
    // Current state
    user: null,
    incidents: [
        { id: 'X_IT_001121', type: 'Software', category: 'Canvas LMS', description: 'Cannot log in to Canvas from mobile app', status: 'In Progress', priority: 'High', student: 'Manoj A', technician: 'Rahul R', created: '2024-03-15' },
        { id: 'INC001122', type: 'Hardware', category: 'Lab Monitor', description: 'Monitor flickering in Lab 304, Desk 12', status: 'New', priority: 'Medium', student: 'Priya S', technician: 'None', created: '2024-03-16' },
        { id: 'INC001123', type: 'Network', category: 'WiFi Access', description: 'Weak signal in Block C cafeteria', status: 'Assigned', priority: 'Low', student: 'Manoj A', technician: 'Rahul R', created: '2024-03-16' },
        { id: 'INC001124', type: 'Software', category: 'MS Office', description: 'Excel license expired on shared workstation', status: 'Resolved', priority: 'Medium', student: 'Ankit M', technician: 'Sunita K', created: '2024-03-14', resolution: 'License key updated and verified.' },
        { id: 'INC001125', type: 'Hardware', category: 'Printer', description: 'Paper jam in library printer P3', status: 'Resolved', priority: 'Low', student: 'Suresh B', technician: 'Rahul R', created: '2024-03-13', resolution: 'Cleared jam and replaced toner.' },
        { id: 'INC001126', type: 'Hardware', category: 'Laptop Repair', description: 'Laptop battery not charging', status: 'In Progress', priority: 'Medium', student: 'Manoj A', technician: 'Sarah W', created: '2024-03-17' },
        { id: 'INC001127', type: 'Network', category: 'VPN Access', description: 'VPN keeps disconnecting on campus ethernet', status: 'New', priority: 'High', student: 'Kevin L', technician: 'None', created: '2024-03-18' },
        { id: 'INC001128', type: 'Software', category: 'Adobe CC', description: 'Photoshop crashes on startup', status: 'Assigned', priority: 'Medium', student: 'Manoj A', technician: 'Sunita K', created: '2024-03-18' },
    ],

    init: () => {
        app.updateTime();
        setInterval(app.updateTime, 1000);
    },

    updateTime: () => {
        const timeWidget = document.getElementById('time-widget');
        if (timeWidget) {
            const now = new Date();
            timeWidget.innerHTML = `<i class="fa-regular fa-clock"></i> ${now.toLocaleTimeString()} | ${now.toLocaleDateString()}`;
        }
    },

    login: (role) => {
        const roles = {
            student: { name: 'Manoj A', role: 'Student', avatar: 'M' },
            tech: { name: 'Rahul R', role: 'Technician', avatar: 'R' },
            admin: { name: 'IT Admin', role: 'Administrator', avatar: 'A' }
        };

        app.user = roles[role];
        document.getElementById('user-name').textContent = app.user.name;
        document.getElementById('user-role').textContent = app.user.role;
        document.getElementById('user-avatar').textContent = app.user.avatar;

        document.getElementById('login-view').classList.remove('active');
        document.getElementById('app-container').classList.add('active');

        app.renderNav();
        app.navigateTo('dashboard');
        app.showToast(`Logged in successfully as ${app.user.role}`, 'success');
    },

    logout: () => {
        app.user = null;
        document.getElementById('app-container').classList.remove('active');
        document.getElementById('login-view').classList.add('active');
        app.showToast('Logged out of session', 'info');
    },

    renderNav: () => {
        const navLinks = document.getElementById('nav-links');
        const role = app.user.role.toLowerCase();
        
        let links = [
            { id: 'dashboard', icon: 'fa-gauge', label: 'Dashboard' },
            { id: 'incidents', icon: 'fa-ticket', label: 'Incidents' }
        ];

        if (role === 'student') {
            links.push({ id: 'create', icon: 'fa-plus', label: 'New Request' });
        } else if (role === 'technician' || role === 'administrator') {
            links.push({ id: 'reports', icon: 'fa-chart-pie', label: 'Reports' });
        }

        navLinks.innerHTML = links.map(link => `
            <li class="nav-item">
                <a class="nav-link" onclick="app.navigateTo('${link.id}')" id="nav-${link.id}">
                    <i class="fa-solid ${link.icon}"></i>
                    <span>${link.label}</span>
                </a>
            </li>
        `).join('');
    },

    navigateTo: (pageId) => {
        const contentArea = document.getElementById('content-area');
        const pageTitle = document.getElementById('page-title');
        
        // Update nav UI
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        const navLink = document.getElementById(`nav-${pageId}`);
        if (navLink) navLink.classList.add('active');

        // Logic to switch pages
        switch(pageId) {
            case 'dashboard':
                pageTitle.textContent = 'System Overview';
                app.renderDashboard();
                break;
            case 'incidents':
                pageTitle.textContent = 'Incident Management';
                app.renderIncidentList();
                break;
            case 'create':
                pageTitle.textContent = 'Create New Request';
                app.renderCreateIncident();
                break;
            case 'reports':
                pageTitle.textContent = 'System Analytics';
                app.renderReports();
                break;
        }
    },

    renderDashboard: () => {
        const contentArea = document.getElementById('content-area');
        const role = app.user.role.toLowerCase();
        
        // Stats calculation
        const stats = {
            total: app.incidents.length,
            open: app.incidents.filter(i => i.status !== 'Resolved').length,
            assigned: app.incidents.filter(i => i.status === 'Assigned' || i.status === 'In Progress').length,
            resolved: app.incidents.filter(i => i.status === 'Resolved').length
        };

        let dashboardHtml = `
            <div class="stats-grid">
                <div class="stat-card glass-panel">
                    <div class="stat-icon" style="background: rgba(79, 70, 229, 0.1); color: #4f46e5;"><i class="fa-solid fa-list-check"></i></div>
                    <div class="stat-info"><h3>${stats.total}</h3><p>Total Incidents</p></div>
                </div>
                <div class="stat-card glass-panel">
                    <div class="stat-icon" style="background: rgba(245, 158, 11, 0.1); color: #f59e0b;"><i class="fa-solid fa-clock-rotate-left"></i></div>
                    <div class="stat-info"><h3>${stats.open}</h3><p>Active Issues</p></div>
                </div>
                <div class="stat-card glass-panel">
                    <div class="stat-icon" style="background: rgba(139, 92, 246, 0.1); color: #8b5cf6;"><i class="fa-solid fa-user-gear"></i></div>
                    <div class="stat-info"><h3>${stats.assigned}</h3><p>Assigned</p></div>
                </div>
                <div class="stat-card glass-panel">
                    <div class="stat-icon" style="background: rgba(16, 185, 129, 0.1); color: #10b981;"><i class="fa-solid fa-circle-check"></i></div>
                    <div class="stat-info"><h3>${stats.resolved}</h3><p>Resolved</p></div>
                </div>
            </div>
            <div class="glass-panel" style="padding: 24px;">
                <h3 style="margin-bottom: 20px;">Recent Activity</h3>
                <p style="color: var(--text-secondary);">System Check: All "Flow Designer" email triggers are healthly.</p>
                <p style="color: var(--text-secondary); margin-top: 10px;">Simulation: Business Rule "Auto-Assign Network" is active.</p>
            </div>
        `;
        
        contentArea.innerHTML = dashboardHtml;
    },

    renderIncidentList: () => {
        const contentArea = document.getElementById('content-area');
        const role = app.user.role.toLowerCase();
        
        let filteredIncidents = app.incidents;
        if (role === 'student') {
            filteredIncidents = app.incidents.filter(i => i.student === app.user.name);
        } else if (role === 'technician') {
            filteredIncidents = app.incidents.filter(i => i.technician === app.user.name || i.status === 'New');
        }

        const tableHtml = `
            <div class="glass-panel data-table-container">
                <div class="table-header">
                    <h3>Incident Registry</h3>
                    ${role === 'student' ? '<button class="btn btn-primary btn-sm" onclick="app.navigateTo(\'create\')">New Request</button>' : ''}
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Number</th>
                            <th>Description</th>
                            <th>Category</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filteredIncidents.map(inc => `
                            <tr>
                                <td style="font-weight: 500;">${inc.id}</td>
                                <td>${inc.description.substring(0, 40)}${inc.description.length > 40 ? '...' : ''}</td>
                                <td>${inc.type} / ${inc.category}</td>
                                <td><span class="badge ${inc.priority === 'High' ? 'badge-new' : 'badge-assigned'}">${inc.priority}</span></td>
                                <td><span class="badge badge-${inc.status.toLowerCase().replace(' ', '-')}">${inc.status}</span></td>
                                <td>
                                    ${role === 'technician' && inc.status !== 'Resolved' ? `<button class="btn btn-secondary btn-sm" style="padding: 6px 12px; font-size: 0.8rem;" onclick="app.resolveTicket('${inc.id}')">Resolve</button>` : '<i class="fa-solid fa-eye" style="cursor: pointer; opacity: 0.6;"></i>'}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
        contentArea.innerHTML = tableHtml;
    },

    renderCreateIncident: () => {
        const contentArea = document.getElementById('content-area');
        contentArea.innerHTML = `
            <div class="glass-panel form-card">
                <form onsubmit="app.submitIncident(event)">
                    <div class="form-group">
                        <label>Issue Type</label>
                        <select id="inc-type" required>
                            <option value="Software">Software Issue</option>
                            <option value="Hardware">Hardware Issue</option>
                            <option value="Network">Network Problem</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Sub-Category</label>
                        <input type="text" id="inc-category" placeholder="e.g. Canvas LMS, WiFi, Printer" required>
                    </div>
                    <div class="form-group">
                        <label>Priority</label>
                        <select id="inc-priority">
                            <option value="Low">Low</option>
                            <option value="Medium" selected>Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Detailed Description</label>
                        <textarea id="inc-desc" rows="5" placeholder="Please provide details about the issue..." required></textarea>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">Create Ticket</button>
                    </div>
                </form>
            </div>
        `;
    },

    submitIncident: (event) => {
        event.preventDefault();
        const type = document.getElementById('inc-type').value;
        const category = document.getElementById('inc-category').value;
        const desc = document.getElementById('inc-desc').value;
        const priority = document.getElementById('inc-priority').value;

        const newInc = {
            id: 'INC00' + (1129 + app.incidents.length),
            type,
            category,
            description: desc,
            status: 'New',
            priority,
            student: app.user.name,
            technician: 'None',
            created: new Date().toISOString().split('T')[0]
        };

        // Simulation logic
        app.incidents.unshift(newInc);
        app.showToast(`Ticket ${newInc.id} created successfully.`, 'success');
        
        // Simulate Flow Designer Background Process
        setTimeout(() => {
            app.showToast('Flow Designer: Auto-assignment triggered.', 'info');
            setTimeout(() => {
                const inc = app.incidents.find(i => i.id === newInc.id);
                if (inc) {
                    inc.status = 'Assigned';
                    inc.technician = 'Rahul R'; // Auto assigned to our sample tech
                    app.showToast(`Flow Designer: Ticket assigned to technician Rahul R. Email sent.`, 'info');
                }
            }, 2000);
        }, 1500);

        app.navigateTo('incidents');
    },

    resolveTicket: (id) => {
        document.getElementById('resolve-incident-id').textContent = id;
        document.getElementById('resolve-modal').classList.add('active');
        app.pendingResolveId = id;
    },

    submitResolution: (event) => {
        event.preventDefault();
        const notes = document.getElementById('resolution-notes').value;
        const incId = app.pendingResolveId;

        const inc = app.incidents.find(i => i.id === incId);
        if (inc) {
            inc.status = 'Resolved';
            inc.resolution = notes;
            app.showToast(`${incId} resolved successfully.`, 'success');
            
            // Simulation Email Notification
            setTimeout(() => {
                app.showToast(`Notification: Resolution email sent to ${inc.student}.`, 'info');
            }, 1000);
        }

        app.closeModal('resolve-modal');
        app.navigateTo('incidents');
    },

    renderReports: () => {
        const contentArea = document.getElementById('content-area');
        contentArea.innerHTML = `
            <div class="glass-panel" style="padding: 40px; text-align: center;">
                <i class="fa-solid fa-chart-line" style="font-size: 4rem; color: var(--primary-color); margin-bottom: 20px;"></i>
                <h2>System Health Reporting</h2>
                <p style="color: var(--text-secondary); margin: 20px 0;">Live visualization of incident backlogs and resolution time KPIs.</p>
                <div style="display: flex; gap: 20px; justify-content: center; margin-top: 32px;">
                    <div class="glass-panel" style="padding: 20px; flex: 1;">
                        <h4>94%</h4>
                        <p style="font-size: 0.8rem; color: var(--text-secondary);">SLA Compliance</p>
                    </div>
                    <div class="glass-panel" style="padding: 20px; flex: 1;">
                        <h4>4.2h</h4>
                        <p style="font-size: 0.8rem; color: var(--text-secondary);">Avg Resolution</p>
                    </div>
                    <div class="glass-panel" style="padding: 20px; flex: 1;">
                        <h4>98</h4>
                        <p style="font-size: 0.8rem; color: var(--text-secondary);">Customer Score</p>
                    </div>
                </div>
            </div>
        `;
    },

    openModal: (id) => document.getElementById(id).classList.add('active'),
    closeModal: (id) => document.getElementById(id).classList.remove('active'),

    showToast: (message, type) => {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'toast';
        const icon = type === 'success' ? 'fa-check-circle' : 'fa-info-circle';
        const color = type === 'success' ? '#10b981' : '#4f46e5';
        toast.style.borderLeftColor = color;
        
        toast.innerHTML = `
            <i class="fa-solid ${icon}" style="color: ${color}"></i>
            <span>${message}</span>
        `;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    }
};

document.addEventListener('DOMContentLoaded', app.init);
