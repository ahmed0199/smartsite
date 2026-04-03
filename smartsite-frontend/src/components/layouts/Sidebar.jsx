import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { icon: '🏠', label: 'Dashboard',  path: '/dashboard' },
  { icon: '🏗️', label: 'Chantiers',  path: '/chantiers' },
  { icon: '✅', label: 'Tâches',     path: '/taches'    },
  { icon: '👷', label: 'Équipe',     path: '/equipe'    },
  { icon: '🧱', label: 'Matériaux',  path: '/materiaux' },
  { icon: '📊', label: 'Rapports',   path: '/rapports'  },
];

const BOTTOM_ITEMS = [
  { icon: '⚙️', label: 'Paramètres', path: '/parametres' },
];

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const width = collapsed ? '64px' : '220px';

  return (
    <>
      <style>{`
        .nav-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: ${collapsed ? '12px 0' : '11px 16px'};
          border-radius: 10px;
          text-decoration: none;
          color: rgba(255,255,255,0.6);
          font-size: 13px;
          font-weight: 500;
          transition: background 0.15s, color 0.15s;
          justify-content: ${collapsed ? 'center' : 'flex-start'};
          white-space: nowrap;
          overflow: hidden;
        }
        .nav-link:hover {
          background: rgba(255,255,255,0.08);
          color: white;
        }
        .nav-link.active {
          background: rgba(250,204,21,0.15);
          color: #FACC15;
        }
        .nav-link.active .nav-icon {
          filter: none;
        }
        .collapse-btn:hover {
          background: rgba(255,255,255,0.1) !important;
        }
      `}</style>

      <aside style={{ ...s.sidebar, width, minWidth: width }}>
        {/* Toggle button */}
        <button
          className="collapse-btn"
          onClick={() => setCollapsed(v => !v)}
          style={s.collapseBtn}
          title={collapsed ? 'Agrandir' : 'Réduire'}
        >
          <span style={{ fontSize:'14px', transition:'transform 0.3s',
            display:'inline-block', transform: collapsed ? 'rotate(180deg)' : 'rotate(0deg)' }}>
            ◀
          </span>
        </button>

        {/* Section label */}
        {!collapsed && <div style={s.sectionLabel}>MENU</div>}

        {/* Nav links */}
        <nav style={s.nav}>
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
              title={collapsed ? item.label : ''}
            >
              <span className="nav-icon" style={s.icon}>{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Bottom items */}
        <div style={s.bottom}>
          {!collapsed && <div style={s.sectionLabel}>COMPTE</div>}
          {BOTTOM_ITEMS.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
              title={collapsed ? item.label : ''}
            >
              <span style={s.icon}>{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </div>
      </aside>
    </>
  );
};

const s = {
  sidebar: {
    backgroundColor: '#0f1f38',
    display: 'flex',
    flexDirection: 'column',
    padding: '12px 8px',
    transition: 'width 0.25s ease, min-width 0.25s ease',
    overflow: 'hidden',
    flexShrink: 0,
    borderRight: '1px solid rgba(255,255,255,0.06)',
  },
  collapseBtn: {
    alignSelf: 'flex-end',
    background: 'none',
    border: 'none',
    color: 'rgba(255,255,255,0.4)',
    cursor: 'pointer',
    borderRadius: '8px',
    padding: '6px 8px',
    marginBottom: '8px',
    transition: 'background 0.15s',
    fontSize: '11px',
  },
  sectionLabel: {
    fontSize: '10px',
    fontWeight: '700',
    letterSpacing: '1.5px',
    color: 'rgba(255,255,255,0.25)',
    padding: '4px 16px 8px',
    marginTop: '4px',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    flex: 1,
  },
  bottom: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    borderTop: '1px solid rgba(255,255,255,0.06)',
    paddingTop: '12px',
    marginTop: '12px',
  },
  icon: { fontSize: '16px', flexShrink: 0 },
};

export default Sidebar;