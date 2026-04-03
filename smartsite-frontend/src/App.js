import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Auth/Login'; // Vérifie ton nom de fichier
import Dashboard from './components/Dasboard/Dashboard';
import Register from './components/Auth/Register';
import ResetPassword from './components/Auth/ResetPassword';
import EditProfile from './components/Auth/EditProfile';

const App = () => {
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <BrowserRouter>
      <Routes>
        {/* Redirection automatique selon l'état de connexion */}
        <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
        
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<EditProfile />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        
        {/* Protection de la route Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;