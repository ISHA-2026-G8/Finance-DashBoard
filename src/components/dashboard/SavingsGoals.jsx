import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

const DEFAULT_GOALS = [
  { id: 1, emoji: '🏖️', name: 'Vacation Fund',    target: 50000,  saved: 34000,  deadline: 'Jun 2026' },
  { id: 2, emoji: '💻', name: 'New Laptop',        target: 120000, saved: 50400,  deadline: 'Aug 2026' },
  { id: 3, emoji: '🚗', name: 'Car Down Payment',  target: 200000, saved: 182000, deadline: 'May 2026' },
];

const COLORS = ['#FF5733', '#4ECDC4', '#1DB954', '#F5A623', '#B4A7D6'];
const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

function AddGoalModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: '', target: '', saved: '', deadline: '', emoji: '🎯' });
  const emojis = ['🎯', '🏖️', '🚗', '💻', '🏠', '📱', '✈️', '💍', '📚', '🎸'];

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, backdropFilter: 'blur(4px)' }}>
      <div style={{ background: 'var(--bg-card)', borderRadius: 20, padding: 28, width: 420, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ fontSize: '1.1rem', fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>New Goal</div>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><X size={16} /></button>
        </div>
        <div style={{ marginBottom: 14 }}>
          <div className="form-label">Pick an Emoji</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {emojis.map(e => (
              <button key={e} onClick={() => setForm(f => ({ ...f, emoji: e }))}
                style={{ width: 36, height: 36, borderRadius: 8, fontSize: '1.1rem', border: form.emoji === e ? '2px solid #FF5733' : '1px solid var(--border)', background: form.emoji === e ? 'rgba(255,87,51,0.1)' : 'var(--bg-input)', cursor: 'pointer' }}>
                {e}
              </button>
            ))}
          </div>
        </div>
        {[['Goal Name', 'name', 'text', 'e.g. Emergency Fund'], ['Target Amount (₹)', 'target', 'number', '100000'], ['Already Saved (₹)', 'saved', 'number', '0'], ['Deadline', 'deadline', 'text', 'Dec 2026']].map(([label, key, type, ph]) => (
          <div className="form-group" key={key}>
            <label className="form-label">{label}</label>
            <input className="input" type={type} placeholder={ph} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
          </div>
        ))}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => {
            if (!form.name || !form.target) return;
            onAdd({ id: Date.now(), ...form, target: Number(form.target), saved: Number(form.saved) || 0 });
            onClose();
          }}>Add Goal</button>
        </div>
      </div>
    </div>
  );
}

export default function SavingsGoals() {
  const [goals, setGoals] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fd_goals')) || DEFAULT_GOALS; } catch { return DEFAULT_GOALS; }
  });
  const [showAdd, setShowAdd] = useState(false);

  const save = (g) => { setGoals(g); localStorage.setItem('fd_goals', JSON.stringify(g)); };
  const addGoal = (g) => save([...goals, g]);
  const removeGoal = (id) => save(goals.filter(g => g.id !== id));

  return (
    <div className="card" style={{ height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div className="card-title" style={{ margin: 0 }}>Savings Goals</div>
        <button className="btn btn-ghost btn-sm" style={{ color: '#FF5733', fontWeight: 700 }} onClick={() => setShowAdd(true)}>
          <Plus size={13} /> New Goal
        </button>
      </div>

      {goals.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🎯</div>
          <h3>No goals yet</h3>
          <p>Set a savings target to get started</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {goals.map((g, i) => {
            const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
            const color = COLORS[i % COLORS.length];
            const remaining = g.target - g.saved;
            return (
              <div key={g.id}>
                {i > 0 && <div style={{ height: 1, background: 'var(--border)', marginBottom: 16 }} />}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: '1.1rem' }}>{g.emoji}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>{g.name}</div>
                      {g.deadline && <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Target: {fmt(g.target)} by {g.deadline}</div>}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', color }}>{pct}%</span>
                    <button className="btn btn-ghost btn-icon" style={{ width: 24, height: 24, color: 'var(--text-muted)' }} onClick={() => removeGoal(g.id)}>
                      <X size={12} />
                    </button>
                  </div>
                </div>
                <div className="progress-bar" style={{ height: 8, marginBottom: 6 }}>
                  <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  <span>{fmt(g.saved)} saved</span>
                  <span>{remaining > 0 ? `${fmt(remaining)} to go` : '🎉 Goal reached!'}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showAdd && <AddGoalModal onClose={() => setShowAdd(false)} onAdd={addGoal} />}
    </div>
  );
}
