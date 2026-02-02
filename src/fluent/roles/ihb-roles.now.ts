import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

// Base guest user role for customers
export const guest_user = Role({
    name: 'x_250585_india_hot.guest_user',
    description: 'Role for hotel booking guests - can browse, book, modify/cancel bookings, contact owners, write reviews, and manage saved items',
    grantable: true,
    can_delegate: false,
    elevated_privilege: false
})

// Host/property owner role
export const host_owner = Role({
    name: 'x_250585_india_hot.host_owner', 
    description: 'Role for property owners - manage properties/rooms/rates/availability, respond to messages, view bookings, set policies',
    grantable: true,
    can_delegate: false,
    elevated_privilege: false
})

// Support agent role
export const support_agent = Role({
    name: 'x_250585_india_hot.support_agent',
    description: 'Role for support agents - manage disputes, escalations, refunds, property verification',
    grantable: true,
    can_delegate: false,
    elevated_privilege: false
})

// Admin role with full control
export const admin = Role({
    name: 'x_250585_india_hot.admin',
    description: 'Full administrative role - config, governance, master data, reports, audit',
    contains_roles: [guest_user, host_owner, support_agent],
    grantable: true,
    can_delegate: true,
    elevated_privilege: true,
    scoped_admin: true
})