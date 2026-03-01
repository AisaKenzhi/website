'use client'

import { Button, Card, Badge, Table } from '@portfolio-50/ui'

export default function Home() {
  const shipments = [
    { id: 'SH-001', origin: 'Shanghai, CN', destination: 'Los Angeles, US', status: 'In Transit', eta: 'Mar 15', progress: 65 },
    { id: 'SH-002', origin: 'Berlin, DE', destination: 'New York, US', status: 'Customs', eta: 'Mar 12', progress: 80 },
    { id: 'SH-003', origin: 'Tokyo, JP', destination: 'London, UK', status: 'Delivered', eta: 'Mar 8', progress: 100 },
    { id: 'SH-004', origin: 'Mumbai, IN', destination: 'Dubai, AE', status: 'Pending', eta: 'Mar 20', progress: 10 },
  ]

  const stats = [
    { label: 'Active Shipments', value: '1,247', change: '+12%' },
    { label: 'On-Time Delivery', value: '94.2%', change: '+2.1%' },
    { label: 'Avg. Transit Time', value: '12.4 days', change: '-1.2 days' },
    { label: 'CO2 Saved', value: '45.2 tons', change: '+8%' },
  ]

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-logistics-blue flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
              </svg>
            </div>
            <span className="text-xl font-bold text-logistics-blue">LogiChain</span>
          </div>
          <nav className="flex space-x-6">
            {['Dashboard', 'Shipments', 'Fleet', 'Analytics', 'Blockchain'].map((item) => (
              <a key={item} href="#" className="text-gray-600 hover:text-logistics-blue">{item}</a>
            ))}
          </nav>
          <Button className="bg-logistics-blue">New Shipment</Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} padding="md">
              <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-green-600">{stat.change}</p>
            </Card>
          ))}
        </div>

        {/* Map Placeholder */}
        <Card className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Live Shipment Tracking</h3>
            <Badge variant="success">● Live</Badge>
          </div>
          <div className="h-64 bg-gradient-to-br from-blue-50 to-teal-50 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-400">
              <svg className="w-16 h-16 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p>Interactive Map (Google Maps / HERE Integration)</p>
            </div>
          </div>
        </Card>

        {/* Shipments Table */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Shipments</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <Table
            data={shipments}
            columns={[
              { key: 'id', header: 'Shipment ID' },
              { key: 'origin', header: 'Origin' },
              { key: 'destination', header: 'Destination' },
              {
                key: 'status',
                header: 'Status',
                render: (value: string) => (
                  <Badge variant={value === 'Delivered' ? 'success' : value === 'In Transit' ? 'info' : 'warning'}>
                    {value}
                  </Badge>
                ),
              },
              { key: 'eta', header: 'ETA' },
              {
                key: 'progress',
                header: 'Progress',
                render: (value: number) => (
                  <div className="w-24">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-logistics-teal" style={{ width: `${value}%` }} />
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </Card>
      </div>
    </main>
  )
}
