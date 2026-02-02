import '@servicenow/sdk/global'
import { Table, ReferenceColumn, DateColumn, BooleanColumn, DecimalColumn, IntegerColumn } from '@servicenow/sdk/core'

// Rate plan table for managing pricing and availability
export const x_250585_india_hot_rate_plan = Table({
    name: 'x_250585_india_hot_rate_plan',
    label: 'IHB Rate Plan',
    schema: {
        room_type: ReferenceColumn({
            label: 'Room Type',
            referenceTable: 'x_250585_india_hot_room_type',
            mandatory: true
        }),
        date: DateColumn({
            label: 'Date',
            mandatory: true
        }),
        price: DecimalColumn({
            label: 'Price (INR)',
            mandatory: true
        }),
        tax_pct: DecimalColumn({
            label: 'Tax Percentage',
            default: 18.0
        }),
        refundable: BooleanColumn({
            label: 'Refundable',
            default: true
        }),
        change_fee_rule: ReferenceColumn({
            label: 'Change Fee Rule',
            referenceTable: 'x_250585_india_hot_policy'
        }),
        blackout: BooleanColumn({
            label: 'Blackout Date',
            default: false
        }),
        inventory_count: IntegerColumn({
            label: 'Available Inventory',
            default: 1
        }),
        min_stay: IntegerColumn({
            label: 'Minimum Stay (nights)',
            default: 1
        })
    },
    audit: true,
    allow_web_service_access: true,
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    index: [
        { name: 'idx_room_date', element: 'room_type', unique: false },
        { name: 'idx_date_rate', element: 'date', unique: false }
    ]
})