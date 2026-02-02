import React from 'react';
import ReactDOM from 'react-dom/client';

// Property Details App Component
function PropertyDetailsApp() {
  const [property, setProperty] = React.useState(null);
  const [roomTypes, setRoomTypes] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [selectedRoomType, setSelectedRoomType] = React.useState(null);
  const [bookingData, setBookingData] = React.useState({
    checkin: '',
    checkout: '',
    guests: 2,
    rooms: 1
  });

  // Get property ID from URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const propertyId = urlParams.get('property_id');

  React.useEffect(() => {
    if (propertyId) {
      loadPropertyDetails();
    }
  }, [propertyId]);

  const loadPropertyDetails = async () => {
    setLoading(true);
    try {
      // Load property details
      const propertyResponse = await fetch(`/api/now/table/x_250585_india_hot_property/${propertyId}?sysparm_display_value=all`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      if (!propertyResponse.ok) {
        throw new Error('Failed to load property details');
      }

      const propertyData = await propertyResponse.json();
      setProperty(propertyData.result);

      // Load room types for this property
      const roomTypesResponse = await fetch(`/api/now/table/x_250585_india_hot_room_type?property=${propertyId}&sysparm_display_value=all`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      if (roomTypesResponse.ok) {
        const roomTypesData = await roomTypesResponse.json();
        setRoomTypes(roomTypesData.result || []);
      }

    } catch (err) {
      setError('Failed to load property details. Please try again.');
      console.error('Property details error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = (roomType) => {
    setSelectedRoomType(roomType);
    // In a real implementation, this would open a booking modal or navigate to booking page
    alert(`Booking ${typeof roomType.name === 'object' ? roomType.name.display_value : roomType.name} room. This would open the booking flow.`);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
        <div>Loading property details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
        <div style={{ backgroundColor: '#fed7d7', color: '#c53030', padding: '15px', borderRadius: '6px' }}>
          {error}
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
        <div>Property not found.</div>
      </div>
    );
  }

  // Extract field values properly
  const name = typeof property.name === 'object' ? property.name.display_value : property.name;
  const type = typeof property.type === 'object' ? property.type.display_value : property.type;
  const addr1 = typeof property.addr1 === 'object' ? property.addr1.display_value : property.addr1;
  const city = typeof property.city === 'object' ? property.city.display_value : property.city;
  const state = typeof property.state === 'object' ? property.state.display_value : property.state;
  const rating = typeof property.rating_avg === 'object' ? property.rating_avg.display_value : property.rating_avg;
  const ratingCount = typeof property.rating_count === 'object' ? property.rating_count.display_value : property.rating_count;
  const amenities = property.amenities ? JSON.parse(property.amenities) : [];
  const images = property.images ? JSON.parse(property.images) : [];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      {/* Header */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ color: '#2c5282', marginBottom: '10px' }}>{name}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '10px' }}>
          <span style={{ color: '#666' }}>🏨 {type}</span>
          <span style={{ color: '#666' }}>📍 {addr1}, {city}, {state}</span>
          {rating && (
            <span style={{ color: '#666' }}>⭐ {rating}/5 ({ratingCount} reviews)</span>
          )}
        </div>
      </div>

      {/* Images */}
      {images.length > 0 && (
        <div style={{ marginBottom: '30px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '10px' }}>
            {images.slice(0, 4).map((image, index) => (
              <div
                key={index}
                style={{
                  height: '200px',
                  backgroundColor: '#f7fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#666'
                }}
              >
                📷 Property Image {index + 1}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Amenities */}
      {amenities.length > 0 && (
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px' }}>Amenities</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {amenities.map((amenity, index) => (
              <span
                key={index}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#e2e8f0',
                  borderRadius: '20px',
                  fontSize: '14px',
                  color: '#2d3748'
                }}
              >
                {amenity}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Room Types */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>Available Rooms</h3>
        {roomTypes.length === 0 ? (
          <div style={{ padding: '20px', backgroundColor: '#f7fafc', borderRadius: '8px', textAlign: 'center' }}>
            No room types configured for this property yet.
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '20px' }}>
            {roomTypes.map((roomType) => {
              const roomName = typeof roomType.name === 'object' ? roomType.name.display_value : roomType.name;
              const roomDescription = typeof roomType.description === 'object' ? roomType.description.display_value : roomType.description;
              const occupancy = typeof roomType.occupancy === 'object' ? roomType.occupancy.display_value : roomType.occupancy;
              const bedType = typeof roomType.bed_type === 'object' ? roomType.bed_type.display_value : roomType.bed_type;
              const basePrice = typeof roomType.base_price === 'object' ? roomType.base_price.display_value : roomType.base_price;
              const sysId = typeof roomType.sys_id === 'object' ? roomType.sys_id.value : roomType.sys_id;

              return (
                <div
                  key={sysId}
                  style={{
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '20px',
                    backgroundColor: 'white'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ marginBottom: '10px', color: '#2d3748' }}>{roomName}</h4>
                      {roomDescription && (
                        <p style={{ color: '#666', marginBottom: '15px' }}>{roomDescription}</p>
                      )}
                      <div style={{ display: 'flex', gap: '20px', marginBottom: '15px' }}>
                        <span style={{ color: '#666' }}>👥 Up to {occupancy} guests</span>
                        {bedType && <span style={{ color: '#666' }}>🛏️ {bedType} bed</span>}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2c5282', marginBottom: '10px' }}>
                        ₹{basePrice}/night
                      </div>
                      <button
                        onClick={() => handleBookNow(roomType)}
                        style={{
                          backgroundColor: '#3182ce',
                          color: 'white',
                          padding: '10px 20px',
                          borderRadius: '6px',
                          border: 'none',
                          fontWeight: 'bold',
                          cursor: 'pointer'
                        }}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Back Button */}
      <div style={{ textAlign: 'center' }}>
        <button
          onClick={() => window.history.back()}
          style={{
            backgroundColor: '#e2e8f0',
            color: '#2d3748',
            padding: '12px 24px',
            borderRadius: '6px',
            border: 'none',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          ← Back to Search
        </button>
      </div>
    </div>
  );
}

// Bootstrap the React application
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PropertyDetailsApp />
  </React.StrictMode>
);