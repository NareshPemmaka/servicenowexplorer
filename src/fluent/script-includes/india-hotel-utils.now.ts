import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

export const IndiaHotelUtils = ScriptInclude({
    $id: Now.ID['IndiaHotelUtils'],
    name: 'IndiaHotelUtils',
    script: Now.include('../../server/script-includes/india-hotel-utils.js'),
    description: 'Utility functions for India Hotel Booking application including validation, formatting, and booking logic',
    apiName: 'x_250585_india_hot.IndiaHotelUtils',
    callerAccess: 'tracking',
    clientCallable: true,
    mobileCallable: true,
    sandboxCallable: true,
    accessibleFrom: 'public',
    active: true
})