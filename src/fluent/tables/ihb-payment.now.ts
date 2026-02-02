import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, DecimalColumn, DateTimeColumn } from '@servicenow/sdk/core'

// Payment tracking table
export const x_250585_india_hot_payment = Table({
    name: 'x_250585_india_hot_payment',
    label: 'IHB Payment',
    schema: {
        booking: ReferenceColumn({
            label: 'Booking',
            referenceTable: 'x_250585_india_hot_booking',
            mandatory: true
        }),
        gateway: StringColumn({
            label: 'Payment Gateway',
            maxLength: 20,
            mandatory: true,
            choices: {
                razorpay: { label: 'Razorpay', sequence: 0 },
                payu: { label: 'PayU', sequence: 1 },
                phonepe: { label: 'PhonePe', sequence: 2 },
                stripe: { label: 'Stripe', sequence: 3 }
            }
        }),
        payment_intent_id: StringColumn({
            label: 'Payment Intent ID',
            maxLength: 100,
            mandatory: true
        }),
        status: StringColumn({
            label: 'Payment Status',
            maxLength: 20,
            mandatory: true,
            choices: {
                initiated: { label: 'Initiated', sequence: 0 },
                authorized: { label: 'Authorized', sequence: 1 },
                captured: { label: 'Captured', sequence: 2 },
                failed: { label: 'Failed', sequence: 3 },
                refunded: { label: 'Refunded', sequence: 4 },
                partial_refund: { label: 'Partial Refund', sequence: 5 },
                cancelled: { label: 'Cancelled', sequence: 6 }
            },
            default: 'initiated'
        }),
        amount: DecimalColumn({
            label: 'Amount (INR)',
            mandatory: true
        }),
        currency: StringColumn({
            label: 'Currency',
            maxLength: 3,
            default: 'INR'
        }),
        method: StringColumn({
            label: 'Payment Method',
            maxLength: 20,
            choices: {
                upi: { label: 'UPI', sequence: 0 },
                card: { label: 'Credit/Debit Card', sequence: 1 },
                netbanking: { label: 'Net Banking', sequence: 2 },
                wallet: { label: 'Digital Wallet', sequence: 3 }
            }
        }),
        webhook_payload: StringColumn({
            label: 'Webhook Payload (JSON)',
            maxLength: 4000
        }),
        reconciliation_id: StringColumn({
            label: 'Reconciliation ID',
            maxLength: 100
        }),
        gateway_fee: DecimalColumn({
            label: 'Gateway Fee (INR)',
            default: 0
        }),
        processed_at: DateTimeColumn({
            label: 'Processed At'
        })
    },
    audit: true,
    allow_web_service_access: true,
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    index: [
        { name: 'idx_payment_intent', element: 'payment_intent_id', unique: true },
        { name: 'idx_booking_payment', element: 'booking', unique: false }
    ]
})