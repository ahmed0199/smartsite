import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

/**
 * Layout principal — à utiliser dans toutes les pages.
 *
 * Usage :
 *   <Layout user={user} onLogout={handleLogout}>
 *     <VotreContenu />
 *   </Layout>
 *
 * Props :
 *   user      : objet { fullName, email, profileImage? }
 *   onLogout  : fonction appelée lors de la déconnexion
 *   children  : contenu de la page
 */
const Layout = ({ children, user, onLogout }) => {
  return (
    <div style={s.root}>
      {/* Navbar en haut, toute la largeur */}
      <Navbar user={user} onLogout={onLogout} />

      {/* Corps : sidebar + contenu */}
      <div style={s.body}>
        <Sidebar />
        <main style={s.main}>
          {children}
        </main>
      </div>
    </div>
  );
};

const s = {
  root: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: '#f0f4fb',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  body: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
  main: {
    flex: 1,
    padding: '32px 40px',
    overflowY: 'auto',
  },
};

export default Layout;