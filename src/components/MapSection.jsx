import React from 'react';

const MapSection = () => {
  // Exact address URL-encoded with the postal code 44600
  const mapSourceUrl = "https://maps.google.com/maps?q=New%20Baneshwor,%20Kathmandu%2044600,%20Nepal&t=&z=16&ie=UTF8&iwloc=&output=embed";

  return (
    <div style={{ width: '100%', height: '450px', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <iframe
        title="New Baneshwor Location Map"
        src={mapSourceUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
};

export default MapSection;