import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, DateColumn, DecimalColumn, IntegerColumn, DateTimeColumn } from '@servicenow/sdk/core'

// Main booking table
export const x_250585_india_hot_booking = Table({
    name: 'x_250585_india_hot_booking',
    label: 'IHB Booking',
    schema: {
        booking_no: StringColumn({
            label: 'Booking Number',
            maxLength: 50,
            mandatory: true
        }),
        guest: ReferenceColumn({
            label: 'Guest',
            referenceTable: 'sys_user',
            mandatory: true
        }),
        property: ReferenceColumn({
            label: 'Property',
            referenceTable: 'x_250585_india_hot_property',
            mandatory: true
        }),
        room_type: ReferenceColumn({
            label: 'Room Type',
            referenceTable: 'x_250585_india_hot_room_type',
            mandatory: true
        }),
        checkin: DateColumn({
            label: 'Check-in Date',
            mandatory: true
        }),
        checkout: DateColumn({
            label: 'Check-out Date',
            mandatory: true
        }),
        guests: IntegerColumn({
            label: 'Number of Guests',
            mandatory: true,
            default: 1
        }),
        rooms: IntegerColumn({
            label: 'Number of Rooms',
            mandatory: true,
            default: 1
        }),
        status: StringColumn({
            label: 'Booking Status',
            maxLength: 20,
            mandatory: true,
            choices: {
                draft: { label: 'Draft', sequence: 0 },
                reserved: { label: 'Reserved', sequence: 1 },
                confirmed: { label: 'Confirmed', sequence: 2 },
                modified: { label: 'Modified', sequence: 3 },
                cancelled: { label: 'Cancelled', sequence: 4 },
                completed: { label: 'Completed', sequence: 5 },
                no_show: { label: 'No Show', sequence: 6 }
            },
            default: 'draft'
        }),
        subtotal: DecimalColumn({
            label: 'Subtotal (INR)',
            mandatory: true
        }),
        tax: DecimalColumn({
            label: 'Tax Amount (INR)',
            mandatory: true
        }),
        fees: DecimalColumn({
            label: 'Fees (INR)',
            default: 0
        }),
        discount: DecimalColumn({
            label: 'Discount (INR)',
            default: 0
        }),
        total: DecimalColumn({
            label: 'Total Amount (INR)',
            mandatory: true
        }),
        currency: StringColumn({
            label: 'Currency',
            maxLength: 3,
            default: 'INR'
        }),
        cancellation_policy: ReferenceColumn({
            label: 'Cancellation Policy',
            referenceTable: 'x_250585_india_hot_policy'
        }),
        modification_policy: ReferenceColumn({
            label: 'Modification Policy',
            referenceTable: 'x_250585_india_hot_policy'
        }),
        source: StringColumn({
            label: 'Booking Source',
            maxLength: 20,
            choices: {
                web: { label: 'Web', sequence: 0 },
                mobile: { label: 'Mobile App', sequence: 1 },
                api: { label: 'API', sequence: 2 },
                phone: { label: 'Phone', sequence: 3 }
            },
            default: 'web'
        }),
        notes: StringColumn({
            label: 'Notes',
            maxLength: 2000
        }),
        guest_gstin: StringColumn({
            label: 'Guest GSTIN',
            maxLength: 15
        }),
        expires_at: DateTimeColumn({
            label: 'Draft Expiry Time'
        })
    },
    audit: true,
    allow_web_service_access: true,
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    auto_number: {
        prefix: 'IHB',
        number: 100001,
        number_of_digits: 7
    },
    index: [
        { name: 'idx_booking_no', element: 'booking_no', unique: true },
        { name: 'idx_guest_booking', element: 'guest', unique: false },
        { name: 'idx_property_booking', element: 'property', unique: false },
        { name: 'idx_checkin_date', element: 'checkin', unique: false }
    ]
})