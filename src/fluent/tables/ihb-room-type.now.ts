import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, IntegerColumn, DecimalColumn } from '@servicenow/sdk/core'

// Room type table for different accommodation types within properties
export const x_250585_india_hot_room_type = Table({
    name: 'x_250585_india_hot_room_type',
    label: 'IHB Room Type',
    schema: {
        property: ReferenceColumn({
            label: 'Property',
            referenceTable: 'x_250585_india_hot_property',
            mandatory: true
        }),
        name: StringColumn({ 
            label: 'Room Type Name',
            maxLength: 100,
            mandatory: true 
        }),
        description: StringColumn({
            label: 'Description',
            maxLength: 1000
        }),
        occupancy: IntegerColumn({
            label: 'Max Occupancy',
            mandatory: true,
            default: 2
        }),
        bed_type: StringColumn({
            label: 'Bed Type',
            maxLength: 30,
            choices: {
                single: { label: 'Single', sequence: 0 },
                double: { label: 'Double', sequence: 1 },
                queen: { label: 'Queen', sequence: 2 },
                king: { label: 'King', sequence: 3 },
                twin: { label: 'Twin', sequence: 4 }
            }
        }),
        amenities: StringColumn({
            label: 'Room Amenities (JSON)',
            maxLength: 2000
        }),
        base_price: DecimalColumn({
            label: 'Base Price (INR)',
            mandatory: true
        }),
        images: StringColumn({
            label: 'Room Images (JSON)',
            maxLength: 4000
        }),
        active: StringColumn({
            label: 'Status',
            maxLength: 20,
            choices: {
                active: { label: 'Active', sequence: 0 },
                inactive: { label: 'Inactive', sequence: 1 }
            },
            default: 'active'
        })
    },
    audit: true,
    allow_web_service_access: true,
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    index: [
        { name: 'idx_property_room', element: 'property', unique: false }
    ]
})