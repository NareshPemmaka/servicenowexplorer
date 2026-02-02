import React from 'react';
import ReactDOM from 'react-dom/client';

// Property Search App Component
function PropertySearchApp() {
  const [searchData, setSearchData] = React.useState({
    city: '',
    checkin: '',
    checkout: '',
    guests: 2,
    rooms: 1
  });

  const [filters, setFilters] = React.useState({
    minPrice: '',
    maxPrice: '',
    propertyType: '',
    amenities: [],
    rating: ''
  });

  const [properties, setProperties] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchData.city || !searchData.checkin || !searchData.checkout) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Build search parameters
      const searchParams = new URLSearchParams({
        sysparm_display_value: 'all',
        sysparm_limit: '20',
        city: searchData.city
      });

      // Add filters if present
      if (filters.propertyType) {
        searchParams.set('type', filters.propertyType);
      }

      const response = await fetch(`/api/now/table/x_250585_india_hot_property?${searchParams.toString()}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      if (!response.ok) {
        throw new Error('Search request failed');
      }

      const data = await response.json();
      setProperties(data.result || []);
    } catch (err) {
      setError('Failed to search properties. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({ ...prev, [field]: value }));
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#2c5282', marginBottom: '30px' }}>
        🏨 India Hotel Booking
      </h1>

      {/* Search Form */}
      <div style={{ backgroundColor: '#f7fafc', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
        <form onSubmit={handleSearch}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '15px' }}>
            <div>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>
                City / Area *
              </label>
              <input
                type="text"
                value={searchData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                placeholder="Enter city name"
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>
                Check-in Date *
              </label>
              <input
                type="date"
                value={searchData.checkin}
                onChange={(e) => handleInputChange('checkin', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>
                Check-out Date *
              </label>
              <input
                type="date"
                value={searchData.checkout}
                onChange={(e) => handleInputChange('checkout', e.target.value)}
                min={searchData.checkin || new Date().toISOString().split('T')[0]}
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>
                Guests
              </label>
              <select
                value={searchData.guests}
                onChange={(e) => handleInputChange('guests', parseInt(e.target.value))}
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>
                Rooms
              </label>
              <select
                value={searchData.rooms}
                onChange={(e) => handleInputChange('rooms', parseInt(e.target.value))}
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
              >
                {[1, 2, 3, 4, 5].map(num => (
                  <option key={num} value={num}>{num} Room{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Filters */}
          <details style={{ marginBottom: '15px' }}>
            <summary style={{ fontWeight: 'bold', cursor: 'pointer', padding: '10px 0' }}>
              Advanced Filters
            </summary>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '10px' }}>
              <div>
                <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>
                  Property Type
                </label>
                <select
                  value={filters.propertyType}
                  onChange={(e) => handleFilterChange('propertyType', e.target.value)}
                  style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
                >
                  <option value="">Any Type</option>
                  <option value="hotel">Hotel</option>
                  <option value="homestay">Homestay</option>
                  <option value="resort">Resort</option>
                  <option value="guesthouse">Guest House</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>
                  Min Price (₹)
                </label>
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  placeholder="Min price"
                  style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>
                  Max Price (₹)
                </label>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  placeholder="Max price"
                  style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
                />
              </div>
            </div>
          </details>

          <button
            type="submit"
            disabled={loading}
            style={{
              backgroundColor: '#3182ce',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '6px',
              border: 'none',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1
            }}
          >
            {loading ? 'Searching...' : '🔍 Search Properties'}
          </button>
        </form>
      </div>

      {/* Error Display */}
      {error && (
        <div style={{ backgroundColor: '#fed7d7', color: '#c53030', padding: '15px', borderRadius: '6px', marginBottom: '20px' }}>
          {error}
        </div>
      )}

      {/* Results */}
      <div>
        <h2 style={{ marginBottom: '20px' }}>
          {properties.length > 0 ? `Found ${properties.length} Properties` : 'No Properties Found'}
        </h2>

        {properties.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
            {properties.map((property) => {
              // Extract values properly handling ServiceNow's object format
              const name = typeof property.name === 'object' ? property.name.display_value : property.name;
              const type = typeof property.type === 'object' ? property.type.display_value : property.type;
              const city = typeof property.city === 'object' ? property.city.display_value : property.city;
              const state = typeof property.state === 'object' ? property.state.display_value : property.state;
              const status = typeof property.status === 'object' ? property.status.display_value : property.status;
              const rating = typeof property.rating_avg === 'object' ? property.rating_avg.display_value : property.rating_avg;
              const sysId = typeof property.sys_id === 'object' ? property.sys_id.value : property.sys_id;

              return (
                <div
                  key={sysId}
                  style={{
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '20px',
                    backgroundColor: 'white',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}
                >
                  <h3 style={{ color: '#2d3748', marginBottom: '10px' }}>
                    {name}
                  </h3>
                  <div style={{ color: '#666', marginBottom: '5px' }}>
                    📍 {city}, {state}
                  </div>
                  <div style={{ color: '#666', marginBottom: '5px' }}>
                    🏨 {type}
                  </div>
                  {rating && (
                    <div style={{ color: '#666', marginBottom: '10px' }}>
                      ⭐ {rating}/5
                    </div>
                  )}
                  <div style={{ 
                    padding: '4px 8px', 
                    backgroundColor: status === 'active' ? '#c6f6d5' : '#fed7d7',
                    color: status === 'active' ? '#276749' : '#c53030',
                    borderRadius: '4px',
                    display: 'inline-block',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    {status}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// Bootstrap the React application
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PropertySearchApp />
  </React.StrictMode>
);