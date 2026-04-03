import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { generateTransactions } from '../data/transactions';

const AppContext = createContext(null);

const ACTIONS = {
  SET_ROLE: 'SET_ROLE',
  ADD_TRANSACTION: 'ADD_TRANSACTION',
  EDIT_TRANSACTION: 'EDIT_TRANSACTION',
  DELETE_TRANSACTION: 'DELETE_TRANSACTION',
  SET_FILTER: 'SET_FILTER',
  SET_SEARCH: 'SET_SEARCH',
  SET_SORT: 'SET_SORT',
  TOGGLE_DARK_MODE: 'TOGGLE_DARK_MODE',
  SET_ACTIVE_NAV: 'SET_ACTIVE_NAV',
};

const loadFromStorage = (key, fallback) => {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch { return fallback; }
};

const initialState = {
  role: loadFromStorage('fd_role', 'admin'),
  transactions: loadFromStorage('fd_transactions', generateTransactions()),
  filter: { type: 'all', category: 'all', dateRange: 'all' },
  search: '',
  sort: { field: 'date', direction: 'desc' },
  darkMode: loadFromStorage('fd_darkMode', false),
  activeNav: 'dashboard',
};

function reducer(state, { type, payload }) {
  switch (type) {
    case ACTIONS.SET_ROLE:
      return { ...state, role: payload };
    case ACTIONS.ADD_TRANSACTION:
      return { ...state, transactions: [payload, ...state.transactions] };
    case ACTIONS.EDIT_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.map(t => t.id === payload.id ? payload : t),
      };
    case ACTIONS.DELETE_TRANSACTION:
      return { ...state, transactions: state.transactions.filter(t => t.id !== payload) };
    case ACTIONS.SET_FILTER:
      return { ...state, filter: { ...state.filter, ...payload } };
    case ACTIONS.SET_SEARCH:
      return { ...state, search: payload };
    case ACTIONS.SET_SORT:
      return { ...state, sort: payload };
    case ACTIONS.TOGGLE_DARK_MODE:
      return { ...state, darkMode: !state.darkMode };
    case ACTIONS.SET_ACTIVE_NAV:
      return { ...state, activeNav: payload };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('fd_role', JSON.stringify(state.role));
    localStorage.setItem('fd_transactions', JSON.stringify(state.transactions));
    localStorage.setItem('fd_darkMode', JSON.stringify(state.darkMode));
  }, [state.role, state.transactions, state.darkMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
  }, [state.darkMode]);

  const setRole = (role) => dispatch({ type: ACTIONS.SET_ROLE, payload: role });
  const addTransaction = (t) => dispatch({ type: ACTIONS.ADD_TRANSACTION, payload: { ...t, id: Date.now() } });
  const editTransaction = (t) => dispatch({ type: ACTIONS.EDIT_TRANSACTION, payload: t });
  const deleteTransaction = (id) => dispatch({ type: ACTIONS.DELETE_TRANSACTION, payload: id });
  const setFilter = (f) => dispatch({ type: ACTIONS.SET_FILTER, payload: f });
  const setSearch = (s) => dispatch({ type: ACTIONS.SET_SEARCH, payload: s });
  const setSort = (s) => dispatch({ type: ACTIONS.SET_SORT, payload: s });
  const toggleDarkMode = () => dispatch({ type: ACTIONS.TOGGLE_DARK_MODE });
  const setActiveNav = (nav) => dispatch({ type: ACTIONS.SET_ACTIVE_NAV, payload: nav });

  const getFilteredTransactions = () => {
    let txns = [...state.transactions];
    const { type, category, dateRange } = state.filter;

    if (type !== 'all') txns = txns.filter(t => t.type === type);
    if (category !== 'all') txns = txns.filter(t => t.category === category);
    if (dateRange !== 'all') {
      const now = new Date();
      const cutoff = new Date();
      if (dateRange === '7d') cutoff.setDate(now.getDate() - 7);
      else if (dateRange === '30d') cutoff.setDate(now.getDate() - 30);
      else if (dateRange === '90d') cutoff.setDate(now.getDate() - 90);
      txns = txns.filter(t => new Date(t.date) >= cutoff);
    }
    if (state.search) {
      const q = state.search.toLowerCase();
      txns = txns.filter(t => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    }

    txns.sort((a, b) => {
      const { field, direction } = state.sort;
      let va = a[field], vb = b[field];
      if (field === 'amount') { va = Math.abs(va); vb = Math.abs(vb); }
      const cmp = va < vb ? -1 : va > vb ? 1 : 0;
      return direction === 'asc' ? cmp : -cmp;
    });

    return txns;
  };

  const getSummary = () => {
    const income = state.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = state.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0);
    return { balance: income - expenses, income, expenses };
  };

  return (
    <AppContext.Provider value={{
      ...state,
      setRole, addTransaction, editTransaction, deleteTransaction,
      setFilter, setSearch, setSort, toggleDarkMode, setActiveNav,
      getFilteredTransactions, getSummary,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
