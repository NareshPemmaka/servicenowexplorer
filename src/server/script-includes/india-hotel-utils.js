import { gs, GlideRecord, GlideDateTime } from '@servicenow/glide'

var IndiaHotelUtils = Class.create();
IndiaHotelUtils.prototype = {
    initialize: function() {},

    // Validate Indian mobile number format
    validateIndianMobile: function(mobile) {
        if (!mobile) return false;
        // Remove any non-digit characters
        var cleanMobile = mobile.replace(/\D/g, '');
        // Check if it matches Indian mobile format (10 digits starting with 6,7,8,9)
        var mobileRegex = /^[6-9]\d{9}$/;
        return mobileRegex.test(cleanMobile);
    },

    // Validate GSTIN format
    validateGSTIN: function(gstin) {
        if (!gstin) return true; // GSTIN is optional
        // GSTIN format: 2 digits (state) + 10 chars (PAN) + 1 digit (entity) + 1 char (Z) + 1 check digit
        var gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
        return gstinRegex.test(gstin.toUpperCase());
    },

    // Validate Indian pincode
    validatePincode: function(pincode) {
        if (!pincode) return false;
        var pincodeRegex = /^[1-9][0-9]{5}$/;
        return pincodeRegex.test(pincode);
    },

    // Calculate GST amount
    calculateGST: function(baseAmount, gstRate) {
        if (!baseAmount || !gstRate) return 0;
        var base = parseFloat(baseAmount);
        var rate = parseFloat(gstRate);
        return (base * rate) / 100;
    },

    // Format INR currency
    formatINR: function(amount) {
        if (!amount) return '₹0';
        var num = parseFloat(amount);
        return '₹' + num.toLocaleString('en-IN', {
            maximumFractionDigits: 2,
            minimumFractionDigits: 2
        });
    },

    // Get Indian date format
    formatIndianDate: function(dateString) {
        if (!dateString) return '';
        var date = new GlideDateTime(dateString);
        return date.getByFormat('dd/MM/yyyy');
    },

    // Calculate nights between dates
    calculateNights: function(checkin, checkout) {
        if (!checkin || !checkout) return 0;
        var checkinDate = new GlideDateTime(checkin);
        var checkoutDate = new GlideDateTime(checkout);
        var diff = checkoutDate.subtract(checkinDate);
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
    },

    // Generate booking confirmation number
    generateBookingNumber: function() {
        var now = new GlideDateTime();
        var timestamp = now.getNumericValue();
        return 'IHB' + timestamp.toString().slice(-8);
    },

    // Check if user has required role
    hasRole: function(userId, roleName) {
        if (!userId || !roleName) return false;
        var gr = new GlideRecord('sys_user_has_role');
        gr.addQuery('user', userId);
        gr.addQuery('role.name', roleName);
        gr.query();
        return gr.hasNext();
    },

    // Get property availability for date range
    checkAvailability: function(roomTypeId, checkin, checkout, rooms) {
        if (!roomTypeId || !checkin || !checkout) return false;
        
        try {
            var gr = new GlideRecord('x_250585_india_hot_rate_plan');
            gr.addQuery('room_type', roomTypeId);
            gr.addQuery('date', '>=', checkin);
            gr.addQuery('date', '<', checkout);
            gr.addQuery('blackout', false);
            gr.addQuery('inventory_count', '>=', rooms || 1);
            gr.query();
            
            var checkinDate = new GlideDateTime(checkin);
            var checkoutDate = new GlideDateTime(checkout);
            var expectedDays = this.calculateNights(checkin, checkout);
            
            return gr.getRowCount() >= expectedDays;
        } catch (error) {
            gs.error('Error checking availability: ' + error.message);
            return false;
        }
    },

    // Send SMS notification (stub for integration)
    sendSMSNotification: function(mobile, message) {
        if (!this.validateIndianMobile(mobile)) {
            gs.error('Invalid Indian mobile number: ' + mobile);
            return false;
        }
        
        // This would integrate with SMS provider (MSG91, Twilio, etc.)
        gs.info('SMS would be sent to ' + mobile + ': ' + message);
        return true;
    },

    // Log booking activity for audit
    logBookingActivity: function(bookingId, activity, details) {
        if (!bookingId || !activity) return;
        
        gs.info('Booking Activity - ID: ' + bookingId + 
               ', Activity: ' + activity + 
               ', Details: ' + (details || 'None'));
    },

    type: 'IndiaHotelUtils'
};