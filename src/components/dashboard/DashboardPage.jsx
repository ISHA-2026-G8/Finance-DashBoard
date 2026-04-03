import React from 'react';
import WelcomeBanner from './WelcomeBanner';
import QuickActions from './QuickActions';
import SummaryCards from './SummaryCards';
import BalanceTrend from './BalanceTrend';
import SpendingBreakdown from './SpendingBreakdown';
import RecentTransactions from './RecentTransactions';
import SavingsGoals from './SavingsGoals';
import ActivityHeatmap from './ActivityHeatmap';
import BudgetTracker from './BudgetTracker';

export default function DashboardPage() {
  return (
    <div>
      <WelcomeBanner />
      <QuickActions />
      <SummaryCards />

      <div className="charts-grid">
        <BalanceTrend />
        <SpendingBreakdown />
      </div>

      {/* Goals + Activity heatmap */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        <SavingsGoals />
        <ActivityHeatmap />
      </div>

      {/* Recent transactions + Budget tracker */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
        <RecentTransactions />
        <BudgetTracker />
      </div>
    </div>
  );
}
