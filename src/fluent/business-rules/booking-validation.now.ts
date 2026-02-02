import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { validateBookingDates } from '../../server/booking-validation.js'

// Business rule for booking validation and calculation
export const bookingValidationRule = BusinessRule({
    $id: Now.ID['booking_validation_rule'],
    name: 'IHB Booking Validation',
    table: 'x_250585_india_hot_booking',
    when: 'before',
    action: ['insert', 'update'],
    script: validateBookingDates,
    order: 100,
    active: true,
    description: 'Validates booking dates, calculates totals, and generates booking numbers'
})