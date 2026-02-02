import '@servicenow/sdk/global'
import { Property } from '@servicenow/sdk/core'
import { admin } from '../roles/ihb-roles.now'

// Google Maps API Key
Property({
    $id: Now.ID['google_maps_api_key'],
    name: 'x_250585_india_hot.google.api_key',
    type: 'password2',
    value: '',
    description: 'Google Maps API key for location services and map display',
    roles: {
        read: [admin],
        write: [admin]
    }
})

// Payment Gateway Configuration
Property({
    $id: Now.ID['payment_gateway_provider'],
    name: 'x_250585_india_hot.pg.provider',
    type: 'string',
    value: 'razorpay',
    description: 'Payment gateway provider (razorpay, payu, phonepe, stripe)',
    roles: {
        read: [admin],
        write: [admin]
    }
})

Property({
    $id: Now.ID['payment_gateway_key'],
    name: 'x_250585_india_hot.pg.key',
    type: 'password2',
    value: '',
    description: 'Payment gateway API key',
    roles: {
        read: [admin],
        write: [admin]
    }
})

Property({
    $id: Now.ID['payment_gateway_secret'],
    name: 'x_250585_india_hot.pg.secret',
    type: 'password2',
    value: '',
    description: 'Payment gateway secret key',
    roles: {
        read: [admin],
        write: [admin]
    }
})

Property({
    $id: Now.ID['payment_webhook_secret'],
    name: 'x_250585_india_hot.pg.webhook_secret',
    type: 'password2',
    value: '',
    description: 'Payment gateway webhook verification secret',
    roles: {
        read: [admin],
        write: [admin]
    }
})

// SMS/Email Configuration
Property({
    $id: Now.ID['sms_provider'],
    name: 'x_250585_india_hot.sms.provider',
    type: 'string',
    value: 'msg91',
    description: 'SMS provider (msg91, twilio)',
    roles: {
        read: [admin],
        write: [admin]
    }
})

Property({
    $id: Now.ID['sms_api_key'],
    name: 'x_250585_india_hot.sms.api_key',
    type: 'password2',
    value: '',
    description: 'SMS provider API key',
    roles: {
        read: [admin],
        write: [admin]
    }
})

Property({
    $id: Now.ID['whatsapp_access_token'],
    name: 'x_250585_india_hot.whatsapp.access_token',
    type: 'password2',
    value: '',
    description: 'WhatsApp Business API access token',
    roles: {
        read: [admin],
        write: [admin]
    }
})

// Application Settings
Property({
    $id: Now.ID['draft_booking_expiry'],
    name: 'x_250585_india_hot.booking.draft_expiry_hours',
    type: 'integer',
    value: '24',
    description: 'Hours after which draft bookings expire',
    roles: {
        read: [admin],
        write: [admin]
    }
})

Property({
    $id: Now.ID['search_results_limit'],
    name: 'x_250585_india_hot.search.results_limit',
    type: 'integer',
    value: '20',
    description: 'Maximum number of search results per page',
    roles: {
        read: [admin],
        write: [admin]
    }
})

Property({
    $id: Now.ID['price_alert_enabled'],
    name: 'x_250585_india_hot.alerts.price_drop_enabled',
    type: 'boolean',
    value: 'true',
    description: 'Enable price drop alerts for saved properties',
    roles: {
        read: [admin],
        write: [admin]
    }
})

Property({
    $id: Now.ID['gst_rate'],
    name: 'x_250585_india_hot.tax.gst_rate',
    type: 'string',
    value: '18.0',
    description: 'GST rate percentage for bookings',
    roles: {
        read: [admin],
        write: [admin]
    }
})

Property({
    $id: Now.ID['convenience_fee'],
    name: 'x_250585_india_hot.booking.convenience_fee',
    type: 'string',
    value: '50.0',
    description: 'Convenience fee amount in INR',
    roles: {
        read: [admin],
        write: [admin]
    }
})