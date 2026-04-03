import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/transactions';
import { format } from 'date-fns';

const DEFAULT = {
  description: '', amount: '', type: 'expense', category: 'FOOD', date: format(new Date(), 'yyyy-MM-dd'),
};

export default function TransactionModal({ transaction, onClose }) {
  const { addTransaction, editTransaction } = useApp();
  const [form, setForm] = useState(transaction || DEFAULT);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (transaction) setForm(transaction);
  }, [transaction]);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) e.amount = 'Valid amount required';
    if (!form.date) e.date = 'Required';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const t = {
      ...form,
      amount: form.type === 'expense' ? -Math.abs(Number(form.amount)) : Math.abs(Number(form.amount)),
    };
    if (transaction) editTransaction(t);
    else addTransaction(t);
    onClose();
  };

  const incomeCategories = Object.entries(CATEGORIES).filter(([k]) => ['SALARY', 'FREELANCE', 'INVESTMENT'].includes(k));
  const expenseCategories = Object.entries(CATEGORIES).filter(([k]) => !['SALARY', 'FREELANCE', 'INVESTMENT'].includes(k));
  const cats = form.type === 'income' ? incomeCategories : expenseCategories;

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">{transaction ? 'Edit Transaction' : 'New Transaction'}</div>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="form-group">
          <label className="form-label">Type</label>
          <div style={{ display: 'flex', gap: 8 }}>
            {['income', 'expense'].map(t => (
              <button
                key={t}
                className={`btn ${form.type === t ? 'btn-primary' : 'btn-secondary'}`}
                style={{ flex: 1, justifyContent: 'center', textTransform: 'capitalize' }}
                onClick={() => setForm(f => ({ ...f, type: t, category: t === 'income' ? 'SALARY' : 'FOOD' }))}
              >
                {t === 'income' ? '📈 Income' : '📉 Expense'}
              </button>
            ))}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Description</label>
            <input className={`input ${errors.description ? 'error' : ''}`} value={form.description} onChange={set('description')} placeholder="e.g. Grocery Store" />
            {errors.description && <span style={{ color: 'var(--expense-color)', fontSize: '0.72rem' }}>{errors.description}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Amount (₹)</label>
            <input className={`input ${errors.amount ? 'error' : ''}`} type="number" min="0" value={Math.abs(form.amount)} onChange={set('amount')} placeholder="0" />
            {errors.amount && <span style={{ color: 'var(--expense-color)', fontSize: '0.72rem' }}>{errors.amount}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="input filter-select" style={{ background: 'var(--bg-input)' }} value={form.category} onChange={set('category')}>
              {cats.map(([k, v]) => <option key={k} value={k}>{v.icon} {v.label}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Date</label>
            <input className={`input ${errors.date ? 'error' : ''}`} type="date" value={form.date} onChange={set('date')} />
            {errors.date && <span style={{ color: 'var(--expense-color)', fontSize: '0.72rem' }}>{errors.date}</span>}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            {transaction ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
}
