# 🌐 ServiceNow Flow Designer: Approval & Email Logic

This Flow automates the lifecycle of your incident:
**Student Submission** -> **Technician Approval** -> **Student Email Notification**.

## 1. Create a New Flow
*   **Name**: `College IT Approval & Notification`
*   **Trigger**: `Record Created` on table `Campus IT Ticket (x_coll_it_ticket)`.

## 2. Add Flow Actions
Add each step one by one in the Flow Designer:

### Step A: Check for High Priority
Add an `If` condition:
*   **Condition**: `Trigger -> Record -> Priority` is `1 - Critical`.
*   **Action**: `Send Email` to the `Hardware Support` manager immediately.

### Step B: The Technician Approval
Add the `Ask For Approval` action:
*   **Approval Hub**: `Campus IT Ticket (u_campus_it_ticket)`.
*   **Approver**: `Trigger -> Record -> Assignment Group -> Manager`.
*   **Logic**: `Anyone Approves` OR `Anyone Rejects`.

### Step C: Handle the Result (The Scripted Part)
Add an `If` for the approval result:
*   **If Approved**:
    1.  Update the record `State` to `Work in Progress`.
    2.  `Send Email` to `Trigger -> Record -> Caller (Student)`.
        *   **Subject**: Your IT Ticket ${number} has been APPROVED!
        *   **Body**: "Hi Student, your issue is now being worked on by our team. Check your portal for live updates."
*   **If Rejected**:
    1.  Update the record `State` to `Closed`.
    2.  Update `Resolution Notes` to "Rejected by manager: Insufficient information or out of scope."

## 3. Activate the Flow
Click the **Activate** button in the top right of the Flow Designer.

---

### 📝 Why a Flow Instead of a Script?
Using **Flow Designer** is the ServiceNow "Best Practice" because it allows your **Admin (Deepa Admin)** to see a visual map of where every ticket is in the process. They can see "Execution Details" to know if an email failed or an approval is stuck.
