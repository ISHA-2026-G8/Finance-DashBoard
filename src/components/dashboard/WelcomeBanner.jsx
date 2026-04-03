import React from 'react';
import { format } from 'date-fns';
import { useApp } from '../../context/AppContext';

const greet = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  return 'Good Evening';
};

export default function WelcomeBanner() {
  const { transactions, role } = useApp();

  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const todaySpend = transactions
    .filter(t => t.type === 'expense' && t.date === todayStr)
    .reduce((s, t) => s + Math.abs(t.amount), 0);

  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0);
  const savingsRate = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;
  const netWorth = income - expenses;

  const fmt = (n) => new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
  const fmtFull = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  return (
    <div style={{
      background: 'linear-gradient(120deg, #0F0E17 55%, #1e1330 100%)',
      borderRadius: 18,
      padding: '24px 30px',
      marginBottom: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,87,51,0.1)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -40, right: 100, width: 130, height: 130, borderRadius: '50%', background: 'rgba(255,87,51,0.06)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', fontFamily: "'Syne', sans-serif", marginBottom: 5 }}>
          {greet()}, {role === 'admin' ? 'Admin' : 'Guest'} 👋
        </div>
        <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>
          {format(new Date(), "EEEE, MMMM d yyyy")} · Here's your financial overview
        </div>
      </div>

      <div style={{ display: 'flex', gap: 28, position: 'relative', zIndex: 1 }}>
        {[
          { label: "Today's Spend", value: todaySpend > 0 ? `−${fmtFull(todaySpend)}` : '₹0', color: todaySpend > 0 ? '#FF4757' : '#1DB954' },
          { label: 'Savings Rate', value: `${savingsRate}%`, color: savingsRate >= 20 ? '#1DB954' : savingsRate >= 10 ? '#F5A623' : '#FF4757' },
          { label: 'Net Worth', value: `+₹${fmt(netWorth)}`, color: '#1DB954' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 4, fontWeight: 600 }}>
              {label}
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color, fontFamily: "'Syne', sans-serif", letterSpacing: '-0.02em' }}>
              {value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
