import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Layout from '../layouts/Layout'; // adapte le chemin

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) { navigate('/login'); return; }
      try {
        const res = await axios.get('http://localhost:5000/auth/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch {
        localStorage.removeItem('token');
        navigate('/login');
      }
    };
    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (!user) return (
    <div style={s.loader}>
      <div style={s.spinner} />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  );

  return (
    <Layout user={user} onLogout={handleLogout}>
      <style>{`@keyframes fadeIn { from{opacity:0} to{opacity:1} }`}</style>

      <div style={s.welcomeCard}>
        <div style={s.welcomeEmoji}>🏗️</div>
        <h1 style={s.welcomeTitle}>
          Bienvenue, <span style={s.welcomeName}>{user.fullName.split(' ')[0]}</span> !
        </h1>
        <p style={s.welcomeSub}>
          Tableau de bord SmartSite — suivi de chantier intelligent
        </p>
      </div>
    </Layout>
  );
};

const s = {
  loader: {
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    height: '100vh', backgroundColor: '#f0f4fb',
  },
  spinner: {
    width: '40px', height: '40px',
    border: '3px solid #e0e0e0', borderTopColor: '#132849',
    borderRadius: '50%', animation: 'spin 0.9s linear infinite',
  },
  welcomeCard:  { textAlign:'center', animation:'fadeIn 0.5s ease', marginTop:'80px' },
  welcomeEmoji: { fontSize:'64px', marginBottom:'16px' },
  welcomeTitle: { fontSize:'36px', fontWeight:'700', color:'#1a1a2e', margin:'0 0 12px' },
  welcomeName:  { color:'#132849' },
  welcomeSub:   { fontSize:'15px', color:'#888' },
};

export default Dashboard;