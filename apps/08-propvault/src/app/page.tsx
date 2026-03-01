'use client'
import { Button, Card, Badge } from '@portfolio-50/ui'

export default function Home() {
  const properties = [
    { id: 1, address: '123 Ocean Drive, Miami', price: '$2,450,000', beds: 4, baths: 3, sqft: 3200, type: 'House', image: '🏠' },
    { id: 2, address: '456 Park Ave, New York', price: '$1,890,000', beds: 2, baths: 2, sqft: 1800, type: 'Apartment', image: '🏢' },
    { id: 3, address: '789 Hill Road, LA', price: '$3,200,000', beds: 5, baths: 4, sqft: 4500, type: 'Villa', image: '🏡' },
    { id: 4, address: '321 Lake View, Chicago', price: '$980,000', beds: 3, baths: 2, sqft: 2100, type: 'Condo', image: '🏘️' },
  ]
  return (
    <main className="min-h-screen">
      <header className="border-b border-white/10 sticky top-0 z-50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-prop-blue to-prop-emerald flex items-center justify-center text-xl">🏠</div>
            <span className="text-xl font-bold">PropVault</span>
          </div>
          <nav className="hidden md:flex space-x-6 text-sm">
            {['Buy', 'Rent', 'Sell', '3D Tours', 'AR View', 'Agents'].map(i => <a key={i} href="#" className="hover:text-prop-blue">{i}</a>)}
          </nav>
          <div className="flex space-x-3">
            <Button variant="outline" className="border-white/30">List Property</Button>
            <Button className="bg-prop-blue">Sign In</Button>
          </div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Card className="mb-8 bg-gradient-to-r from-prop-blue/20 to-prop-emerald/20 border-white/10">
          <h1 className="text-3xl font-bold mb-4">Find Your Dream Home 🏡</h1>
          <p className="text-gray-400 mb-6">Explore properties with immersive 3D tours and AR furniture visualization</p>
          <div className="flex gap-4">
            <input type="text" placeholder="Location, address, or ZIP" className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-prop-blue" />
            <select className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none">
              <option>Property Type</option>
              <option>House</option>
              <option>Apartment</option>
              <option>Condo</option>
            </select>
            <select className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none">
              <option>Price Range</option>
              <option>Under $500K</option>
              <option>$500K - $1M</option>
              <option>$1M+</option>
            </select>
            <Button className="bg-prop-blue px-8">Search</Button>
          </div>
        </Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Featured Properties</h2>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" className="border-white/30">🏠 Houses</Button>
            <Button variant="outline" size="sm" className="border-white/30">🏢 Apartments</Button>
            <Button variant="outline" size="sm" className="border-white/30">🏘️ Condos</Button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map(p => (
            <Card key={p.id} className="bg-white/5 border-white/10 overflow-hidden group cursor-pointer hover:border-prop-blue transition-colors">
              <div className="aspect-square bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                {p.image}
              </div>
              <div className="p-4">
                <p className="text-prop-blue font-bold text-lg">{p.price}</p>
                <p className="text-sm text-gray-400 truncate">{p.address}</p>
                <div className="flex items-center justify-between mt-3 text-sm text-gray-500">
                  <span>{p.beds} beds</span>
                  <span>{p.baths} baths</span>
                  <span>{p.sqft.toLocaleString()} sqft</span>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" className="flex-1 bg-prop-blue">3D Tour</Button>
                  <Button size="sm" variant="outline" className="border-white/30 flex-1">AR View</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
}
