import React from 'react';

function StoreMap({ customerPos, productPos }) {
  const [custLat, custLng] = customerPos;
  const [prodLat, prodLng] = productPos;

  const distance = Math.sqrt(
    Math.pow(prodLat - custLat, 2) + Math.pow(prodLng - custLng, 2)
  );

  // Scale coordinates to canvas size
  const scaledLat = (lat) => (lat - 12.9305) * 100000;
  const scaledLng = (lng) => (lng - 80.2315) * 100000;

  const customerX = scaledLng(custLng);
  const customerY = scaledLat(custLat);
  const productX = scaledLng(prodLng);
  const productY = scaledLat(prodLat);

  const distanceMeters = (distance * 111139).toFixed(2); // Approx. meters

  return (
    <div
      style={{
        position: 'relative',
        width: '300px',
        height: '300px',
        // ✅ Removed backgroundImage
        backgroundColor: '#f0f8ff',
        border: '2px solid #90caf9',
        borderRadius: '12px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        marginTop: '20px',
        overflow: 'hidden',
      }}
    >
      {/* Dotted path line */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      >
        <line
          x1={customerX}
          y1={customerY}
          x2={productX}
          y2={productY}
          stroke="#0071CE"
          strokeWidth="2"
          strokeDasharray="4,4"
        />
      </svg>

      {/* Customer (blue) point */}
      <div
        style={{
          position: 'absolute',
          left: `${customerX}px`,
          top: `${customerY}px`,
          width: '20px',
          height: '20px',
          backgroundColor: '#0071CE',
          borderRadius: '50%',
          border: '2px solid white',
          transform: 'translate(-50%, -50%)',
        }}
        title="Customer"
      />

      {/* Product (yellow) point */}
      <div
        style={{
          position: 'absolute',
          left: `${productX}px`,
          top: `${productY}px`,
          width: '20px',
          height: '20px',
          backgroundColor: '#FFC220',
          borderRadius: '50%',
          border: '2px solid white',
          transform: 'translate(-50%, -50%)',
        }}
        title="Product"
      />

      {/* Distance label */}
      <div
        style={{
          position: 'absolute',
          top: '12px',
          left: '30%',
          transform: 'translateX(-50%)',
          backgroundColor: '#ffffffee',
          padding: '6px 12px',
          borderRadius: '10px',
          fontSize: '12px',
          fontWeight: '400',
          color: '#333',
          boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        🛒 You are <strong>{distanceMeters}</strong> meters from the product
      </div>
    </div>
  );
}

export default StoreMap;
