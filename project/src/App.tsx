import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import HomePage from './pages/HomePage';
import DestinationsPage from './pages/DestinationsPage';
import DestinationDetailPage from './pages/DestinationDetailPage';
import ChatbotPage from './pages/ChatbotPage';
import EcoTravelPage from './pages/EcoTravelPage';
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/destinations/:id" element={<DestinationDetailPage />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
          <Route path="/eco-travel" element={<EcoTravelPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;