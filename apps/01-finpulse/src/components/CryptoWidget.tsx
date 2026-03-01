'use client'

import { Badge } from '@portfolio-50/ui'

export function CryptoWidget() {
  const crypto = [
    { name: 'Bitcoin', symbol: 'BTC', amount: 0.45, value: 19125, change: 2.4 },
    { name: 'Ethereum', symbol: 'ETH', amount: 3.2, value: 7680, change: -1.2 },
    { name: 'Solana', symbol: 'SOL', amount: 45, value: 4725, change: 5.8 },
  ]

  const totalValue = crypto.reduce((sum, c) => sum + c.value, 0)

  return (
    <div className="bento-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Crypto</h3>
        <Badge variant="success">+3.2%</Badge>
      </div>
      <p className="text-2xl font-bold mb-4">${totalValue.toLocaleString()}</p>
      <div className="space-y-3">
        {crypto.map((coin) => (
          <div key={coin.symbol} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-xs font-bold">
                {coin.symbol[0]}
              </div>
              <div>
                <p className="font-medium">{coin.name}</p>
                <p className="text-xs text-gray-500">{coin.amount} {coin.symbol}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-medium">${coin.value.toLocaleString()}</p>
              <p className={`text-xs ${coin.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {coin.change >= 0 ? '+' : ''}{coin.change}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
