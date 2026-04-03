import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { format, parse } from 'date-fns';
import { useApp } from '../../context/AppContext';
import { getCategorySpending, getMonthlyData, CATEGORIES } from '../../data/transactions';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const compact = (n) =>
  new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 }).format(n);

const CustomBarTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 10, padding: '10px 14px', boxShadow: 'var(--shadow-md)', fontSize: '0.82rem',
    }}>
      <div style={{ fontWeight: 700, marginBottom: 6 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
          <span style={{ color: 'var(--text-muted)' }}>{p.name}:</span>
          <span style={{ fontWeight: 600, color: p.fill }}>₹{new Intl.NumberFormat('en-IN').format(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

export default function InsightsPage() {
  const { transactions } = useApp();
  const catData = getCategorySpending(transactions);
  const monthData = getMonthlyData(transactions);
  const { income, expenses } = { income: 0, expenses: 0, ...monthData.reduce((a, m) => ({ income: a.income + m.income, expenses: a.expenses + m.expenses }), { income: 0, expenses: 0 }) };
  const topCat = catData[0];
  const savingsRate = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;

  const months = monthData.map(d => ({
    ...d,
    month: format(parse(d.month + '-01', 'yyyy-MM-dd', new Date()), 'MMM yy'),
  }));

  const insights = [
    {
      icon: '🏆',
      label: 'Highest Spending Category',
      value: topCat ? `${CATEGORIES[topCat.category]?.icon} ${topCat.label}` : 'N/A',
      sub: topCat ? fmt(topCat.amount) + ' total' : '',
      accent: '#FF6B6B',
    },
    {
      icon: '💰',
      label: 'Savings Rate',
      value: `${savingsRate}%`,
      sub: savingsRate >= 20 ? '✅ Great job!' : savingsRate >= 10 ? '⚠️ Could be better' : '❌ Needs attention',
      accent: savingsRate >= 20 ? 'var(--income-color)' : savingsRate >= 10 ? 'var(--accent-3)' : 'var(--expense-color)',
    },
    {
      icon: '📅',
      label: 'Total Months Tracked',
      value: `${monthData.length} months`,
      sub: `${transactions.length} total transactions`,
      accent: 'var(--accent)',
    },
    {
      icon: '📊',
      label: 'Income vs Expenses Ratio',
      value: expenses > 0 ? `${(income / expenses).toFixed(2)}x` : 'N/A',
      sub: income > expenses ? '✅ Spending within income' : '❌ Overspending!',
      accent: income > expenses ? 'var(--income-color)' : 'var(--expense-color)',
    },
  ];

  return (
    <div>
      {/* Insight Cards */}
      <div className="insights-grid mb-6">
        {insights.map(i => (
          <div className="insight-card" key={i.label} style={{ borderLeft: `3px solid ${i.accent}` }}>
            <div style={{ fontSize: '1.5rem' }}>{i.icon}</div>
            <div className="card-title" style={{ marginTop: 8, marginBottom: 2 }}>{i.label}</div>
            <div className="insight-value" style={{ color: i.accent }}>{i.value}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{i.sub}</div>
          </div>
        ))}
      </div>

      {/* Monthly Comparison */}
      <div className="card mb-6">
        <div className="card-title">Monthly Income vs Expenses</div>
        <div style={{ height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={months} margin={{ top: 5, right: 10, left: 0, bottom: 5 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={compact} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} width={50} />
              <Tooltip content={<CustomBarTooltip />} />
              <Bar dataKey="income" name="Income" fill="var(--income-color)" radius={[4, 4, 0, 0]} maxBarSize={50} />
              <Bar dataKey="expenses" name="Expenses" fill="var(--expense-color)" radius={[4, 4, 0, 0]} maxBarSize={50} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Breakdown Table */}
      <div className="card">
        <div className="card-title">Spending by Category</div>
        {catData.length === 0 ? (
          <div className="empty-state"><div className="empty-state-icon">📊</div><p>No expense data</p></div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {catData.map((d, idx) => {
              const pct = Math.round((d.amount / (catData[0]?.amount || 1)) * 100);
              return (
                <div key={d.category}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: 8, fontSize: '1rem',
                        background: `${d.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>{d.icon}</div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{d.label}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>#{idx + 1} in spending</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, color: d.color }}>{fmt(d.amount)}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{pct}% of top</div>
                    </div>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${pct}%`, background: d.color }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
