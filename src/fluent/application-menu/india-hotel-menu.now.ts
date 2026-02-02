import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'

// Application Menu Category with India-themed styling
export const indiaHotelCategory = Record({
    $id: Now.ID['india_hotel_category'],
    table: 'sys_app_category',
    data: {
        name: 'india_hotel_booking',
        style: 'border-color: #ff9933; background-color: #fff3e6; color: #cc6600;', // India saffron theme
    }
})

// Main Application Menu
export const indiaHotelBookingMenu = ApplicationMenu({
    $id: Now.ID['india_hotel_booking_menu'],
    title: '🏨 India Hotel Booking',
    hint: 'Complete hotel booking platform for Indian users',
    description: 'Search, book, and manage hotel stays across India with integrated payment and review systems',
    category: indiaHotelCategory,
    active: true,
    order: 10
})

// Service Portal Section
export const servicePortalSection = Record({
    $id: Now.ID['service_portal_separator'],
    table: 'sys_app_module',
    data: {
        title: '🌐 Service Portal',
        application: indiaHotelBookingMenu.$id,
        link_type: 'SEPARATOR',
        active: true,
        order: 50
    }
})

export const bookingPortalModule = Record({
    $id: Now.ID['booking_portal_module'],
    table: 'sys_app_module',
    data: {
        title: '🏨 India Booking Portal',
        application: indiaHotelBookingMenu.$id,
        link_type: 'DIRECT',
        query: 'x_250585_india_hot_portal.do',
        hint: 'Complete booking experience - Search, book, and manage your stays',
        active: true,
        order: 60
    }
})

// Guest Services Section
export const guestServicesSection = Record({
    $id: Now.ID['guest_services_separator'],
    table: 'sys_app_module',
    data: {
        title: '👤 Guest Services',
        application: indiaHotelBookingMenu.$id,
        link_type: 'SEPARATOR',
        active: true,
        order: 100
    }
})

export const propertySearchModule = Record({
    $id: Now.ID['property_search_module'],
    table: 'sys_app_module', 
    data: {
        title: '🔍 Search Properties',
        application: indiaHotelBookingMenu.$id,
        link_type: 'DIRECT',
        query: 'x_250585_india_hot_search.do',
        hint: 'Search and discover hotels across India',
        active: true,
        order: 110
    }
})

export const myBookingsModule = Record({
    $id: Now.ID['my_bookings_module'],
    table: 'sys_app_module',
    data: {
        title: '📅 My Bookings',
        application: indiaHotelBookingMenu.$id,
        link_type: 'LIST',
        name: 'x_250585_india_hot_booking',
        filter: 'guest=javascript:gs.getUserID()',
        hint: 'View and manage your hotel bookings',
        active: true,
        order: 120
    }
})

export const savedPropertiesModule = Record({
    $id: Now.ID['saved_properties_module'],
    table: 'sys_app_module',
    data: {
        title: '❤️ Saved Properties', 
        application: indiaHotelBookingMenu.$id,
        link_type: 'LIST',
        name: 'x_250585_india_hot_property',
        hint: 'Your wishlist of favorite properties',
        active: true,
        order: 130
    }
})

export const myReviewsModule = Record({
    $id: Now.ID['my_reviews_module'],
    table: 'sys_app_module',
    data: {
        title: '⭐ My Reviews',
        application: indiaHotelBookingMenu.$id,
        link_type: 'LIST',
        name: 'x_250585_india_hot_review',
        filter: 'guest=javascript:gs.getUserID()',
        hint: 'Reviews you have written',
        active: true,
        order: 140
    }
})

// Host Management Section
export const hostManagementSection = Record({
    $id: Now.ID['host_management_separator'],
    table: 'sys_app_module',
    data: {
        title: '🏠 Host Management',
        application: indiaHotelBookingMenu.$id,
        link_type: 'SEPARATOR',
        active: true,
        order: 200
    }
})

export const myPropertiesModule = Record({
    $id: Now.ID['my_properties_module'],
    table: 'sys_app_module',
    data: {
        title: '🏨 My Properties',
        application: indiaHotelBookingMenu.$id,
        link_type: 'LIST',
        name: 'x_250585_india_hot_property',
        filter: 'owner=javascript:gs.getUserID()',
        hint: 'Manage your properties and listings',
        active: true,
        order: 210
    }
})

export const roomTypesModule = Record({
    $id: Now.ID['room_types_module'],
    table: 'sys_app_module',
    data: {
        title: '🛏️ Room Types',
        application: indiaHotelBookingMenu.$id,
        link_type: 'LIST',
        name: 'x_250585_india_hot_room_type',
        hint: 'Configure room types and amenities',
        active: true,
        order: 220
    }
})

export const ratePlansModule = Record({
    $id: Now.ID['rate_plans_module'],
    table: 'sys_app_module',
    data: {
        title: '💰 Rate Plans',
        application: indiaHotelBookingMenu.$id,
        link_type: 'LIST',
        name: 'x_250585_india_hot_rate_plan',
        hint: 'Manage pricing and availability',
        active: true,
        order: 230
    }
})

export const hostBookingsModule = Record({
    $id: Now.ID['host_bookings_module'],
    table: 'sys_app_module',
    data: {
        title: '📋 Guest Bookings',
        application: indiaHotelBookingMenu.$id,
        link_type: 'LIST',
        name: 'x_250585_india_hot_booking',
        filter: 'property.owner=javascript:gs.getUserID()',
        hint: 'Bookings for your properties',
        active: true,
        order: 240
    }
})

// Support & Admin Section
export const supportAdminSection = Record({
    $id: Now.ID['support_admin_separator'],
    table: 'sys_app_module',
    data: {
        title: '🛠️ Support & Administration',
        application: indiaHotelBookingMenu.$id,
        link_type: 'SEPARATOR',
        active: true,
        order: 300
    }
})

export const allBookingsModule = Record({
    $id: Now.ID['all_bookings_module'],
    table: 'sys_app_module',
    data: {
        title: '📊 All Bookings',
        application: indiaHotelBookingMenu.$id,
        link_type: 'LIST',
        name: 'x_250585_india_hot_booking',
        hint: 'View all system bookings',
        active: true,
        order: 310
    }
})

export const paymentsModule = Record({
    $id: Now.ID['payments_module'],
    table: 'sys_app_module',
    data: {
        title: '💳 Payments',
        application: indiaHotelBookingMenu.$id,
        link_type: 'LIST',
        name: 'x_250585_india_hot_payment',
        hint: 'Payment transactions and reconciliation',
        active: true,
        order: 320
    }
})

export const allPropertiesModule = Record({
    $id: Now.ID['all_properties_module'],
    table: 'sys_app_module',
    data: {
        title: '🏘️ All Properties',
        application: indiaHotelBookingMenu.$id,
        link_type: 'LIST',
        name: 'x_250585_india_hot_property',
        hint: 'Manage all properties in the system',
        active: true,
        order: 330
    }
})

export const allReviewsModule = Record({
    $id: Now.ID['all_reviews_module'],
    table: 'sys_app_module',
    data: {
        title: '📝 All Reviews',
        application: indiaHotelBookingMenu.$id,
        link_type: 'LIST',
        name: 'x_250585_india_hot_review',
        hint: 'Moderate and manage all reviews',
        active: true,
        order: 340
    }
})

// Configuration Section (Admin Only)
export const configurationSection = Record({
    $id: Now.ID['configuration_separator'],
    table: 'sys_app_module',
    data: {
        title: '⚙️ Configuration',
        application: indiaHotelBookingMenu.$id,
        link_type: 'SEPARATOR',
        active: true,
        order: 400
    }
})

export const policiesModule = Record({
    $id: Now.ID['policies_module'],
    table: 'sys_app_module',
    data: {
        title: '📋 Policies',
        application: indiaHotelBookingMenu.$id,
        link_type: 'LIST',
        name: 'x_250585_india_hot_policy',
        hint: 'Cancellation and modification policies',
        active: true,
        order: 410
    }
})

export const userProfilesModule = Record({
    $id: Now.ID['user_profiles_module'],
    table: 'sys_app_module',
    data: {
        title: '👥 User Profiles',
        application: indiaHotelBookingMenu.$id,
        link_type: 'LIST',
        name: 'x_250585_india_hot_user_profile',
        hint: 'Extended user profile information',
        active: true,
        order: 420
    }
})