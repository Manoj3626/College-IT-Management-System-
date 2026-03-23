/**
 * Record Producer Script
 * Table: Campus IT Ticket [u_campus_it_ticket]
 * Description: Redirects and sets additional fields during portal submission.
 */

(function executeRecordProducer(current, producer, /*optional*/ current_table, /*optional*/ current_target) {

    // 1. Set values from variables
    current.u_caller = gs.getUserID(); // Automatically set the person logged in as Caller
    current.contact_type = 'service_portal'; // Track where tickets come from
    
    // 2. Custom Business Logic Simulation: Identify Important Categories
    if (producer.category == 'account_access') {
        current.priority = 1; // Mark Critical: Account access usually urgent
    }

    // 3. User Success: Show helpful info after submission
    var ticketNumber = current.number.toString();
    gs.addInfoMessage("Your College IT Ticket (" + ticketNumber + ") has been successfully submitted. Our team will contact you shortly.");

    // 4. Redirect: Where to go next
    producer.portal_redirect = "sp?id=my_requests"; // Redirect to "My Requests" page
    // producer.url_redirect = "sp?id=ticket&table=u_campus_it_ticket&sys_id=" + current.sys_id; // Redirect to ticket itself

})(current, producer);
