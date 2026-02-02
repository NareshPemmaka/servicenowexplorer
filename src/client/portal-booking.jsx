import React from 'react';
import ReactDOM from 'react-dom/client';
import './portal-booking.css';

// India Hotel Booking Service Portal App
function IndiaHotelPortalApp() {
  const [activeTab, setActiveTab] = React.useState('search');
  const [user, setUser] = React.useState(null);
  const [properties, setProperties] = React.useState([]);
  const [bookings, setBookings] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  // Search state
  const [searchData, setSearchData] = React.useState({
    city: '',
    checkin: '',
    checkout: '',
    guests: 2,
    rooms: 1
  });

  // Load user info and initial data
  React.useEffect(() => {
    loadUserInfo();
  }, []);

  const loadUserInfo = async () => {
    try {
      const response = await fetch('/api/now/table/sys_user?sysparm_query=sys_id=javascript:gs.getUserID()&sysparm_display_value=all', {
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (data.result && data.result.length > 0) {
          setUser(data.result[0]);
          loadUserBookings(data.result[0].sys_id.value);
        }
      }
    } catch (err) {
      console.error('Error loading user info:', err);
    }
  };

  const loadUserBookings = async (userId) => {
    try {
      const response = await fetch(`/api/now/table/x_250585_india_hot_booking?sysparm_query=guest=${userId}&sysparm_display_value=all&sysparm_limit=10`, {
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      if (response.ok) {
        const data = await response.json();
        setBookings(data.result || []);
      }
    } catch (err) {
      console.error('Error loading bookings:', err);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchData.city || !searchData.checkin || !searchData.checkout) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const searchParams = new URLSearchParams({
        sysparm_display_value: 'all',
        sysparm_limit: '20',
        city: searchData.city,
        status: 'active'
      });

      const response = await fetch(`/api/now/table/x_250585_india_hot_property?${searchParams.toString()}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      if (!response.ok) {
        throw new Error('Search failed');
      }

      const data = await response.json();
      setProperties(data.result || []);
      setActiveTab('results');
    } catch (err) {
      setError('Failed to search properties. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-IN');
  };

  const extractValue = (field) => {
    return typeof field === 'object' ? field.display_value : field;
  };

  const extractSysId = (field) => {
    return typeof field === 'object' ? field.value : field;
  };

  return (
    <div className="portal-container">
      {/* Header */}
      <header className="portal-header">
        <div className="header-content">
          <h1 className="portal-title">
            🏨 India Hotel Booking
          </h1>
          {user && (
            <div className="user-welcome">
              Welcome, {extractValue(user.first_name)} {extractValue(user.last_name)}!
            </div>
          )}
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="portal-nav">
        <div className="nav-tabs">
          <button 
            className={`nav-tab ${activeTab === 'search' ? 'active' : ''}`}
            onClick={() => setActiveTab('search')}
          >
            🔍 Search Hotels
          </button>
          <button 
            className={`nav-tab ${activeTab === 'results' ? 'active' : ''}`}
            onClick={() => setActiveTab('results')}
            disabled={properties.length === 0}
          >
            📍 Search Results ({properties.length})
          </button>
          <button 
            className={`nav-tab ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            📅 My Bookings ({bookings.length})
          </button>
        </div>
      </nav>

      {/* Content Area */}
      <main className="portal-main">
        {/* Error Display */}
        {error && (
          <div className="error-banner">
            ⚠️ {error}
          </div>
        )}

        {/* Search Tab */}
        {activeTab === 'search' && (
          <div className="search-section">
            <div className="search-hero">
              <h2>Find Your Perfect Stay in India</h2>
              <p>Discover hotels, homestays, and resorts across the country</p>
            </div>

            <form className="search-form" onSubmit={handleSearch}>
              <div className="search-grid">
                <div className="form-group">
                  <label>🏙️ City / Destination</label>
                  <input
                    type="text"
                    value={searchData.city}
                    onChange={(e) => setSearchData(prev => ({ ...prev, city: e.target.value }))}
                    placeholder="Mumbai, Delhi, Bangalore..."
                    required
                  />
                </div>

                <div className="form-group">
                  <label>📅 Check-in</label>
                  <input
                    type="date"
                    value={searchData.checkin}
                    onChange={(e) => setSearchData(prev => ({ ...prev, checkin: e.target.value }))}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>📅 Check-out</label>
                  <input
                    type="date"
                    value={searchData.checkout}
                    onChange={(e) => setSearchData(prev => ({ ...prev, checkout: e.target.value }))}
                    min={searchData.checkin || new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>👥 Guests</label>
                  <select
                    value={searchData.guests}
                    onChange={(e) => setSearchData(prev => ({ ...prev, guests: parseInt(e.target.value) }))}
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>🏠 Rooms</label>
                  <select
                    value={searchData.rooms}
                    onChange={(e) => setSearchData(prev => ({ ...prev, rooms: parseInt(e.target.value) }))}
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num} Room{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button 
                type="submit" 
                className="search-button"
                disabled={loading}
              >
                {loading ? '🔄 Searching...' : '🔍 Search Hotels'}
              </button>
            </form>
          </div>
        )}

        {/* Search Results Tab */}
        {activeTab === 'results' && (
          <div className="results-section">
            <h2>Hotels in {searchData.city}</h2>
            <p>{searchData.checkin} - {searchData.checkout} • {searchData.guests} guests • {searchData.rooms} room(s)</p>

            {properties.length === 0 ? (
              <div className="no-results">
                <h3>No properties found</h3>
                <p>Try searching for a different city or adjusting your dates.</p>
                <button onClick={() => setActiveTab('search')}>
                  🔄 Search Again
                </button>
              </div>
            ) : (
              <div className="properties-grid">
                {properties.map((property) => {
                  const name = extractValue(property.name);
                  const type = extractValue(property.type);
                  const city = extractValue(property.city);
                  const state = extractValue(property.state);
                  const addr1 = extractValue(property.addr1);
                  const rating = extractValue(property.rating_avg);
                  const ratingCount = extractValue(property.rating_count);
                  const sysId = extractSysId(property.sys_id);

                  return (
                    <div key={sysId} className="property-card">
                      <div className="property-image">
                        🏨
                      </div>
                      <div className="property-info">
                        <h3>{name}</h3>
                        <p className="property-type">🏨 {type}</p>
                        <p className="property-location">📍 {addr1}, {city}, {state}</p>
                        {rating && (
                          <div className="property-rating">
                            ⭐ {rating}/5 ({ratingCount} reviews)
                          </div>
                        )}
                        <div className="property-actions">
                          <button className="book-button">
                            📅 Book Now
                          </button>
                          <button className="details-button">
                            ℹ️ View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* My Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="bookings-section">
            <h2>My Bookings</h2>

            {bookings.length === 0 ? (
              <div className="no-bookings">
                <h3>No bookings yet</h3>
                <p>Start exploring and book your first stay!</p>
                <button onClick={() => setActiveTab('search')}>
                  🔍 Search Hotels
                </button>
              </div>
            ) : (
              <div className="bookings-list">
                {bookings.map((booking) => {
                  const bookingNo = extractValue(booking.booking_no);
                  const propertyName = extractValue(booking.property);
                  const checkin = extractValue(booking.checkin);
                  const checkout = extractValue(booking.checkout);
                  const status = extractValue(booking.status);
                  const total = extractValue(booking.total);
                  const guests = extractValue(booking.guests);
                  const sysId = extractSysId(booking.sys_id);

                  return (
                    <div key={sysId} className="booking-card">
                      <div className="booking-header">
                        <h3>{bookingNo}</h3>
                        <span className={`booking-status status-${status}`}>
                          {status}
                        </span>
                      </div>
                      <div className="booking-details">
                        <p><strong>🏨 Property:</strong> {propertyName}</p>
                        <p><strong>📅 Stay:</strong> {formatDate(checkin)} - {formatDate(checkout)}</p>
                        <p><strong>👥 Guests:</strong> {guests}</p>
                        <p><strong>💰 Total:</strong> ₹{total}</p>
                      </div>
                      <div className="booking-actions">
                        <button className="view-button">
                          👁️ View Details
                        </button>
                        {status === 'confirmed' && (
                          <button className="modify-button">
                            ✏️ Modify
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="portal-footer">
        <div className="footer-content">
          <p>© 2024 India Hotel Booking - Your trusted travel companion across India</p>
          <div className="footer-links">
            <a href="#help">Help & Support</a>
            <a href="#terms">Terms of Service</a>
            <a href="#privacy">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Bootstrap the React application
ReactDOM.createRoot(document.getElementById('portal-root')).render(
  <React.StrictMode>
    <IndiaHotelPortalApp />
  </React.StrictMode>
);