import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import portalPage from '../../client/portal-booking.html'

export const india_booking_portal = UiPage({
    $id: Now.ID['india_booking_portal'], 
    endpoint: 'x_250585_india_hot_portal.do',
    description: 'India Hotel Booking Service Portal - Complete booking experience with search, results, and booking management',
    category: 'general',
    html: portalPage,
    direct: true
})