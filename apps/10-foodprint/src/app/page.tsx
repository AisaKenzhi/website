'use client'
import { Button, Card, Badge } from '@portfolio-50/ui'

export default function Home() {
  const foods = [
    { name: 'Organic Bananas', carbon: '0.7 kg CO2e', score: 92, origin: 'Ecuador', image: '🍌' },
    { name: 'Grass-Fed Beef', carbon: '27 kg CO2e', score: 35, origin: 'USA', image: '🥩' },
    { name: 'Local Tomatoes', carbon: '0.5 kg CO2e', score: 95, origin: 'California', image: '🍅' },
    { name: 'Almond Milk', carbon: '1.2 kg CO2e', score: 78, origin: 'Spain', image: '🥛' },
  ]
  const weeklyStats = { total: '45.2 kg', avg: '6.5 kg/day', change: '-12%' }
  return (
    <main className="min-h-screen">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-eco-green to-eco-lime flex items-center justify-center text-xl">🌱</div>
            <span className="text-xl font-bold text-eco-green">FoodPrint</span>
          </div>
          <nav className="flex space-x-6 text-sm">
            {['Tracker', 'Scanner', 'Recipes', 'Impact', 'Challenges'].map(i => <a key={i} href="#" className="text-gray-600 hover:text-eco-green">{i}</a>)}
          </nav>
          <Button className="bg-eco-green">📷 Scan Product</Button>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Card className="mb-8 bg-gradient-to-r from-eco-green/10 to-eco-lime/10 border-eco-green/20">
          <h1 className="text-2xl font-bold mb-4">🌍 Your Weekly Carbon Footprint</h1>
          <div className="grid grid-cols-3 gap-4">
            <div><p className="text-gray-500 text-sm">Total</p><p className="text-3xl font-bold text-eco-green">{weeklyStats.total}</p></div>
            <div><p className="text-gray-500 text-sm">Daily Avg</p><p className="text-3xl font-bold text-eco-teal">{weeklyStats.avg}</p></div>
            <div><p className="text-gray-500 text-sm">vs Last Week</p><p className="text-3xl font-bold text-green-600">{weeklyStats.change}</p></div>
          </div>
        </Card>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <h3 className="text-lg font-semibold mb-4">Recent Scans</h3>
              <div className="space-y-4">
                {foods.map(f => (
                  <div key={f.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <span className="text-4xl">{f.image}</span>
                      <div>
                        <p className="font-medium">{f.name}</p>
                        <p className="text-sm text-gray-500">{f.origin}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{f.carbon}</p>
                      <Badge variant={f.score >= 80 ? 'success' : f.score >= 60 ? 'warning' : 'danger'}>Eco Score: {f.score}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div>
            <Card>
              <h3 className="text-lg font-semibold mb-4">🏆 Eco Challenges</h3>
              <div className="space-y-4">
                {[{ t: 'Meat-Free Week', p: 75, reward: '500 pts' }, { t: 'Local Only', p: 40, reward: '300 pts' }, { t: 'Zero Waste', p: 20, reward: '1000 pts' }].map(c => (
                  <div key={c.t} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between mb-2"><span className="font-medium">{c.t}</span><span className="text-sm text-eco-green">{c.reward}</span></div>
                    <div className="h-2 bg-gray-200 rounded-full"><div className="h-full bg-eco-green rounded-full" style={{ width: `${c.p}%` }} /></div>
                    <p className="text-xs text-gray-500 mt-1">{c.p}% complete</p>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="mt-4">
              <h3 className="text-lg font-semibold mb-4">📍 Nearby Recycling</h3>
              <div className="h-40 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                Map Integration
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
