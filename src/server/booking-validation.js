import { gs, GlideDateTime, GlideRecord } from '@servicenow/glide'

export function validateBookingDates(current, previous) {
    try {
        // Validate check-in date is not in the past
        const checkinDate = new GlideDateTime(current.getValue('checkin'));
        const now = new GlideDateTime();
        
        if (checkinDate.before(now)) {
            gs.addErrorMessage('Check-in date cannot be in the past');
            current.setAbortAction(true);
            return;
        }
        
        // Validate checkout date is after checkin date
        const checkoutDate = new GlideDateTime(current.getValue('checkout'));
        if (checkoutDate.before(checkinDate) || checkoutDate.equals(checkinDate)) {
            gs.addErrorMessage('Check-out date must be after check-in date');
            current.setAbortAction(true);
            return;
        }
        
        // Calculate total amount if not set
        if (!current.getValue('total') || current.getValue('total') == '0') {
            calculateBookingTotal(current);
        }
        
        // Generate booking number if not set
        if (!current.getValue('booking_no')) {
            current.setValue('booking_no', generateBookingNumber());
        }
        
        // Set expiry time for draft bookings
        if (current.getValue('status') == 'draft' && !current.getValue('expires_at')) {
            const expiryTime = new GlideDateTime();
            expiryTime.addSeconds(24 * 60 * 60); // 24 hours
            current.setValue('expires_at', expiryTime.getDisplayValue());
        }
        
        gs.info('Booking validation completed successfully for booking: ' + current.getDisplayValue());
        
    } catch (error) {
        gs.error('Error in booking validation: ' + error.message);
        gs.addErrorMessage('Booking validation failed. Please contact support.');
        current.setAbortAction(true);
    }
}

function calculateBookingTotal(current) {
    try {
        const subtotal = parseFloat(current.getValue('subtotal') || '0');
        const tax = parseFloat(current.getValue('tax') || '0');
        const fees = parseFloat(current.getValue('fees') || '0');
        const discount = parseFloat(current.getValue('discount') || '0');
        
        const total = subtotal + tax + fees - discount;
        current.setValue('total', total.toString());
        
        gs.info('Calculated booking total: ' + total);
    } catch (error) {
        gs.error('Error calculating booking total: ' + error.message);
    }
}

function generateBookingNumber() {
    const now = new GlideDateTime();
    const timestamp = now.getNumericValue();
    return 'IHB' + timestamp.toString().slice(-8);
}