import React from 'react';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, TrendingUp, Settings, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',     Icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions',  Icon: ArrowLeftRight },
  { id: 'insights',     label: 'Insights',      Icon: Lightbulb },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const { activeNav, setActiveNav } = useApp();

  const handleNav = (id) => {
    setActiveNav(id);
    onClose?.();
  };

  return (
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1>Fin<span>Flow</span></h1>
            <p>Finance Dashboard</p>
          </div>
          <button className="btn btn-ghost btn-icon" onClick={onClose} style={{ color: 'rgba(255,255,255,0.4)', display: 'none' }} id="sidebar-close">
            <X size={18} />
          </button>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-label">Menu</div>
        {NAV_ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`nav-item ${activeNav === id ? 'active' : ''}`}
            onClick={() => handleNav(id)}
          >
            <Icon className="nav-icon" size={18} />
            {label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px' }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'linear-gradient(135deg, #FF5733, #FF8B94)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.85rem', fontWeight: 700, color: '#fff', flexShrink: 0
          }}>A</div>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>Admin User</div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)' }}>admin@finflow.io</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
