import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');
      
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        // On appelle la nouvelle route profile avec le token dans le Header
        const res = await axios.get('http://localhost:5000/auth/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUser(res.data);
      } catch (err) {
        console.error("Session expirée ou invalide");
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

  if (!user) return <div style={styles.loader}>Chargement...</div>;

  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <span style={styles.logo}>SmartSite</span>
        <button onClick={handleLogout} style={styles.logoutBtn}>Déconnexion</button>
      </nav>
      
      <div style={styles.content}>
        <h1 style={styles.welcome}>
          Bienvenue, <span style={styles.name}>{user.fullName}</span> ! 👋
        </h1>
        <p style={styles.email}>Connecté avec : {user.email}</p>
      </div>
    </div>
  );
};

const styles = {
  container: { height: '100vh', backgroundColor: '#f4f7fe', fontFamily: 'Arial' },
  navbar: { 
    display: 'flex', justifyContent: 'space-between', padding: '20px 50px', 
    backgroundColor: '#fff', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' 
  },
  logo: { fontSize: '24px', fontWeight: 'bold', color: '#5d5fef' },
  logoutBtn: { backgroundColor: '#ff4d4f', color: '#fff', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' },
  content: { display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '100px' },
  welcome: { fontSize: '40px', color: '#333' },
  name: { color: '#5d5fef' },
  email: { color: '#888', marginTop: '10px' },
  loader: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '20px' }
};

export default Dashboard;