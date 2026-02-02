import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, IntegerColumn, BooleanColumn, DateTimeColumn } from '@servicenow/sdk/core'

// Review and rating table
export const x_250585_india_hot_review = Table({
    name: 'x_250585_india_hot_review',
    label: 'IHB Review',
    schema: {
        booking: ReferenceColumn({
            label: 'Booking',
            referenceTable: 'x_250585_india_hot_booking',
            mandatory: true
        }),
        property: ReferenceColumn({
            label: 'Property',
            referenceTable: 'x_250585_india_hot_property',
            mandatory: true
        }),
        guest: ReferenceColumn({
            label: 'Guest',
            referenceTable: 'sys_user',
            mandatory: true
        }),
        rating: IntegerColumn({
            label: 'Rating (1-5)',
            mandatory: true,
            min: 1,
            max: 5
        }),
        comment: StringColumn({
            label: 'Review Comment',
            maxLength: 2000
        }),
        moderated: BooleanColumn({
            label: 'Moderated',
            default: false
        }),
        approved: BooleanColumn({
            label: 'Approved',
            default: true
        }),
        host_response: StringColumn({
            label: 'Host Response',
            maxLength: 1000
        }),
        host_response_date: DateTimeColumn({
            label: 'Host Response Date'
        }),
        helpful_votes: IntegerColumn({
            label: 'Helpful Votes',
            default: 0
        })
    },
    audit: true,
    allow_web_service_access: true,
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    index: [
        { name: 'idx_property_reviews', element: 'property', unique: false },
        { name: 'idx_guest_reviews', element: 'guest', unique: false },
        { name: 'idx_booking_review', element: 'booking', unique: true }
    ]
})