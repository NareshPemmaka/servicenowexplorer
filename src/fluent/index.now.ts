import '@servicenow/sdk/global'

// Import all roles
import './roles/ihb-roles.now'

// Import all properties
import './properties/ihb-properties.now'

// Import all tables
import './tables/ihb-user-profile.now'
import './tables/ihb-policy.now'
import './tables/ihb-property.now'
import './tables/ihb-room-type.now'
import './tables/ihb-rate-plan.now'
import './tables/ihb-booking.now'
import './tables/ihb-payment.now'
import './tables/ihb-review.now'

// Import script includes
import './script-includes/india-hotel-utils.now'

// Import business rules
import './business-rules/booking-validation.now'

// Import ACLs
import './acls/data-security.now'

// Import Application Menu
import './application-menu/india-hotel-menu.now'

// Import UI Pages
import './ui-pages/property-search.now'
import './ui-pages/india-booking-portal.now'

// Import ATF Tests
import './atf-tests/property-search-api.now'

// Import sample records
import './records/sample-data.now'