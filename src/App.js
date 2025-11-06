// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'leaflet/dist/leaflet.css'; // ✅ Import Leaflet styles globally

import WelcomePage from './WelcomePage';
import ProductVoiceSearch from './components/ProductVoiceSearch';
import StoreMap from './components/StoreMap';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/product-voice-search" element={<ProductVoiceSearch />} />
        <Route path="/store-map" element={<StoreMap />} />
      </Routes>
    </Router>
  );
}

export default App;
