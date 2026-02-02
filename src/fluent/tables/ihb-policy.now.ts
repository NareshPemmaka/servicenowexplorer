import '@servicenow/sdk/global'
import { Table, StringColumn, BooleanColumn } from '@servicenow/sdk/core'

// Policy configuration table for cancellation, change, and refund rules
export const x_250585_india_hot_policy = Table({
    name: 'x_250585_india_hot_policy',
    label: 'IHB Policy',
    schema: {
        name: StringColumn({ 
            label: 'Policy Name',
            maxLength: 100,
            mandatory: true 
        }),
        type: StringColumn({
            label: 'Policy Type',
            maxLength: 20,
            mandatory: true,
            choices: {
                cancel: { label: 'Cancellation', sequence: 0 },
                change: { label: 'Change/Modification', sequence: 1 },
                refund: { label: 'Refund', sequence: 2 }
            }
        }),
        rules_json: StringColumn({
            label: 'Rules JSON',
            maxLength: 4000,
            mandatory: true
        }),
        terms_url: StringColumn({
            label: 'Terms URL',
            maxLength: 255
        }),
        active: BooleanColumn({
            label: 'Active',
            default: true
        })
    },
    audit: true,
    allow_web_service_access: true,
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete']
})