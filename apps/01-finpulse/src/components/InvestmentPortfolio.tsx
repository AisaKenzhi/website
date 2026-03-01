'use client'

import { Badge } from '@portfolio-50/ui'

export function InvestmentPortfolio() {
  const portfolio = {
    total: 45230,
    change: 8.4,
    allocations: [
      { name: 'Stocks', percentage: 60, value: 27138, color: '#3b82f6' },
      { name: 'Bonds', percentage: 25, value: 11307, color: '#0aff0a' },
      { name: 'Real Estate', percentage: 10, value: 4523, color: '#bc13fe' },
      { name: 'Cash', percentage: 5, value: 2262, color: '#ffd93d' },
    ],
  }

  return (
    <div className="bento-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Investments</h3>
        <Badge variant="success">+{portfolio.change}%</Badge>
      </div>
      <p className="text-2xl font-bold mb-4">${portfolio.total.toLocaleString()}</p>

      <div className="space-y-3">
        {portfolio.allocations.map((allocation) => (
          <div key={allocation.name} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: allocation.color }}
              />
              <span>{allocation.name}</span>
            </div>
            <div className="text-right">
              <p className="font-medium">${allocation.value.toLocaleString()}</p>
              <p className="text-xs text-gray-500">{allocation.percentage}%</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-700">
        <a href="#" className="text-sm text-neon-blue hover:underline">
          View Detailed Portfolio →
        </a>
      </div>
    </div>
  )
}
