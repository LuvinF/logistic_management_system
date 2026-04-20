import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import TrackingPage from './pages/TrackingPage';
import ShipmentsPage from './pages/ShipmentsPage';
import BookShipmentPage from './pages/BookShipmentPage';
import ContactsPage from './pages/ContactsPage';

function App() {
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={isAuthenticated ? <DashboardPage /> : <Navigate to="/dashboard" />}
        />
        <Route
          path="/shipments"
          element={isAuthenticated ? <ShipmentsPage /> : <Navigate to="/shipments" />}
        />
        <Route
          path="/book-shipment"
          element={isAuthenticated ? <BookShipmentPage /> : <Navigate to="/book-shipments" />}
        />
        <Route
          path="/contacts"
          element={isAuthenticated ? <ContactsPage /> : <Navigate to="/contacts" />}
        />
        <Route path="/tracking" element={<TrackingPage />} />
        <Route path="/tracking/:tracking_number" element={<TrackingPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;