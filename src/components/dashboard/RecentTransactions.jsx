import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/transactions';
import { format } from 'date-fns';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.abs(n));

export default function RecentTransactions() {
  const { transactions, setActiveNav } = useApp();
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div className="card-title" style={{ margin: 0 }}>Recent Transactions</div>
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => setActiveNav('transactions')}
          style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.78rem' }}
        >
          View all <ArrowRight size={13} />
        </button>
      </div>

      {recent.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🧾</div>
          <p>No transactions yet</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {recent.map(t => {
            const cat = CATEGORIES[t.category] || {};
            return (
              <div key={t.id} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '11px 12px', borderRadius: 10, transition: 'background 0.15s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-input)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10, fontSize: '1.1rem',
                    background: 'var(--bg-input)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    {cat.icon || '💰'}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{t.description}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 1 }}>
                      {format(new Date(t.date), 'dd MMM yyyy')} · {cat.label}
                    </div>
                  </div>
                </div>
                <div style={{
                  fontWeight: 700, fontSize: '0.9rem',
                  color: t.type === 'income' ? 'var(--income-color)' : 'var(--expense-color)',
                }}>
                  {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
