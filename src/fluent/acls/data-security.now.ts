import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { guest_user, host_owner, support_agent, admin } from '../roles/ihb-roles.now'

// Property access control - hosts can only manage their own properties
export const propertyOwnerACL = Acl({
    $id: Now.ID['property_owner_acl'],
    type: 'record',
    table: 'x_250585_india_hot_property',
    operation: 'write',
    roles: [host_owner, admin],
    condition: 'owner=javascript:gs.getUserID()',
    active: true,
    description: 'Hosts can only edit their own properties'
})

// Guest booking access - guests can only see their own bookings
export const guestBookingReadACL = Acl({
    $id: Now.ID['guest_booking_read_acl'],
    type: 'record',
    table: 'x_250585_india_hot_booking',
    operation: 'read',
    roles: [guest_user],
    condition: 'guest=javascript:gs.getUserID()',
    active: true,
    description: 'Guests can only read their own bookings'
})

export const guestBookingWriteACL = Acl({
    $id: Now.ID['guest_booking_write_acl'],
    type: 'record',
    table: 'x_250585_india_hot_booking',
    operation: 'write',
    roles: [guest_user],
    condition: 'guest=javascript:gs.getUserID()^status!=completed^status!=cancelled',
    active: true,
    description: 'Guests can only modify their own non-completed bookings'
})

// Host booking access - hosts can read bookings for their properties
export const hostBookingReadACL = Acl({
    $id: Now.ID['host_booking_read_acl'],
    type: 'record',
    table: 'x_250585_india_hot_booking',
    operation: 'read',
    roles: [host_owner],
    condition: 'property.owner=javascript:gs.getUserID()',
    active: true,
    description: 'Hosts can read bookings for their properties'
})

// Payment security - only support agents and admins can see payment details
export const paymentReadACL = Acl({
    $id: Now.ID['payment_read_acl'],
    type: 'record',
    table: 'x_250585_india_hot_payment',
    operation: 'read',
    roles: [support_agent, admin],
    active: true,
    description: 'Only support agents and admins can read payment records'
})

// Review access - guests can only review their own bookings
export const reviewCreateACL = Acl({
    $id: Now.ID['review_create_acl'],
    type: 'record',
    table: 'x_250585_india_hot_review',
    operation: 'create',
    roles: [guest_user],
    condition: 'booking.guest=javascript:gs.getUserID()^booking.status=completed',
    active: true,
    description: 'Guests can only review completed bookings they made'
})

// User profile privacy - users can only see their own profiles
export const userProfileReadACL = Acl({
    $id: Now.ID['user_profile_read_acl'],
    type: 'record',
    table: 'x_250585_india_hot_user_profile',
    operation: 'read',
    roles: [guest_user, host_owner],
    condition: 'sys_id=javascript:gs.getUserID()',
    active: true,
    description: 'Users can only read their own profile information'
})

// Admin override for all tables
export const adminOverrideACL = Acl({
    $id: Now.ID['admin_override_acl'],
    type: 'record',
    table: 'x_250585_india_hot_booking',
    operation: 'read',
    roles: [admin],
    active: true,
    admin_overrides: true,
    description: 'Admin has full access to all booking records'
})