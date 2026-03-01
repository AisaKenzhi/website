'use client'

import { useState } from 'react'
import { Button } from '@portfolio-50/ui'

export function AIInsightsWidget() {
  const [isLoading, setIsLoading] = useState(false)
  const [insight, setInsight] = useState('')

  const generateInsight = async () => {
    setIsLoading(true)
    // Simulating AI API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setInsight(
      "Based on your spending patterns, you could save an additional $340/month by switching to a high-yield savings account and consolidating your subscriptions. Your investment portfolio is well-diversified, but consider increasing your tech allocation by 5%."
    )
    setIsLoading(false)
  }

  return (
    <div className="bento-card md:col-span-2 lg:row-span-2">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-neon-purple/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-neon-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-semibold">AI Financial Advisor</h3>
          <p className="text-sm text-gray-400">Personalized insights powered by OpenAI</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-neon-purple/10 to-neon-blue/10 rounded-xl p-4 mb-4 min-h-[200px]">
        {insight ? (
          <p className="text-gray-300 leading-relaxed">{insight}</p>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500 text-center">
              Click &quot;Generate Insight&quot; to get personalized financial advice
            </p>
          </div>
        )}
      </div>

      <Button
        onClick={generateInsight}
        isLoading={isLoading}
        className="w-full bg-gradient-to-r from-neon-blue to-neon-purple border-0"
      >
        {isLoading ? 'Analyzing...' : 'Generate AI Insight'}
      </Button>

      <div className="mt-4 flex items-center justify-center space-x-4 text-xs text-gray-500">
        <span className="flex items-center">
          <span className="w-2 h-2 bg-green-400 rounded-full mr-1"></span>
          Plaid Connected
        </span>
        <span className="flex items-center">
          <span className="w-2 h-2 bg-green-400 rounded-full mr-1"></span>
          OpenAI Active
        </span>
      </div>
    </div>
  )
}
