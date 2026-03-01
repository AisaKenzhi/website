'use client'

import { Badge } from '@portfolio-50/ui'

export function RecentTransactions() {
  const transactions = [
    { id: 1, merchant: 'Apple Store', category: 'Shopping', amount: -1299, date: 'Today', icon: '📱' },
    { id: 2, merchant: 'Salary', category: 'Income', amount: 4250, date: 'Yesterday', icon: '💰' },
    { id: 3, merchant: 'Whole Foods', category: 'Food', amount: -156, date: 'Yesterday', icon: '🛒' },
    { id: 4, merchant: 'Uber', category: 'Transport', amount: -24, date: '2 days ago', icon: '🚗' },
    { id: 5, merchant: 'Netflix', category: 'Entertainment', amount: -15, date: '2 days ago', icon: '🎬' },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Recent Transactions</h3>
        <a href="#" className="text-sm text-neon-blue hover:underline">View All</a>
      </div>
      <div className="space-y-3">
        {transactions.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between py-2 border-b border-gray-700/50 last:border-0">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{tx.icon}</span>
              <div>
                <p className="font-medium">{tx.merchant}</p>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">{tx.category}</span>
                  <span className="text-xs text-gray-600">•</span>
                  <span className="text-xs text-gray-500">{tx.date}</span>
                </div>
              </div>
            </div>
            <span className={`font-medium ${tx.amount >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {tx.amount >= 0 ? '+' : ''}${Math.abs(tx.amount)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
