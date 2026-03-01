'use client'

import { Card, Chart, Badge } from '@portfolio-50/ui'
import { SpendingWidget } from './SpendingWidget'
import { AIInsightsWidget } from './AIInsightsWidget'
import { CryptoWidget } from './CryptoWidget'
import { BudgetWidget } from './BudgetWidget'
import { RecentTransactions } from './RecentTransactions'
import { SavingsGoal } from './SavingsGoal'
import { InvestmentPortfolio } from './InvestmentPortfolio'

export function Dashboard() {
  const totalBalance = 124563.89
  const monthlyIncome = 8500
  const monthlyExpenses = 4230
  const savingsRate = 45

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, Alex 👋</h1>
        <p className="text-gray-400">Here&apos;s your financial overview for today</p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Balance - Large Card */}
        <div className="bento-card-large">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-gray-400 text-sm mb-1">Total Balance</p>
              <h2 className="text-4xl font-bold neon-text">${totalBalance.toLocaleString()}</h2>
            </div>
            <Badge variant="success">+12.5%</Badge>
          </div>
          <Chart
            type="area"
            data={[
              { label: 'Mon', value: 118000 },
              { label: 'Tue', value: 119500 },
              { label: 'Wed', value: 121000 },
              { label: 'Thu', value: 120200 },
              { label: 'Fri', value: 122800 },
              { label: 'Sat', value: 123500 },
              { label: 'Sun', value: 124563 },
            ]}
            color="#00f3ff"
            height={180}
          />
        </div>

        {/* Monthly Income */}
        <div className="bento-card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span className="text-gray-400">Monthly Income</span>
          </div>
          <p className="text-2xl font-bold text-green-400">${monthlyIncome.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-2">+8% vs last month</p>
        </div>

        {/* Monthly Expenses */}
        <div className="bento-card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </div>
            <span className="text-gray-400">Monthly Expenses</span>
          </div>
          <p className="text-2xl font-bold text-red-400">${monthlyExpenses.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-2">-3% vs last month</p>
        </div>

        {/* AI Insights - Large Card */}
        <AIInsightsWidget />

        {/* Spending by Category */}
        <SpendingWidget />

        {/* Budget Progress */}
        <BudgetWidget />

        {/* Crypto Holdings */}
        <CryptoWidget />

        {/* Savings Goal */}
        <SavingsGoal />

        {/* Recent Transactions */}
        <div className="bento-card md:col-span-2">
          <RecentTransactions />
        </div>

        {/* Investment Portfolio */}
        <InvestmentPortfolio />
      </div>
    </div>
  )
}
