'use client'

import { useState } from 'react'
import { Button, Card, Badge } from '@portfolio-50/ui'

export default function Home() {
  const [activeTab, setActiveTab] = useState('portfolio')

  const portfolio = [
    { symbol: 'BTC', name: 'Bitcoin', amount: 0.45, value: 19125, price: 42500, change: 2.4 },
    { symbol: 'ETH', name: 'Ethereum', amount: 3.2, value: 7680, price: 2400, change: -1.2 },
    { symbol: 'SOL', name: 'Solana', amount: 45, value: 4725, price: 105, change: 5.8 },
    { symbol: 'AVAX', name: 'Avalanche', amount: 28, value: 1120, price: 40, change: 3.2 },
  ]

  const aiSignals = [
    { symbol: 'BTC', action: 'BUY', confidence: 87, entry: 42000, target: 48000, stopLoss: 39000 },
    { symbol: 'ETH', action: 'HOLD', confidence: 65, entry: 2350, target: 2800, stopLoss: 2100 },
    { symbol: 'SOL', action: 'STRONG BUY', confidence: 92, entry: 100, target: 150, stopLoss: 85 },
  ]

  const totalValue = portfolio.reduce((sum, c) => sum + c.value, 0)
  const totalChange = 4.2

  return (
    <main className="min-h-screen bg-gradient-to-b from-crypto-dark to-black">
      {/* Header */}
      <header className="border-b border-crypto-green/20 bg-crypto-dark/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-crypto-green to-crypto-blue flex items-center justify-center">
                <span className="text-xl">🪙</span>
              </div>
              <span className="text-xl font-bold cyberpunk-text">CryptoNest</span>
            </div>
            <nav className="flex space-x-6">
              {['portfolio', 'signals', 'wallet', 'analytics'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`capitalize ${activeTab === tab ? 'text-crypto-green' : 'text-gray-400'}`}
                >
                  {tab}
                </button>
              ))}
            </nav>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" className="border-crypto-green/50 text-crypto-green">
                Connect Wallet
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Portfolio Value */}
        <div className="cyberpunk-card mb-8">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-400 mb-2">Total Portfolio Value</p>
              <h1 className="text-4xl font-bold cyberpunk-text">${totalValue.toLocaleString()}</h1>
              <p className={`mt-2 ${totalChange >= 0 ? 'text-crypto-green' : 'text-red-500'}`}>
                {totalChange >= 0 ? '▲' : '▼'} {totalChange}% (24h)
              </p>
            </div>
            <div className="flex space-x-3">
              <Button className="bg-crypto-green text-black hover:bg-crypto-green/80">Deposit</Button>
              <Button variant="outline" className="border-crypto-green/50 text-crypto-green">Withdraw</Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Holdings */}
          <div className="lg:col-span-2">
            <Card className="cyberpunk-card border-0">
              <h3 className="text-lg font-semibold mb-4 text-crypto-green">Your Holdings</h3>
              <div className="space-y-4">
                {portfolio.map((coin) => (
                  <div key={coin.symbol} className="flex items-center justify-between p-4 bg-crypto-dark/50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-crypto-green/20 to-crypto-blue/20 flex items-center justify-center font-bold">
                        {coin.symbol[0]}
                      </div>
                      <div>
                        <p className="font-semibold">{coin.name}</p>
                        <p className="text-sm text-gray-400">{coin.amount} {coin.symbol}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${coin.value.toLocaleString()}</p>
                      <p className={`text-sm ${coin.change >= 0 ? 'text-crypto-green' : 'text-red-500'}`}>
                        {coin.change >= 0 ? '+' : ''}{coin.change}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* AI Signals */}
          <div>
            <Card className="cyberpunk-card border-0 bg-gradient-to-b from-crypto-purple/10 to-crypto-dark">
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-2xl">🤖</span>
                <h3 className="text-lg font-semibold text-crypto-purple">AI Trading Signals</h3>
              </div>
              <div className="space-y-4">
                {aiSignals.map((signal) => (
                  <div key={signal.symbol} className="p-4 bg-crypto-dark/80 rounded-lg border border-crypto-purple/30">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold">{signal.symbol}</span>
                      <Badge variant={signal.action === 'BUY' || signal.action === 'STRONG BUY' ? 'success' : 'neutral'}>
                        {signal.action}
                      </Badge>
                    </div>
                    <div className="mb-2">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Confidence</span>
                        <span className="text-crypto-green">{signal.confidence}%</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-crypto-green to-crypto-blue" style={{ width: `${signal.confidence}%` }} />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-gray-400">Entry</span>
                        <p className="font-medium">${signal.entry.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Target</span>
                        <p className="text-crypto-green">${signal.target.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Stop</span>
                        <p className="text-red-500">${signal.stopLoss.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4 bg-crypto-purple hover:bg-crypto-purple/80">
                Generate More Signals
              </Button>
            </Card>
          </div>
        </div>

        {/* Market Overview */}
        <Card className="cyberpunk-card border-0 mt-6">
          <h3 className="text-lg font-semibold mb-4">Market Overview</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Global Market Cap', value: '$1.68T', change: 2.1 },
              { label: '24h Volume', value: '$84.2B', change: -5.3 },
              { label: 'BTC Dominance', value: '51.2%', change: 0.4 },
              { label: 'Fear & Greed', value: '72 - Greed', change: 3 },
            ].map((stat) => (
              <div key={stat.label} className="p-4 bg-crypto-dark/50 rounded-lg">
                <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                <p className="text-xl font-bold">{stat.value}</p>
                <p className={`text-sm ${stat.change >= 0 ? 'text-crypto-green' : 'text-red-500'}`}>
                  {stat.change >= 0 ? '▲' : '▼'} {Math.abs(stat.change)}%
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </main>
  )
}
