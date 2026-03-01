'use client'

import { Chart } from '@portfolio-50/ui'

export function SpendingWidget() {
  const categories = [
    { name: 'Shopping', amount: 1250, color: '#bc13fe' },
    { name: 'Food', amount: 680, color: '#00f3ff' },
    { name: 'Transport', amount: 320, color: '#0aff0a' },
    { name: 'Utilities', amount: 450, color: '#ff6b6b' },
    { name: 'Entertainment', amount: 280, color: '#ffd93d' },
  ]

  const total = categories.reduce((sum, cat) => sum + cat.amount, 0)

  return (
    <div className="bento-card">
      <h3 className="text-lg font-semibold mb-4">Spending by Category</h3>
      <div className="space-y-3">
        {categories.map((category) => (
          <div key={category.name}>
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-gray-400">{category.name}</span>
              <span className="font-medium">${category.amount}</span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(category.amount / total) * 100}%`,
                  backgroundColor: category.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
