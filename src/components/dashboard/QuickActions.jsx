import React, { useState } from 'react';
import { Plus, Target, Download, Bell, BarChart2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import TransactionModal from '../transactions/TransactionModal';

const actions = [
  { icon: Plus, label: 'Add Transaction', color: '#FF5733', action: 'add' },
  { icon: Target, label: 'Set Budget Goal', color: '#4ECDC4', action: 'goal' },
  { icon: Download, label: 'Export Report', color: '#1DB954', action: 'export' },
  { icon: Bell, label: 'Set Alert', color: '#F5A623', action: 'alert' },
  { icon: BarChart2, label: 'View Analytics', color: '#B4A7D6', action: 'analytics' },
];

export default function QuickActions() {
  const { role, transactions, setActiveNav } = useApp();
  const [showModal, setShowModal] = useState(false);
  const isAdmin = role === 'admin';

  const handleAction = (action) => {
    if (action === 'add' && isAdmin) { setShowModal(true); return; }
    if (action === 'analytics') { setActiveNav('insights'); return; }
    if (action === 'export') {
      const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
      const rows = transactions.map(t => [t.date, t.description, t.category, t.type, t.amount]);
      const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'finflow_report.csv'; a.click();
    }
  };

  return (
    <>
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        {actions.map(({ icon: Icon, label, color, action }) => (
          <button
            key={label}
            onClick={() => handleAction(action)}
            disabled={action === 'add' && !isAdmin}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '9px 16px', borderRadius: 10,
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              cursor: (action === 'add' && !isAdmin) ? 'not-allowed' : 'pointer',
              fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)',
              transition: 'all 0.18s ease', fontFamily: "'DM Sans', sans-serif",
              opacity: (action === 'add' && !isAdmin) ? 0.5 : 1,
            }}
            onMouseEnter={e => {
              if (!(action === 'add' && !isAdmin)) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 18px rgba(0,0,0,0.1)';
                e.currentTarget.style.borderColor = color;
              }
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = '';
              e.currentTarget.style.boxShadow = '';
              e.currentTarget.style.borderColor = 'var(--border)';
            }}
          >
            <Icon size={15} color={color} />
            {label}
          </button>
        ))}
      </div>
      {showModal && <TransactionModal onClose={() => setShowModal(false)} />}
    </>
  );
}
