import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, DecimalColumn, IntegerColumn } from '@servicenow/sdk/core'

// Main property/hotel table
export const x_250585_india_hot_property = Table({
    name: 'x_250585_india_hot_property',
    label: 'IHB Property',
    schema: {
        owner: ReferenceColumn({
            label: 'Property Owner',
            referenceTable: 'sys_user',
            mandatory: true
        }),
        name: StringColumn({ 
            label: 'Property Name',
            maxLength: 100,
            mandatory: true 
        }),
        type: StringColumn({
            label: 'Property Type',
            maxLength: 20,
            mandatory: true,
            choices: {
                hotel: { label: 'Hotel', sequence: 0 },
                homestay: { label: 'Homestay', sequence: 1 },
                resort: { label: 'Resort', sequence: 2 },
                guesthouse: { label: 'Guest House', sequence: 3 }
            }
        }),
        addr1: StringColumn({
            label: 'Address Line 1',
            maxLength: 255,
            mandatory: true
        }),
        addr2: StringColumn({
            label: 'Address Line 2',
            maxLength: 255
        }),
        city: StringColumn({
            label: 'City',
            maxLength: 50,
            mandatory: true
        }),
        state: StringColumn({
            label: 'State',
            maxLength: 50,
            mandatory: true
        }),
        pincode: StringColumn({
            label: 'Pincode',
            maxLength: 6,
            mandatory: true
        }),
        country: StringColumn({
            label: 'Country',
            maxLength: 50,
            default: 'India'
        }),
        lat: DecimalColumn({
            label: 'Latitude'
        }),
        lng: DecimalColumn({
            label: 'Longitude'
        }),
        amenities: StringColumn({
            label: 'Amenities (JSON)',
            maxLength: 4000
        }),
        checkin_time: StringColumn({
            label: 'Check-in Time',
            maxLength: 8,
            default: '14:00'
        }),
        checkout_time: StringColumn({
            label: 'Check-out Time',
            maxLength: 8,
            default: '11:00'
        }),
        policies: ReferenceColumn({
            label: 'Default Policy',
            referenceTable: 'x_250585_india_hot_policy'
        }),
        status: StringColumn({
            label: 'Property Status',
            maxLength: 20,
            choices: {
                draft: { label: 'Draft', sequence: 0 },
                active: { label: 'Active', sequence: 1 },
                inactive: { label: 'Inactive', sequence: 2 },
                suspended: { label: 'Suspended', sequence: 3 }
            },
            default: 'draft'
        }),
        rating_avg: DecimalColumn({
            label: 'Average Rating'
        }),
        rating_count: IntegerColumn({
            label: 'Rating Count',
            default: 0
        }),
        images: StringColumn({
            label: 'Images (JSON)',
            maxLength: 4000
        })
    },
    audit: true,
    allow_web_service_access: true,
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    index: [
        { name: 'idx_city_state', element: 'city', unique: false },
        { name: 'idx_property_owner', element: 'owner', unique: false },
        { name: 'idx_lat_lng', element: 'lat', unique: false }
    ]
})