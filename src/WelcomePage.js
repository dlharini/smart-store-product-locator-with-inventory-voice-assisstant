import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function WelcomePage() {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');

  const handleYesClick = () => {
    setMessage(' Thank you for your confirmation ');
    setTimeout(() => {
      navigate('/product-voice-search');
    }, 2000);
  };

  const handleNoClick = () => {
    setMessage('S Okay, you chose not to go to the store.');
  };

  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        backgroundColor: '#F5F5F5',
        fontFamily: 'Segoe UI, sans-serif',
        overflow: 'hidden'
      }}
    >
      {/* Walmart Background Image */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'url("/images/walmartt.JPEG")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.6,
          zIndex: 0
        }}
      />

      {/* Foreground Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          height: '100vh',
        }}
      >
        {/* Welcome Text at Top Over Logo */}
        <div
          style={{
            position: 'absolute',
            top: '0%',
            width: '100%',
            textAlign: 'center',
          }}
        >
          <h1 style={{ fontSize: '70px', color: '#0071CE', fontWeight: 'bold' }}>
            Welcome <span style={{ color: '#FFC220' }}>to</span>
          </h1>
        </div>

        {/* Location Question Over Store Entrance */}
        <div
          style={{
            position: 'absolute',
            top: '55%',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <h3
            style={{
              color: '#1E2A32',
              fontSize: '24px',
              backgroundColor: '#ffffffdd',
              padding: '16px 28px',
              borderRadius: '8px',
              fontWeight: 'bold'
            }}
          >
            Are you at the Bentonville Store?
          </h3>
        </div>

        {/* Buttons at Bottom (below the doors) */}
        <div
          style={{
            position: 'absolute',
            bottom: '6%',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            gap: '20px'
          }}
        >
          <button
            onClick={handleYesClick}
            style={{
              backgroundColor: '#0071CE',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '12px 24px',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            Yes
          </button>
          <button
            onClick={handleNoClick}
            style={{
              backgroundColor: '#FFC220',
              color: '#1E2A32',
              border: 'none',
              borderRadius: '6px',
              padding: '12px 24px',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            No
          </button>
        </div>

        {/* Confirmation Message */}
        {message && (
          <div
            style={{
              position: 'absolute',
              bottom: '2%',
              width: '100%',
              textAlign: 'center',
            }}
          >
            <p style={{ fontSize: '18px', color: '#333' }}>{message}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default WelcomePage;
