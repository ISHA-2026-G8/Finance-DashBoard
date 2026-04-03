import { subDays, subMonths, format } from 'date-fns';

const today = new Date();

export const CATEGORIES = {
  FOOD: { label: 'Food & Dining', color: '#FF6B6B', icon: '🍔' },
  TRANSPORT: { label: 'Transport', color: '#4ECDC4', icon: '🚗' },
  SHOPPING: { label: 'Shopping', color: '#FFE66D', icon: '🛍️' },
  HEALTH: { label: 'Healthcare', color: '#A8E6CF', icon: '💊' },
  ENTERTAINMENT: { label: 'Entertainment', color: '#FF8B94', icon: '🎬' },
  UTILITIES: { label: 'Utilities', color: '#B4A7D6', icon: '💡' },
  SALARY: { label: 'Salary', color: '#69D2E7', icon: '💼' },
  FREELANCE: { label: 'Freelance', color: '#F7DB4F', icon: '💻' },
  INVESTMENT: { label: 'Investment', color: '#C8E6C9', icon: '📈' },
  RENT: { label: 'Rent', color: '#FFCCBC', icon: '🏠' },
};

export const generateTransactions = () => [
  { id: 1, date: format(today, 'yyyy-MM-dd'), description: 'Monthly Salary', amount: 85000, type: 'income', category: 'SALARY' },
  { id: 2, date: format(today, 'yyyy-MM-dd'), description: 'Grocery Store', amount: -3200, type: 'expense', category: 'FOOD' },
  { id: 3, date: format(subDays(today, 1), 'yyyy-MM-dd'), description: 'Uber Ride', amount: -450, type: 'expense', category: 'TRANSPORT' },
  { id: 4, date: format(subDays(today, 1), 'yyyy-MM-dd'), description: 'Netflix Subscription', amount: -799, type: 'expense', category: 'ENTERTAINMENT' },
  { id: 5, date: format(subDays(today, 2), 'yyyy-MM-dd'), description: 'Amazon Shopping', amount: -5600, type: 'expense', category: 'SHOPPING' },
  { id: 6, date: format(subDays(today, 3), 'yyyy-MM-dd'), description: 'Freelance Project', amount: 25000, type: 'income', category: 'FREELANCE' },
  { id: 7, date: format(subDays(today, 3), 'yyyy-MM-dd'), description: 'Electricity Bill', amount: -2100, type: 'expense', category: 'UTILITIES' },
  { id: 8, date: format(subDays(today, 4), 'yyyy-MM-dd'), description: 'Doctor Visit', amount: -1500, type: 'expense', category: 'HEALTH' },
  { id: 9, date: format(subDays(today, 5), 'yyyy-MM-dd'), description: 'Rent Payment', amount: -18000, type: 'expense', category: 'RENT' },
  { id: 10, date: format(subDays(today, 6), 'yyyy-MM-dd'), description: 'Restaurant Dinner', amount: -2800, type: 'expense', category: 'FOOD' },
  { id: 11, date: format(subDays(today, 7), 'yyyy-MM-dd'), description: 'Stock Dividend', amount: 4200, type: 'income', category: 'INVESTMENT' },
  { id: 12, date: format(subDays(today, 8), 'yyyy-MM-dd'), description: 'Bus Pass', amount: -500, type: 'expense', category: 'TRANSPORT' },
  { id: 13, date: format(subDays(today, 9), 'yyyy-MM-dd'), description: 'Gym Membership', amount: -1200, type: 'expense', category: 'HEALTH' },
  { id: 14, date: format(subDays(today, 10), 'yyyy-MM-dd'), description: 'Spotify Premium', amount: -119, type: 'expense', category: 'ENTERTAINMENT' },
  { id: 15, date: format(subDays(today, 11), 'yyyy-MM-dd'), description: 'Water Bill', amount: -800, type: 'expense', category: 'UTILITIES' },
  { id: 16, date: format(subDays(today, 12), 'yyyy-MM-dd'), description: 'Online Shopping', amount: -3400, type: 'expense', category: 'SHOPPING' },
  { id: 17, date: format(subDays(today, 14), 'yyyy-MM-dd'), description: 'Freelance Design', amount: 12000, type: 'income', category: 'FREELANCE' },
  { id: 18, date: format(subDays(today, 15), 'yyyy-MM-dd'), description: 'Coffee Shop', amount: -380, type: 'expense', category: 'FOOD' },
  { id: 19, date: format(subDays(today, 16), 'yyyy-MM-dd'), description: 'Petrol', amount: -2200, type: 'expense', category: 'TRANSPORT' },
  { id: 20, date: format(subDays(today, 18), 'yyyy-MM-dd'), description: 'Movie Tickets', amount: -900, type: 'expense', category: 'ENTERTAINMENT' },
  { id: 21, date: format(subMonths(today, 1), 'yyyy-MM-dd'), description: 'Monthly Salary', amount: 85000, type: 'income', category: 'SALARY' },
  { id: 22, date: format(subMonths(today, 1), 'yyyy-MM-dd'), description: 'Rent Payment', amount: -18000, type: 'expense', category: 'RENT' },
  { id: 23, date: format(subDays(subMonths(today, 1), 2), 'yyyy-MM-dd'), description: 'Grocery Store', amount: -4100, type: 'expense', category: 'FOOD' },
  { id: 24, date: format(subDays(subMonths(today, 1), 5), 'yyyy-MM-dd'), description: 'Freelance Project', amount: 18000, type: 'income', category: 'FREELANCE' },
  { id: 25, date: format(subDays(subMonths(today, 1), 8), 'yyyy-MM-dd'), description: 'Shopping Mall', amount: -7200, type: 'expense', category: 'SHOPPING' },
  { id: 26, date: format(subDays(subMonths(today, 1), 10), 'yyyy-MM-dd'), description: 'Internet Bill', amount: -1299, type: 'expense', category: 'UTILITIES' },
  { id: 27, date: format(subDays(subMonths(today, 1), 12), 'yyyy-MM-dd'), description: 'Medical Test', amount: -2500, type: 'expense', category: 'HEALTH' },
  { id: 28, date: format(subDays(subMonths(today, 1), 15), 'yyyy-MM-dd'), description: 'Investment Return', amount: 6500, type: 'income', category: 'INVESTMENT' },
  { id: 29, date: format(subMonths(today, 2), 'yyyy-MM-dd'), description: 'Monthly Salary', amount: 85000, type: 'income', category: 'SALARY' },
  { id: 30, date: format(subMonths(today, 2), 'yyyy-MM-dd'), description: 'Rent Payment', amount: -18000, type: 'expense', category: 'RENT' },
  { id: 31, date: format(subDays(subMonths(today, 2), 3), 'yyyy-MM-dd'), description: 'Grocery Store', amount: -3800, type: 'expense', category: 'FOOD' },
  { id: 32, date: format(subDays(subMonths(today, 2), 6), 'yyyy-MM-dd'), description: 'Freelance Work', amount: 30000, type: 'income', category: 'FREELANCE' },
  { id: 33, date: format(subDays(subMonths(today, 2), 9), 'yyyy-MM-dd'), description: 'Online Courses', amount: -4500, type: 'expense', category: 'ENTERTAINMENT' },
  { id: 34, date: format(subDays(subMonths(today, 2), 11), 'yyyy-MM-dd'), description: 'Electricity Bill', amount: -1900, type: 'expense', category: 'UTILITIES' },
  { id: 35, date: format(subDays(subMonths(today, 2), 14), 'yyyy-MM-dd'), description: 'Clothing', amount: -5800, type: 'expense', category: 'SHOPPING' },
  { id: 36, date: format(subDays(subMonths(today, 2), 17), 'yyyy-MM-dd'), description: 'Stock Dividend', amount: 3800, type: 'income', category: 'INVESTMENT' },
];

export const getMonthlyData = (transactions) => {
  const monthMap = {};
  transactions.forEach(t => {
    const month = t.date.substring(0, 7);
    if (!monthMap[month]) monthMap[month] = { month, income: 0, expenses: 0, balance: 0 };
    if (t.type === 'income') monthMap[month].income += t.amount;
    else monthMap[month].expenses += Math.abs(t.amount);
  });
  return Object.values(monthMap)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map(m => ({ ...m, balance: m.income - m.expenses }));
};

export const getCategorySpending = (transactions) => {
  const catMap = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    if (!catMap[t.category]) catMap[t.category] = 0;
    catMap[t.category] += Math.abs(t.amount);
  });
  return Object.entries(catMap).map(([key, value]) => ({
    category: key,
    label: CATEGORIES[key]?.label || key,
    amount: value,
    color: CATEGORIES[key]?.color || '#888',
    icon: CATEGORIES[key]?.icon || '💰',
  })).sort((a, b) => b.amount - a.amount);
};
