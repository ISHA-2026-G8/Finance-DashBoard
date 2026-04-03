import React from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export default function SummaryCards() {
  const { getSummary } = useApp();
  const { balance, income, expenses } = getSummary();
  const savingsRate = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;

  const cards = [
    {
      label: 'Total Balance',
      amount: balance,
      change: `${savingsRate}% savings rate`,
      positive: true,
      accent: 'var(--accent)',
      Icon: Wallet,
      iconBg: 'rgba(255,87,51,0.12)',
      iconColor: 'var(--accent)',
    },
    {
      label: 'Total Income',
      amount: income,
      change: 'All time income',
      positive: true,
      accent: 'var(--income-color)',
      Icon: TrendingUp,
      iconBg: 'rgba(29,185,84,0.12)',
      iconColor: 'var(--income-color)',
    },
    {
      label: 'Total Expenses',
      amount: expenses,
      change: 'All time spending',
      positive: false,
      accent: 'var(--expense-color)',
      Icon: TrendingDown,
      iconBg: 'rgba(255,71,87,0.12)',
      iconColor: 'var(--expense-color)',
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map(({ label, amount, change, positive, accent, Icon, iconBg, iconColor }) => (
        <div className="summary-card animate-in" key={label} style={{ '--card-accent': accent }}>
          <div>
            <div className="summary-label">{label}</div>
            <div className="summary-amount" style={{ color: accent }}>{fmt(amount)}</div>
            <div className="summary-change" style={{ color: positive ? 'var(--income-color)' : 'var(--expense-color)' }}>
              {change}
            </div>
          </div>
          <div className="summary-icon" style={{ background: iconBg }}>
            <Icon size={20} color={iconColor} />
          </div>
        </div>
      ))}
    </div>
  );
}
