import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Sample policies
export const defaultCancellationPolicy = Record({
    $id: Now.ID['default_cancel_policy'],
    table: 'x_250585_india_hot_policy',
    data: {
        name: 'Standard Cancellation',
        type: 'cancel',
        rules_json: JSON.stringify({
            rules: [
                { hours_before: 48, fee_percentage: 0, description: 'Free cancellation until 48 hours before check-in' },
                { hours_before: 24, fee_percentage: 50, description: '50% fee for cancellation 24-48 hours before check-in' },
                { hours_before: 0, fee_percentage: 100, description: 'No refund for cancellation within 24 hours' }
            ]
        }),
        active: true
    }
})

export const flexibleCancellationPolicy = Record({
    $id: Now.ID['flexible_cancel_policy'],
    table: 'x_250585_india_hot_policy',
    data: {
        name: 'Flexible Cancellation',
        type: 'cancel',
        rules_json: JSON.stringify({
            rules: [
                { hours_before: 24, fee_percentage: 0, description: 'Free cancellation until 24 hours before check-in' },
                { hours_before: 0, fee_percentage: 25, description: '25% fee for same-day cancellation' }
            ]
        }),
        active: true
    }
})

export const strictCancellationPolicy = Record({
    $id: Now.ID['strict_cancel_policy'],
    table: 'x_250585_india_hot_policy',
    data: {
        name: 'Strict Cancellation',
        type: 'cancel',
        rules_json: JSON.stringify({
            rules: [
                { hours_before: 168, fee_percentage: 50, description: '50% refund for cancellation 7+ days before' },
                { hours_before: 0, fee_percentage: 100, description: 'No refund for cancellation within 7 days' }
            ]
        }),
        active: true
    }
})