# College IT Incident Management System

## Project Overview
The College IT Incident Management System is a comprehensive solution designed to streamline the process of reporting, tracking, and resolving IT-related issues within a college campus. Built with ServiceNow principles in mind, the system provides dedicated interfaces for students to report issues, IT technicians to resolve them, and administrators to oversee operations.

## Key Features

### 🎓 Student Portal
* **Easy Issue Reporting:** A user-friendly interface for students to submit IT issues such as Wi-Fi problems or hardware failures.
* **Ticket Tracking:** Real-time status updates on submitted tickets (e.g., New, In Progress, Resolved).
* **File Attachments:** A custom feature allowing users to attach and easily remove files (using an 'X' button) to provide more context to their issues.

### 🛠️ Technician Portal
* **Queue Management:** A dedicated view for IT staff to manage assigned tickets efficiently.
* **Status Updates:** Easy-to-use controls to update ticket states towards resolution.
* **Detailed View:** Full visibility into incident details, including caller information, priority, and descriptions.

### 📊 Admin Dashboard
* **System Overview:** A high-level view of all IT incidents across the campus.
* **Metrics & Reporting:** Unified reports to track incident volume, common issues, and overall system health.
* **Access & Security:** Implementation of ACL security setups and user role management.

## Workflow Steps
1. **Submission:** A student navigates to the portal and submits an IT incident ticket.
2. **Routing:** Business rules automatically route the ticket to the appropriate queue.
3. **Resolution:** A technician claims the ticket, investigates the issue, and updates its status to "Resolved".
4. **Notification:** Approvals, updates, and final resolutions trigger status changes visible on the student's dashboard.
5. **Review:** Administrators review unified metrics on the central dashboard.

## Technologies Used
* **Frontend:** HTML, CSS, JavaScript (Custom Portals)
* **Backend / Scripting:** ServiceNow Server-side Scripting (Business Rules, Script Includes, Record Producers)
* **Automation:** Flow Designer & Background Scripts
* **Security:** Access Control Lists (ACLs)

## Conclusion
This project demonstrates a full end-to-end incident management lifecycle. It bridges the gap between students experiencing IT blockages and the technicians resolving them, resulting in smoother campus operations and more transparent IT service delivery.

---

## 📸 Recommended Screenshots to Upload
*(To make your repository stand out, take these screenshots and replace this section with the images!)*

1. **Student Portal view:** Show the ticket submission form and the tracked incident list.
2. **Incident View (Technician):** Show the technician interface managing a specific ticket.
3. **Admin Dashboard:** Show the charts and unified reports overview.
4. **File Deletion Feature:** Highlight the custom attachment UI with the delete ('X') functionality.
