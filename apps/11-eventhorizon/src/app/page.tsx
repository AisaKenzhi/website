'use client'
import { Button, Card, Badge } from '@portfolio-50/ui'

export default function Home() {
  const events = [
    { id: 1, name: 'Tech Summit 2024', date: 'Mar 15-17', attendees: 2400, status: 'Live', image: '🎤' },
    { id: 2, name: 'AI Conference', date: 'Apr 5-7', attendees: 1800, status: 'Upcoming', image: '🤖' },
    { id: 3, name: 'Startup Pitch', date: 'Mar 22', attendees: 500, status: 'Upcoming', image: '🚀' },
  ]
  const sessions = [
    { title: 'Keynote: Future of AI', speaker: 'Dr. Sarah Chen', time: '10:00 AM', attendees: 850 },
    { title: 'Panel: Web3 Trends', speaker: 'Industry Leaders', time: '2:00 PM', attendees: 420 },
    { title: 'Workshop: React 19', speaker: 'Dan Abramov', time: '4:00 PM', attendees: 200 },
  ]
  return (
    <main className="min-h-screen">
      <header className="border-b border-white/10 sticky top-0 z-50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-event-purple to-event-pink flex items-center justify-center text-xl">🎪</div>
            <span className="text-xl font-bold">EventHorizon</span>
          </div>
          <nav className="flex space-x-6 text-sm">
            {['Events', 'Schedule', 'Networking', 'Sponsors', 'Profile'].map(i => <a key={i} href="#" className="hover:text-event-pink">{i}</a>)}
          </nav>
          <Button className="bg-gradient-to-r from-event-purple to-event-pink">Create Event</Button>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Card className="mb-8 bg-gradient-to-r from-event-purple/20 to-event-pink/20 border-white/10">
          <h1 className="text-3xl font-bold mb-4">🎯 Welcome to EventHorizon</h1>
          <p className="text-gray-300 mb-6">Interactive conferences with AI-powered networking and real-time engagement</p>
          <div className="flex gap-4">
            <Button className="bg-event-purple">Browse Events</Button>
            <Button variant="outline" className="border-white/30">My Tickets</Button>
          </div>
        </Card>
        <h2 className="text-xl font-bold mb-4">🔴 Live & Upcoming Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {events.map(e => (
            <Card key={e.id} className="bg-white/5 border-white/10 hover:border-event-pink transition-colors cursor-pointer">
              <div className="text-5xl mb-4">{e.image}</div>
              <h3 className="font-bold text-lg">{e.name}</h3>
              <p className="text-sm text-gray-400">{e.date}</p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm text-gray-500">{e.attendees.toLocaleString()} attendees</span>
                <Badge variant={e.status === 'Live' ? 'danger' : 'info'}>{e.status}</Badge>
              </div>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="bg-white/5 border-white/10">
              <h3 className="text-lg font-semibold mb-4">📅 Today&apos;s Schedule</h3>
              <div className="space-y-4">
                {sessions.map((s, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div>
                      <p className="font-medium">{s.title}</p>
                      <p className="text-sm text-gray-400">{s.speaker} • {s.time}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-500">{s.attendends} attending</span>
                      <Button size="sm" className="bg-event-purple">Join</Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div>
            <Card className="bg-white/5 border-white/10">
              <h3 className="text-lg font-semibold mb-4">🤖 AI Networking</h3>
              <p className="text-sm text-gray-400 mb-4">Get matched with attendees based on your interests and goals</p>
              <div className="space-y-3">
                {[{ n: 'Alex Chen', r: 'CTO @ Startup', m: '95%' }, { n: 'Maria Garcia', r: 'VC Partner', m: '88%' }, { n: 'John Kim', r: 'Product Lead', m: '82%' }].map(p => (
                  <div key={p.n} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div>
                      <p className="font-medium">{p.n}</p>
                      <p className="text-xs text-gray-400">{p.r}</p>
                    </div>
                    <Badge variant="success">{p.m} match</Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4 bg-event-pink">Find More Matches</Button>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
