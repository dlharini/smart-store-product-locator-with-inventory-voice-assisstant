import React, { useState } from 'react';
import StoreMap from './StoreMap';

function ProductVoiceSearch() {
  const [inputValue, setInputValue] = useState('');
  const [productInfo, setProductInfo] = useState('');
  const [stockQuantity, setStockQuantity] = useState(null);
  const [productName, setProductName] = useState('');
  const [showMap, setShowMap] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const customerPos = [12.9312, 80.2323];
  const productPos = [12.9315, 80.2325];

  const speak = (message) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(message);
      utterance.lang = 'en-IN';
      speechSynthesis.speak(utterance);
    }
  };

  const handleSearch = (name) => {
    const lowerName = name.toLowerCase();
    setProductName(lowerName);

    // ✅ FIXED: backticks added
    fetch(`http://localhost:3009/products/${name}`)
      .then((res) => res.json())
      .then((data) => {
        setProductInfo('');
        const quantity = data.data?.quantity ?? null;
        setStockQuantity(quantity);

        if (quantity !== null && quantity <= 5) {
          setShowPopup(true);
          setTimeout(() => setShowPopup(false), 5000); // Show popup for 5 seconds
        }

        if (data.message) {
          setProductInfo(data.message);
          speak(data.message);
        } else if (data.data?.name && data.data?.category && data.data?.color) {
          // ✅ FIXED: backticks and wrapping the string correctly
          const msg = `Yes! ${data.data.name} is available in category '${data.data.category}', color '${data.data.color}', quantity '${data.data.quantity}', located at Rack ${data.data.location.rack}, Row ${data.data.location.row}, Column ${data.data.location.column}.`;
          setProductInfo(msg);
          speak(msg);
        } else {
          const notFoundMsg = 'Product not found';
          setProductInfo(notFoundMsg);
          speak(notFoundMsg);
        }
      });
  };

  const handleVoiceInput = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.start();

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setInputValue(spokenText);
      handleSearch(spokenText);
    };

    recognition.onerror = () => {
      const errMsg = 'Voice input error. Try again.';
      setProductInfo(errMsg);
      speak(errMsg);
    };
  };

  return (
    <div
      style={{
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px',
        fontFamily: 'Segoe UI, sans-serif',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          padding: '30px',
          borderRadius: '12px',
          maxWidth: '720px',
          width: '100%',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          textAlign: 'center',
        }}
      >
        <h1 style={{ color: '#0071CE', marginBottom: '10px' }}>🛍 Product Voice Search</h1>
        <p style={{ color: '#333', fontSize: '16px', marginBottom: '30px' }}>
          Type or speak the product name to find its location in Walmart.
        </p>

        <div
          style={{
            
            display: 'flex',
            justifyContent: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            marginBottom: '20px',
          }}
        >
          <input
            type="text"
            value={inputValue}
            placeholder="Enter or speak product name"
            onChange={(e) => setInputValue(e.target.value)}
            style={{
              padding: '12px 16px',
              fontSize: '16px',
              borderRadius: '6px',
              border: '1px solid #ccc',
              width: '280px',
              outline: 'none',
            }}
          />
          <button
            onClick={() => handleSearch(inputValue)}
            style={{
              backgroundColor: '#0071CE',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '12px 20px',
              fontSize: '16px',
              cursor: 'pointer',
            }}
          >
            Search
          </button>
          <button
            onClick={handleVoiceInput}
            style={{
              backgroundColor: '#FFC220',
              color: '#1E2A32',
              border: 'none',
              borderRadius: '6px',
              padding: '12px 20px',
              fontSize: '16px',
              cursor: 'pointer',
            }}
          >
            🎤 Speak
          </button>
        </div>

        {/* 🧾 Product Info */}
        {productInfo && (
          <>
            <div
              style={{
                backgroundColor: '#F0F0F0',
                padding: '20px',
                borderRadius: '8px',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
                marginBottom: '10px',
              }}
            >
              <p style={{ fontSize: '18px', color: '#333' }}>{productInfo}</p>
            </div>

            {/* 🎞 Show animated GIF based on productName */}
            {productName === 'sugar' && (
              <img
                src="https://healthmatters.nyp.org/wp-content/uploads/2019/01/sugar-animation-thumbnail.gif"
                alt="Sugar Animation"
                style={{
                  width: '100%',
                  maxWidth: '600px',
                  marginTop: '30px',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                }}
              />
            )}

            {productName === 'salt' && (
              <img
                src="https://www.mortonsalt.com/wp-content/uploads/pinch-small.gif"
                alt="Salt Animation"
                style={{
                  width: '100%',
                  maxWidth: '600px',
                  marginTop: '30px',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                }}
              />
            )}
          </>
        )}

        {/* 📦 Quantity Info */}
        {stockQuantity !== null && (
          <div
            style={{
              backgroundColor: '#fff8e1',
              color: '#664d03',
              padding: '10px 16px',
              borderRadius: '8px',
              fontWeight: 'bold',
              marginBottom: '10px',
              fontSize: '16px',
            }}
          >
            🧾 Quantity Left: Only {stockQuantity} {productName} left in stock.
          </div>
        )}

        {/* 🚨 Low Stock Warning */}
        {stockQuantity !== null && stockQuantity <= 5 && (
          <div
            style={{
              backgroundColor: '#ffdddd',
              color: '#b30000',
              padding: '10px 16px',
              borderRadius: '8px',
              fontWeight: 'bold',
              marginTop: '10px',
            }}
          >
            🚨 Low Stock Warning: Immediate action required!
          </div>
        )}

        {/* 📢 Notification Popup */}
        {showPopup && (
          <div
            style={{
              position: 'fixed',
              top: '20px',
              right: '20px',
              backgroundColor: '#007bff',
              color: 'white',
              padding: '12px 20px',
              borderRadius: '6px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              zIndex: 1000,
              fontWeight: 'bold',
              fontSize: '16px',
            }}
          >
            📢 Notification delivered to Store Assistant
          </div>
        )}

        {/* 🗺 Show Map Button */}
        <button
          onClick={() => setShowMap(true)}
          style={{
            backgroundColor: '#34A853',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            padding: '12px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            marginTop: '10px',
          }}
        >
          🗺 Show Location on Map
        </button>

        {showMap && (
          <div
            style={{
              position: 'relative',
              marginTop: '80px',
              width: '100vw',
              height: '400px',
              boxSizing: 'border-box',
            }}
          >
            <StoreMap customerPos={customerPos} productPos={productPos} />
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductVoiceSearch;
