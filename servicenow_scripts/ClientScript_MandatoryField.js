/** 
 * Client Script: Dynamic Mandatory Field
 * Table: Campus IT Ticket [u_campus_it_ticket]
 * Type: onChange (Field: Category)
 * Description: Makes Device ID mandatory and visible if Category is Hardware.
 */

function onChange(control, oldValue, newValue, isLoading, isTemplate) {
    if (isLoading || isTemplate) {
        return;
    }

    // 1. Check if Category is "hardware"
    if (newValue == 'hardware') {
        // 2. Make Device ID visible and mandatory
        g_form.setMandatory('u_device_id', true);
        g_form.setVisible('u_device_id', true);
        
        // 3. User Feedback: Guide them to enter specific info
        g_form.showFieldMsg('u_device_id', 'Please include the asset tag or serial number found on the back/bottom of your device.', 'info');
    } else {
        // 4. Reset: Hide and make it not mandatory 
        g_form.setMandatory('u_device_id', false);
        g_form.setVisible('u_device_id', false);
        g_form.hideFieldMsg('u_device_id');
    }
}
