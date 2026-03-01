'use client'

import { Button, Card, Badge } from '@portfolio-50/ui'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-xl">🛡️</div>
            <span className="text-xl font-bold">InsureTech Pro</span>
          </div>
          <nav className="flex space-x-6 text-sm">
            {['Dashboard', 'Features', 'Analytics', 'Settings'].map(i => (
              <a key={i} href="#" className="text-gray-600 hover:text-primary-500">{i}</a>
            ))}
          </nav>
          <Button className="bg-primary-500">Get Started</Button>
        </div>
      </header>
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Card className="mb-8">
          <h1 className="text-3xl font-bold mb-4">🛡️ Welcome to InsureTech Pro</h1>
          <p className="text-gray-600 mb-6">InsurTech platform with modern features and integrations.</p>
          <div className="flex gap-4">
            <Button className="bg-primary-500">Learn More</Button>
            <Button variant="outline">Documentation</Button>
          </div>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <h3 className="font-semibold mb-2">📊 Analytics</h3>
            <p className="text-sm text-gray-500">Real-time data and insights</p>
          </Card>
          <Card>
            <h3 className="font-semibold mb-2">🔗 Integrations</h3>
            <p className="text-sm text-gray-500">Connect with your favorite tools</p>
          </Card>
          <Card>
            <h3 className="font-semibold mb-2">🚀 Performance</h3>
            <p className="text-sm text-gray-500">Optimized for speed</p>
          </Card>
        </div>
      </div>
    </main>
  )
}
