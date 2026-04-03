import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const initials = user?.fullName
    ? user.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <>
      <style>{`
        @keyframes dropIn { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
        .dd-item:hover    { background-color:#f4f6fb !important; }
        .dd-logout:hover  { background-color:#fef2f2 !important; color:#dc2626 !important; }
        .avatar-btn:hover .avatar-overlay { opacity:1 !important; }
        .nav-logo-link:hover { opacity:0.85; }
      `}</style>

      <nav style={s.navbar}>
        {/* Logo */}
        <div style={s.navLeft}>
          <div style={s.logo}>Smartsite</div>
        </div>

        {/* Right */}
        <div style={s.navRight}>
          <div style={s.userInfo}>
            <div style={s.userName}>{user?.fullName ?? '—'}</div>
            <div style={s.userEmail}>{user?.email ?? ''}</div>
          </div>

          {/* Avatar + Dropdown */}
          <div ref={dropdownRef} style={s.avatarWrapper}>
            <button
              className="avatar-btn"
              onClick={() => setShowDropdown(v => !v)}
              style={s.avatarBtn}
            >
              {user?.profileImage ? (
                <img src={user.profileImage} alt="avatar" style={s.avatarImg} />
              ) : (
                <div style={s.avatarInitials}>{initials}</div>
              )}
              <div className="avatar-overlay" style={s.avatarOverlay}>✏️</div>
              <div style={s.onlineDot} />
            </button>

            {showDropdown && (
              <div style={s.dropdown}>
                {/* Header */}
                <div style={s.dropHeader}>
                  <div style={s.dropAvatar}>
                    {user?.profileImage ? (
                      <img src={user.profileImage} alt="avatar"
                        style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                    ) : (
                      <span style={{ fontSize:'15px', fontWeight:'800', color:'#FACC15' }}>
                        {initials}
                      </span>
                    )}
                  </div>
                  <div>
                    <div style={s.dropName}>{user?.fullName}</div>
                    <div style={s.dropEmail}>{user?.email}</div>
                  </div>
                </div>

                <div style={s.divider} />

                <button
                  className="dd-item"
                  onClick={() => { setShowDropdown(false); navigate('/profile'); }}
                  style={s.dropItem}
                >
                  <span style={s.dropIcon}>👤</span>
                  <div>
                    <div style={s.dropLabel}>Éditer le profil</div>
                    <div style={s.dropSub}>Informations, mot de passe</div>
                  </div>
                </button>

                <div style={s.divider} />

                <button
                  className="dd-logout"
                  onClick={() => { setShowDropdown(false); onLogout?.(); }}
                  style={{ ...s.dropItem, color:'#ef4444' }}
                >
                  <span style={s.dropIcon}>🚪</span>
                  <div>
                    <div style={s.dropLabel}>Déconnexion</div>
                    <div style={s.dropSub}>Fermer la session</div>
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

const s = {
  navbar: {
    backgroundColor: '#132849',
    padding: '0 32px',
    height: '64px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 2px 20px rgba(0,0,0,0.2)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    flexShrink: 0,
  },
  navLeft: { display:'flex', alignItems:'center' },
  logo: {
    fontSize: '12px', fontWeight: '800', letterSpacing: '3px',
    color: '#FACC15', textTransform: 'uppercase',
    borderLeft: '3px solid #FACC15', paddingLeft: '10px',
  },
  navRight:  { display:'flex', alignItems:'center', gap:'16px' },
  userInfo:  { textAlign:'right' },
  userName:  { fontSize:'13px', fontWeight:'700', color:'white' },
  userEmail: { fontSize:'11px', color:'rgba(255,255,255,0.5)' },

  avatarWrapper: { position:'relative' },
  avatarBtn: {
    width:'42px', height:'42px', borderRadius:'50%',
    border:'2px solid #FACC15', cursor:'pointer',
    overflow:'hidden', position:'relative',
    backgroundColor:'#1e3a5f', padding:0,
    transition:'transform 0.2s',
  },
  avatarImg: { width:'100%', height:'100%', objectFit:'cover' },
  avatarInitials: {
    width:'100%', height:'100%', backgroundColor:'#132849',
    color:'#FACC15', display:'flex', justifyContent:'center',
    alignItems:'center', fontSize:'15px', fontWeight:'800',
  },
  avatarOverlay: {
    position:'absolute', inset:0, backgroundColor:'rgba(0,0,0,0.45)',
    display:'flex', justifyContent:'center', alignItems:'center',
    fontSize:'14px', opacity:0, transition:'opacity 0.2s',
  },
  onlineDot: {
    position:'absolute', bottom:'1px', right:'1px',
    width:'10px', height:'10px', borderRadius:'50%',
    backgroundColor:'#22c55e', border:'2px solid #132849',
  },

  dropdown: {
    position:'absolute', top:'calc(100% + 10px)', right:0,
    width:'240px', backgroundColor:'white',
    borderRadius:'14px', boxShadow:'0 8px 40px rgba(0,0,0,0.18)',
    overflow:'hidden', animation:'dropIn 0.2s ease',
    border:'1px solid #eee',
  },
  dropHeader: {
    display:'flex', alignItems:'center', gap:'12px',
    padding:'16px', backgroundColor:'#132849',
  },
  dropAvatar: {
    width:'40px', height:'40px', borderRadius:'50%',
    backgroundColor:'#1e3a5f', border:'2px solid #FACC15',
    display:'flex', justifyContent:'center', alignItems:'center',
    overflow:'hidden', flexShrink:0,
  },
  dropName:  { fontSize:'13px', fontWeight:'700', color:'white' },
  dropEmail: { fontSize:'11px', color:'rgba(255,255,255,0.55)', marginTop:'2px' },
  divider:   { height:'1px', backgroundColor:'#f0f0f0' },
  dropItem: {
    display:'flex', alignItems:'center', gap:'12px',
    width:'100%', padding:'12px 16px',
    border:'none', backgroundColor:'white',
    cursor:'pointer', textAlign:'left',
    transition:'background-color 0.15s', color:'#333',
  },
  dropIcon:  { fontSize:'18px', flexShrink:0 },
  dropLabel: { fontSize:'13px', fontWeight:'600', color:'inherit' },
  dropSub:   { fontSize:'11px', color:'#aaa', marginTop:'2px' },
};

export default Navbar;