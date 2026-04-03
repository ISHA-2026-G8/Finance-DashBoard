import React, { useState } from 'react';
import { Edit2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/transactions';
import { format } from 'date-fns';

const DEFAULT_BUDGETS = {
  FOOD: 20000, TRANSPORT: 5000, SHOPPING: 25000,
  HEALTH: 5000, ENTERTAINMENT: 10000, UTILITIES: 8000,
};

const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export default function BudgetTracker() {
  const { transactions } = useApp();
  const [budgets, setBudgets] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fd_budgets')) || DEFAULT_BUDGETS; } catch { return DEFAULT_BUDGETS; }
  });
  const [editing, setEditing] = useState(null);

  const currentMonth = format(new Date(), 'yyyy-MM');
  const monthlySpend = {};
  transactions.filter(t => t.type === 'expense' && t.date.startsWith(currentMonth)).forEach(t => {
    monthlySpend[t.category] = (monthlySpend[t.category] || 0) + Math.abs(t.amount);
  });

  const saveBudget = (cat, val) => {
    const b = { ...budgets, [cat]: Number(val) };
    setBudgets(b);
    localStorage.setItem('fd_budgets', JSON.stringify(b));
    setEditing(null);
  };

  const entries = Object.entries(budgets).map(([cat, limit]) => ({
    cat, limit,
    spent: monthlySpend[cat] || 0,
    label: CATEGORIES[cat]?.label || cat,
    icon: CATEGORIES[cat]?.icon || '💰',
    color: CATEGORIES[cat]?.color || '#888',
  })).sort((a, b) => (b.spent / b.limit) - (a.spent / a.limit));

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div className="card-title" style={{ margin: 0 }}>Monthly Budgets</div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{format(new Date(), 'MMMM yyyy')}</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {entries.map(({ cat, limit, spent, label, icon, color }) => {
          const pct = Math.min(100, Math.round((spent / limit) * 100));
          const over = pct >= 90;
          const warn = pct >= 70;
          const barColor = over ? '#FF4757' : warn ? '#F5A623' : color;
          const remaining = limit - spent;

          return (
            <div key={cat}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ fontSize: '1rem' }}>{icon}</span>
                  <span style={{ fontWeight: 600, fontSize: '0.83rem' }}>{label}</span>
                  {over && <span className="tag" style={{ background: 'rgba(255,71,87,0.12)', color: '#FF4757', fontSize: '0.62rem' }}>⚠ Over</span>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {editing === cat ? (
                    <input
                      type="number"
                      defaultValue={limit}
                      autoFocus
                      style={{ width: 80, fontSize: '0.75rem', padding: '2px 6px', border: '1px solid var(--accent)', borderRadius: 6, background: 'var(--bg-input)', color: 'var(--text-primary)', outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
                      onBlur={e => saveBudget(cat, e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && saveBudget(cat, e.target.value)}
                    />
                  ) : (
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: barColor }}>
                      {fmt(spent)} / {fmt(limit)}
                    </span>
                  )}
                  <button className="btn btn-ghost btn-icon" style={{ width: 22, height: 22 }} onClick={() => setEditing(editing === cat ? null : cat)}>
                    <Edit2 size={11} />
                  </button>
                </div>
              </div>
              <div className="progress-bar" style={{ height: 6 }}>
                <div className="progress-fill" style={{ width: `${pct}%`, background: barColor }} />
              </div>
              <div style={{ fontSize: '0.68rem', color: over ? '#FF4757' : 'var(--text-muted)', marginTop: 3 }}>
                {over
                  ? `Over budget by ${fmt(Math.abs(remaining))}!`
                  : `${fmt(remaining)} remaining · ${pct}% used`}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
