# FinFlow — Finance Dashboard

A clean, interactive, and feature-rich personal finance dashboard built with React.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v16 or above
- npm or yarn

### Installation & Running

```bash
# 1. Clone or extract the project
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm start

# The app opens at http://localhost:3000
```

### Build for Production

```bash
npm run build
```

---

## 📁 Folder Structure

```
finance-dashboard/
├── public/
│   └── index.html                  # HTML shell
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Sidebar.jsx         # Navigation sidebar
│   │   │   └── Topbar.jsx          # Top header bar
│   │   ├── dashboard/
│   │   │   ├── DashboardPage.jsx   # Dashboard overview
│   │   │   ├── SummaryCards.jsx    # Balance/Income/Expense cards
│   │   │   ├── BalanceTrend.jsx    # Area chart - time-based
│   │   │   ├── SpendingBreakdown.jsx # Donut chart - categorical
│   │   │   └── RecentTransactions.jsx # Latest 5 transactions
│   │   ├── transactions/
│   │   │   ├── TransactionsPage.jsx  # Full transactions list
│   │   │   └── TransactionModal.jsx  # Add/Edit modal
│   │   └── insights/
│   │       └── InsightsPage.jsx    # Insights & analytics
│   ├── context/
│   │   └── AppContext.jsx          # Global state (useReducer)
│   ├── data/
│   │   └── transactions.js         # Mock data + helpers
│   ├── App.jsx                     # Root component
│   ├── index.js                    # Entry point
│   └── index.css                   # Global styles + design tokens
├── package.json
└── README.md
```

---

## ✨ Features

### Dashboard Overview
- **Summary Cards** — Total Balance, Total Income, Total Expenses with savings rate
- **Balance Trend** — Area chart showing income/expenses/balance over months
- **Spending Breakdown** — Donut chart with interactive category highlights + progress bars
- **Recent Transactions** — Last 5 transactions with quick view-all link

### Transactions Section
- Full list of all transactions with date, description, category, type, amount
- **Search** — Live search by description or category
- **Filters** — Filter by type (income/expense), category, and date range (7d/30d/90d/all)
- **Sorting** — Click column headers to sort by date, description, or amount
- **Add Transaction** (Admin only) — Modal form with validation
- **Edit Transaction** (Admin only) — Pre-filled form
- **Delete Transaction** (Admin only) — Confirmation dialog

### Role-Based UI
- **Admin** — Full access: view, add, edit, delete transactions
- **Viewer** — Read-only: can view all data but cannot modify it
- Switch roles via the dropdown in the top bar

### Insights
- Highest spending category
- Savings rate with health indicator
- Income vs Expenses ratio
- Months tracked & transaction count
- Monthly comparison bar chart
- Category spending ranked with progress bars

### Additional
- **Dark Mode** — Toggle via sun/moon icon; persists in localStorage
- **Data Persistence** — Transactions, role, dark mode saved to localStorage
- **CSV Export** — Download all transactions as a CSV file
- **Responsive** — Works on mobile, tablet, and desktop
- **Empty States** — Graceful handling of no-data scenarios

---

## 🎨 Design Decisions

- **Fonts**: Syne (headings, bold displays) + DM Sans (body text)
- **Color Palette**: Deep charcoal sidebar (#0F0E17), warm off-white base (#F5F4F0), coral accent (#FF5733)
- **CSS Variables**: Full theming via `:root[data-theme]` — easily extendable
- **Animations**: Subtle slide-in animations, hover lifts on cards
- **No external UI library** — 100% custom CSS for full control

---

## 🧰 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| useReducer + Context | State management |
| Recharts | Charts (Area, Bar, Pie) |
| date-fns | Date formatting |
| lucide-react | Icons |
| localStorage | Data persistence |

---

## 🔮 Possible Enhancements

- Backend integration (REST/GraphQL)
- Authentication with JWT
- Budget goals and alerts
- Recurring transaction detection
- Multiple account/wallet support
- PDF report generation
