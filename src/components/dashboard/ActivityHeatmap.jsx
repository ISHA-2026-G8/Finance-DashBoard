import React from 'react';
import { useApp } from '../../context/AppContext';
import { format, eachDayOfInterval, subDays, startOfDay } from 'date-fns';

export default function ActivityHeatmap() {
  const { transactions } = useApp();

  // Build spend-per-day map for last 84 days (12 weeks)
  const today = startOfDay(new Date());
  const days = eachDayOfInterval({ start: subDays(today, 83), end: today });

  const spendMap = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    spendMap[t.date] = (spendMap[t.date] || 0) + Math.abs(t.amount);
  });

  const amounts = Object.values(spendMap);
  const maxSpend = amounts.length ? Math.max(...amounts) : 1;

  const getColor = (amount) => {
    if (!amount) return 'var(--bg-input)';
    const pct = amount / maxSpend;
    if (pct > 0.75) return '#FF5733';
    if (pct > 0.5)  return '#FF7A56';
    if (pct > 0.25) return '#FF9A80';
    return '#FFD4CA';
  };

  // Monthly summary
  const thisMonth = format(new Date(), 'yyyy-MM');
  const income = transactions.filter(t => t.type === 'income' && t.date.startsWith(thisMonth)).reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense' && t.date.startsWith(thisMonth)).reduce((s, t) => s + Math.abs(t.amount), 0);
  const total = transactions.filter(t => t.date.startsWith(thisMonth)).length;
  const savingsRate = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;

  const stats = [
    { label: 'Transactions', value: total,       color: '#FF5733' },
    { label: 'Income',       value: transactions.filter(t => t.type === 'income' && t.date.startsWith(thisMonth)).length, color: '#1DB954' },
    { label: 'Expenses',     value: transactions.filter(t => t.type === 'expense' && t.date.startsWith(thisMonth)).length, color: '#FF4757' },
    { label: 'Savings',      value: `${savingsRate}%`, color: '#B4A7D6' },
  ];

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div className="card-title" style={{ margin: 0 }}>Monthly Activity</div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 500 }}>
          {format(new Date(), 'MMM yyyy')}
        </div>
      </div>

      {/* Mini stat grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 18 }}>
        {stats.map(({ label, value, color }) => (
          <div key={label} style={{ textAlign: 'center', padding: '10px 6px', borderRadius: 10, background: 'var(--bg-input)' }}>
            <div style={{ fontSize: '1.15rem', fontWeight: 700, color, fontFamily: "'Syne', sans-serif", letterSpacing: '-0.02em' }}>{value}</div>
            <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)', marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Heatmap label */}
      <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>
        Spending Heatmap (Last 12 Weeks)
      </div>

      {/* Heatmap grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 4 }}>
        {days.map(day => {
          const key = format(day, 'yyyy-MM-dd');
          const amt = spendMap[key] || 0;
          return (
            <div
              key={key}
              title={`${format(day, 'dd MMM')}: ${amt > 0 ? `₹${new Intl.NumberFormat('en-IN').format(amt)}` : 'No spending'}`}
              style={{
                aspectRatio: '1',
                borderRadius: 3,
                background: getColor(amt),
                cursor: 'pointer',
                transition: 'transform 0.1s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
            />
          );
        })}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 10 }}>
        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Less</span>
        {['var(--bg-input)', '#FFD4CA', '#FF9A80', '#FF7A56', '#FF5733'].map((c, i) => (
          <div key={i} style={{ width: 12, height: 8, borderRadius: 2, background: c }} />
        ))}
        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>More</span>
      </div>
    </div>
  );
}
