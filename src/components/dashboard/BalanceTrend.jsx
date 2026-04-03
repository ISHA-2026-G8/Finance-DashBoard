import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { format, parse } from 'date-fns';
import { useApp } from '../../context/AppContext';
import { getMonthlyData } from '../../data/transactions';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 }).format(n);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 10, padding: '12px 16px', boxShadow: 'var(--shadow-md)',
    }}>
      <div style={{ fontWeight: 700, marginBottom: 8, fontSize: '0.85rem' }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, fontSize: '0.82rem' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
          <span style={{ color: 'var(--text-muted)' }}>{p.name}:</span>
          <span style={{ fontWeight: 600 }}>
            ₹{new Intl.NumberFormat('en-IN').format(p.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function BalanceTrend() {
  const { transactions } = useApp();
  const rawData = getMonthlyData(transactions);

  const data = rawData.map(d => ({
    ...d,
    month: format(parse(d.month + '-01', 'yyyy-MM-dd', new Date()), 'MMM yy'),
  }));

  return (
    <div className="card" style={{ height: '100%' }}>
      <div className="card-title">Balance Trend</div>
      <div style={{ height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="income-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--income-color)" stopOpacity={0.25} />
                <stop offset="95%" stopColor="var(--income-color)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expense-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--expense-color)" stopOpacity={0.25} />
                <stop offset="95%" stopColor="var(--expense-color)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="balance-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} width={50} />
            <Tooltip content={<CustomTooltip />} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '0.78rem', color: 'var(--text-muted)' }} />
            <Area type="monotone" dataKey="income" name="Income" stroke="var(--income-color)" strokeWidth={2} fill="url(#income-grad)" dot={false} />
            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="var(--expense-color)" strokeWidth={2} fill="url(#expense-grad)" dot={false} />
            <Area type="monotone" dataKey="balance" name="Balance" stroke="var(--accent)" strokeWidth={2.5} fill="url(#balance-grad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
