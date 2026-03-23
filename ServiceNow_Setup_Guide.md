next# 🛠️ ServiceNow Project Setup Guide (College IT System)

This guide helps you implement the "College IT Incident Management System" directly into your ServiceNow platform using the scripts provided.

## 1. Create the Core Table
1.  **Navigate to**: `System Definition > Tables`.
2.  **New Table**: Click **New**.
    *   **Label**: `Campus IT Ticket`
    *   **Name**: `x_coll_it_ticket`
    *   **Extends Table**: `Task` (Crucial for inherited functionality like States).
3.  **Add Columns**:
    *   `u_caller` (Reference to `sys_user`)
    *   `u_category` (Choice: Hardware, Software, Network, Account Access)
    *   `u_device_id` (String - for Hardware issues)
    *   `u_location` (Reference to `cmn_location`)

## 2. Implement the Business Logic (The Scripts)

### 🚀 A. Auto-Assignment (Routing)
Use the script from `servicenow_scripts/BusinessRule_AutoAssignment.js`.
1.  **Navigate to**: `System Definition > Business Rules`.
2.  **Table**: `x_coll_it_ticket`.
3.  **Advanced**: ✅ Checked.
4.  **When**: `Before` - `Insert`.
5.  **Script**: Paste the logic! This will route tickets to Hardware, Software, or Network teams automatically.

### ✨ B. Dynamic Mandatory Field (UX)
Use the script from `servicenow_scripts/ClientScript_MandatoryField.js`.
1.  **Navigate to**: `System Definition > Client Scripts`.
2.  **Table**: `x_coll_it_ticket`.
3.  **Type**: `onChange` (Field: `u_category`).
4.  **Script**: Paste the logic! This will make `Device ID` mandatory ONLY when "Hardware" is selected.

### 📝 C. Service Portal Submission
Use the script from `servicenow_scripts/RecordProducer_Script.js`.
1.  **Navigate to**: `Service Catalog > Record Producers`.
2.  **New Resource**: Set table to `x_coll_it_ticket`.
3.  **Script**: Paste the logic! This ensures the ticket is correctly tagged and redirects users to their dashboard.

## 3. Configure Notifications
1.  **Navigate to**: `System Notification > Email > Notifications`.
2.  **Condition**: `State` | `is` | `Resolved`.
3.  **Recipient**: `Caller`.
4.  **Content**: "Dear student, your issue reported in ${number} has been resolved. Notes: ${close_notes}."

## 4. Test the System
1.  Log in as a **Student** (create a test user with `u_student` role).
2.  Go to the **Service Portal** (`/sp`).
3.  Submit a "Hardware" ticket.
4.  Check the Backend to see if it was **Auto-Assigned** to the Hardware team.

---
### 🎉 What is Happening?
By following this guide, you are turning a simple "Idea" into a **fully functional IT management system**. The scripts provide the "Intelligence" (Automation), while the Table provides the "Memory" (Data).
