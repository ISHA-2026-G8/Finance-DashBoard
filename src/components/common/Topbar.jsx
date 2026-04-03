import React from 'react';
import { Moon, Sun, Menu, Bell, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { generateTransactions } from '../../data/transactions';

const PAGE_TITLES = {
  dashboard:    { title: 'Dashboard',    sub: 'Welcome back! Here\'s your financial overview.' },
  transactions: { title: 'Transactions', sub: 'Manage and track all your transactions.' },
  insights:     { title: 'Insights',     sub: 'Discover patterns in your spending.' },
};

export default function Topbar({ onMenuClick }) {
  const { role, setRole, darkMode, toggleDarkMode, activeNav, transactions, addTransaction } = useApp();
  const page = PAGE_TITLES[activeNav] || PAGE_TITLES.dashboard;

  const exportCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = transactions.map(t => [t.date, t.description, t.category, t.type, t.amount]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'finflow_transactions.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="btn btn-ghost btn-icon" onClick={onMenuClick} style={{ display: 'none' }} id="menu-btn">
          <Menu size={20} />
        </button>
        <div>
          <div className="topbar-title">{page.title}</div>
          <div className="topbar-sub">{page.sub}</div>
        </div>
      </div>

      <div className="topbar-right">
        {/* Role Switcher */}
        <div className="role-badge">
          <div className={`role-dot ${role === 'viewer' ? 'viewer' : ''}`} />
          <select
            className="role-select"
            value={role}
            onChange={e => setRole(e.target.value)}
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
        </div>

        <button className="btn btn-secondary btn-sm" onClick={exportCSV}>
          <Download size={14} />
          Export
        </button>

        <button className="btn btn-ghost btn-icon" onClick={toggleDarkMode}>
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
