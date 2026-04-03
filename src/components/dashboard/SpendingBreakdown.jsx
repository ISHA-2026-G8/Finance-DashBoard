import React, { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext';
import { getCategorySpending } from '../../data/transactions';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 10, padding: '10px 14px', boxShadow: 'var(--shadow-md)', fontSize: '0.82rem',
    }}>
      <div style={{ fontWeight: 700, marginBottom: 4 }}>{d.icon} {d.label}</div>
      <div style={{ color: d.color, fontWeight: 600 }}>{fmt(d.amount)}</div>
    </div>
  );
};

export default function SpendingBreakdown() {
  const { transactions } = useApp();
  const data = getCategorySpending(transactions).slice(0, 6);
  const total = data.reduce((s, d) => s + d.amount, 0);
  const [activeIdx, setActiveIdx] = useState(null);

  if (!data.length) {
    return (
      <div className="card">
        <div className="card-title">Spending Breakdown</div>
        <div className="empty-state"><div className="empty-state-icon">📊</div><p>No expense data</p></div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-title">Spending Breakdown</div>
      <div style={{ height: 180 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%" cy="50%"
              innerRadius={55} outerRadius={80}
              paddingAngle={3}
              dataKey="amount"
              onMouseEnter={(_, idx) => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
            >
              {data.map((entry, idx) => (
                <Cell
                  key={entry.category}
                  fill={entry.color}
                  opacity={activeIdx === null || activeIdx === idx ? 1 : 0.45}
                  stroke="none"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
        {data.map((d, idx) => {
          const pct = Math.round((d.amount / total) * 100);
          return (
            <div key={d.category} style={{ opacity: activeIdx === null || activeIdx === idx ? 1 : 0.5, transition: 'opacity 0.2s' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.78rem' }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, display: 'inline-block', flexShrink: 0 }} />
                  <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{d.icon} {d.label}</span>
                </div>
                <div style={{ display: 'flex', gap: 10, fontSize: '0.78rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{pct}%</span>
                  <span style={{ fontWeight: 600, color: d.color }}>
                    {new Intl.NumberFormat('en-IN', { notation: 'compact' }).format(d.amount)}
                  </span>
                </div>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${pct}%`, background: d.color }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
