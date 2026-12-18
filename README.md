# College IT Incident Management System

A ServiceNow-based Campus IT Incident Management solution accompanied by an interactive HTML/CSS/JavaScript web portal prototype. Designed to streamline how students report campus IT issues, how technicians triage and resolve tickets, and how administrators monitor service health and SLAs.

---

## Overview

Campus IT support often suffers from unstructured issue reporting, manual ticket routing, and limited visibility into resolution timelines. This project delivers both:

1. **ServiceNow Scoped Implementation (`master_project_bundle/` & `servicenow_scripts/`):** Complete server-side and client-side scripts for a private ServiceNow scope (`x_coll_it`) covering custom tables, roles, groups, auto-routing Business Rules, Flow Designer approvals, SLA definitions, ACL security, Record Producers, Scheduled Jobs, and Service Portal widgets.
2. **Standalone Interactive Portal Prototype (`index.html`, `app.js`, `style.css`):** A browser-based simulation demonstrating Student, Technician, and Admin workflows without requiring a live ServiceNow instance.

---

## Key Features

### Student Portal
- **Structured Ticket Submission:** Submit campus IT incidents (Hardware, Software, Network, Account Access) with priority and device details.
- **Real-Time Status Tracking:** Monitor ticket lifecycle states (`New`, `In Progress`, `Resolved`).
- **Custom File Attachment Control:** Attach supporting files with an interactive remove (`X`) control (`Add_Delete_FileFeature.js` & web prototype).

### Technician Portal
- **Automated Queue Assignment:** Business Rules route incoming tickets automatically to `Hardware Support`, `Software Support`, or `IT Admin Group`, and escalate priority when urgent keywords are detected.
- **Dynamic Form Behavior:** Client Scripts enforce `Device ID` as mandatory when the category is `Hardware`.
- **Ticket Resolution Workflow:** Claim tickets, update work notes, and resolve issues directly from the queue.

### Admin Dashboard & Governance
- **Unified Reporting:** Aggregate incident counts, category breakdowns, and open/resolved metrics (`Step5_Admin_UnifiedReport.js`, `ScheduledJob_WeeklyReport.js`).
- **SLA & Auto-Close Automation:** SLA definitions and scheduled auto-closure for resolved tickets.
- **Role-Based Access Control (ACLs):** Scoped roles (`x_coll_it.student`, `x_coll_it.technician`, `x_coll_it.admin`) enforcing table and record security.

---

## Workflow Architecture

```mermaid
flowchart LR
    S[Student Submits Ticket] --> RP[Record Producer / Portal]
    RP --> BR[Business Rule Auto-Routing & Priority]
    BR --> FD[Flow Designer Technician Approval]
    FD --> TECH[Technician Investigates & Resolves]
    TECH --> NOTIF[Email Notification to Caller]
    TECH --> ADM[Admin Unified Report & SLA Tracking]
```

---

## Project Structure

```text
College-IT-Management-System-/
├── index.html                           # Standalone interactive portal simulator
├── style.css                            # Portal UI styling
├── app.js                               # Client-side simulation logic (Student / Tech / Admin)
├── ServiceNow_Setup_Guide.md            # Step-by-step ServiceNow PDI configuration guide
├── master_project_bundle/               # End-to-end ServiceNow scoped implementation scripts
│   ├── Project_Bundle_Overview.md
│   ├── Step0_Create_Private_Scope.js    # Creates private scope x_coll_it
│   ├── Step1_Foundation_Setup.js        # Creates scoped roles, groups, and sample users
│   ├── Step2_BusinessRule_Routing.js    # Auto-assignment & urgent keyword priority escalation
│   ├── Step3_FlowDesigner_Logic.md      # Approval & email notification flow guide
│   ├── Step4_Create_Widget_via_JS.js    # Programmatic Service Portal widget creation
│   ├── Step4_Portal_Navigation_Logic.js
│   ├── Step4_ServicePortal_Dashboard.html
│   ├── it_student_widget.js             # Student Service Portal widget
│   ├── it_tech_widget.js                # Technician Service Portal widget
│   ├── it_admin_widget.js               # Admin Service Portal widget
│   ├── Step5_Admin_UnifiedReport.js     # Admin reporting script
│   ├── Step6_SLA_Definitions_Setup.js   # Incident SLA configuration
│   ├── Step7_ACL_Security_Setup.js      # Table & field-level ACL rules
│   └── Step8_Bulk_Data_Generator.js     # Sample dataset generator
└── servicenow_scripts/                  # Modular standalone ServiceNow scripts
    ├── Add_Delete_FileFeature.js
    ├── AutoClose_Resolved.js
    ├── Background_Reporting_Query.js
    ├── Background_Script_All_Logic.js
    ├── BusinessRule_AutoAssignment.js
    ├── ClientScript_MandatoryField.js
    ├── RecordProducer_Script.js
    └── ScheduledJob_WeeklyReport.js
```

---

## Technologies Used

- **Platform:** ServiceNow (Scoped Application `x_coll_it`, GlideRecord, Business Rules, Client Scripts, Record Producers, Flow Designer, Service Portal Widgets, SLAs, ACLs, Scheduled Jobs)
- **Web Prototype:** HTML5, CSS3, Vanilla JavaScript, Font Awesome

---

## How to Run / Implement

### Option 1: Run the Local Portal Simulator

1. Clone the repository:
   ```bash
   git clone https://github.com/Manoj3626/College-IT-Management-System-.git
   cd College-IT-Management-System-
   ```
2. Open `index.html` directly in any modern browser (or serve with a local static server) and sign in as **Student**, **Technician**, or **Admin**.

### Option 2: Deploy to a ServiceNow Personal Developer Instance (PDI)

Follow [`ServiceNow_Setup_Guide.md`](./ServiceNow_Setup_Guide.md) and [`master_project_bundle/Project_Bundle_Overview.md`](./master_project_bundle/Project_Bundle_Overview.md) to create the `x_coll_it` scope, `x_coll_it_ticket` table (extending `Task`), and run the setup scripts in **Scripts - Background**.
