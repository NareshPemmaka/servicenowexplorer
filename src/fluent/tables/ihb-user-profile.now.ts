import '@servicenow/sdk/global'
import { Table, StringColumn, DateTimeColumn } from '@servicenow/sdk/core'

// User profile extension table for additional user information
export const x_250585_india_hot_user_profile = Table({
    name: 'x_250585_india_hot_user_profile',
    label: 'IHB User Profile',
    extends: 'sys_user',
    schema: {
        phone: StringColumn({ 
            label: 'Phone Number',
            maxLength: 15,
            mandatory: true 
        }),
        email: StringColumn({ 
            label: 'Email Address',
            maxLength: 100,
            mandatory: true 
        }),
        kyc_status: StringColumn({
            label: 'KYC Status',
            maxLength: 20,
            choices: {
                pending: { label: 'Pending', sequence: 0 },
                verified: { label: 'Verified', sequence: 1 },
                rejected: { label: 'Rejected', sequence: 2 }
            },
            default: 'pending'
        }),
        default_lang: StringColumn({
            label: 'Default Language',
            maxLength: 5,
            choices: {
                en: { label: 'English', sequence: 0 },
                hi: { label: 'Hindi', sequence: 1 },
                ta: { label: 'Tamil', sequence: 2 },
                te: { label: 'Telugu', sequence: 3 },
                kn: { label: 'Kannada', sequence: 4 }
            },
            default: 'en'
        }),
        consent_ts: DateTimeColumn({ 
            label: 'Consent Timestamp',
            mandatory: false 
        }),
        gstin: StringColumn({
            label: 'GSTIN',
            maxLength: 15,
            mandatory: false
        })
    },
    audit: true,
    allow_web_service_access: true,
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete']
})