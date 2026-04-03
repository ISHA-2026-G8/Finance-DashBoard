import React, { useState } from 'react';
import { Search, Plus, ChevronUp, ChevronDown, Edit2, Trash2, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/transactions';
import { format } from 'date-fns';
import TransactionModal from './TransactionModal';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.abs(n));

export default function TransactionsPage() {
  const {
    role, filter, setFilter, search, setSearch, sort, setSort,
    getFilteredTransactions, deleteTransaction,
  } = useApp();

  const [showModal, setShowModal] = useState(false);
  const [editTxn, setEditTxn] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const txns = getFilteredTransactions();
  const isAdmin = role === 'admin';

  const toggleSort = (field) => {
    setSort(sort.field === field
      ? { field, direction: sort.direction === 'asc' ? 'desc' : 'asc' }
      : { field, direction: 'desc' }
    );
  };

  const SortIcon = ({ field }) => {
    if (sort.field !== field) return null;
    return sort.direction === 'asc' ? <ChevronUp size={13} /> : <ChevronDown size={13} />;
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            {txns.length} transaction{txns.length !== 1 ? 's' : ''}
          </div>
        </div>
        {isAdmin && (
          <button className="btn btn-primary" onClick={() => { setEditTxn(null); setShowModal(true); }}>
            <Plus size={16} /> Add Transaction
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="card mb-4" style={{ padding: '14px 18px' }}>
        <div className="filters-bar">
          <div className="input-group" style={{ flex: 1, minWidth: 200 }}>
            <Search size={15} color="var(--text-muted)" />
            <input placeholder="Search transactions..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          <select className="filter-select" value={filter.type} onChange={e => setFilter({ type: e.target.value })}>
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select className="filter-select" value={filter.category} onChange={e => setFilter({ category: e.target.value })}>
            <option value="all">All Categories</option>
            {Object.entries(CATEGORIES).map(([k, v]) => (
              <option key={k} value={k}>{v.icon} {v.label}</option>
            ))}
          </select>

          <select className="filter-select" value={filter.dateRange} onChange={e => setFilter({ dateRange: e.target.value })}>
            <option value="all">All Time</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>

          {(filter.type !== 'all' || filter.category !== 'all' || filter.dateRange !== 'all' || search) && (
            <button className="btn btn-ghost btn-sm" onClick={() => { setFilter({ type: 'all', category: 'all', dateRange: 'all' }); setSearch(''); }}>
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {txns.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No transactions found</h3>
            <p>Try changing your filters or search query</p>
          </div>
        ) : (
          <div className="txn-table-wrapper">
            <table className="txn-table">
              <thead>
                <tr>
                  <th onClick={() => toggleSort('date')}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Date <SortIcon field="date" /></span>
                  </th>
                  <th onClick={() => toggleSort('description')}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Description <SortIcon field="description" /></span>
                  </th>
                  <th>Category</th>
                  <th>Type</th>
                  <th onClick={() => toggleSort('amount')}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Amount <SortIcon field="amount" /></span>
                  </th>
                  {isAdmin && <th style={{ textAlign: 'right' }}>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {txns.map(t => {
                  const cat = CATEGORIES[t.category] || {};
                  return (
                    <tr key={t.id} className="animate-in">
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                        {format(new Date(t.date), 'dd MMM yyyy')}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span style={{ fontSize: '1.1rem' }}>{cat.icon || '💰'}</span>
                          <span style={{ fontWeight: 500 }}>{t.description}</span>
                        </div>
                      </td>
                      <td>
                        <span className="txn-cat-badge">{cat.label || t.category}</span>
                      </td>
                      <td>
                        <span className={`txn-badge ${t.type}`}>
                          {t.type === 'income' ? '↑' : '↓'} {t.type}
                        </span>
                      </td>
                      <td>
                        <span className={`txn-amount ${t.type}`}>
                          {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                        </span>
                      </td>
                      {isAdmin && (
                        <td>
                          <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                            <button className="btn btn-ghost btn-icon btn-sm" onClick={() => { setEditTxn(t); setShowModal(true); }}>
                              <Edit2 size={14} />
                            </button>
                            <button
                              className="btn btn-ghost btn-icon btn-sm"
                              style={{ color: 'var(--expense-color)' }}
                              onClick={() => setDeleteConfirm(t.id)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal" style={{ maxWidth: 380 }}>
            <div className="modal-title" style={{ marginBottom: 12 }}>Delete Transaction?</div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 24 }}>
              This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={() => { deleteTransaction(deleteConfirm); setDeleteConfirm(null); }}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <TransactionModal
          transaction={editTxn}
          onClose={() => { setShowModal(false); setEditTxn(null); }}
        />
      )}
    </div>
  );
}
