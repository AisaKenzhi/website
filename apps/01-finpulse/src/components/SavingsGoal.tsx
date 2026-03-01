'use client'

import { useState } from 'react'
import { Button, Badge } from '@portfolio-50/ui'

export function SavingsGoal() {
  const goal = {
    name: 'Emergency Fund',
    target: 50000,
    current: 32450,
    deadline: 'Dec 2024',
  }

  const percentage = (goal.current / goal.target) * 100
  const [monthlyContribution, setMonthlyContribution] = useState(500)

  return (
    <div className="bento-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">💰 {goal.name}</h3>
        <Badge variant="info">{goal.deadline}</Badge>
      </div>

      <div className="mb-4">
        <div className="flex items-end justify-between mb-2">
          <span className="text-3xl font-bold">${goal.current.toLocaleString()}</span>
          <span className="text-gray-400">of ${goal.target.toLocaleString()}</span>
        </div>
        <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="text-sm text-gray-400 mt-2">{Math.round(percentage)}% achieved</p>
      </div>

      <div className="bg-gray-700/50 rounded-lg p-3 mb-4">
        <p className="text-xs text-gray-400 mb-2">Monthly Contribution</p>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMonthlyContribution(Math.max(100, monthlyContribution - 100))}
          >
            -
          </Button>
          <span className="flex-1 text-center font-semibold">${monthlyContribution}</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMonthlyContribution(monthlyContribution + 100)}
          >
            +
          </Button>
        </div>
      </div>

      <p className="text-xs text-gray-500 text-center">
        At this rate, you&apos;ll reach your goal by <span className="text-neon-blue">August 2025</span>
      </p>
    </div>
  )
}
