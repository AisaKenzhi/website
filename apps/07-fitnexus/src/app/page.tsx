'use client'
import { Button, Card, Badge } from '@portfolio-50/ui'

export default function Home() {
  const workouts = [
    { id: 1, name: 'Morning HIIT', duration: '25 min', calories: 320, level: 'Advanced', icon: '🔥' },
    { id: 2, name: 'Yoga Flow', duration: '45 min', calories: 180, level: 'Beginner', icon: '🧘' },
    { id: 3, name: 'Strength Training', duration: '60 min', calories: 450, level: 'Intermediate', icon: '💪' },
  ]
  const stats = [{ l: 'Workouts', v: '24' }, { l: 'Calories', v: '8,420' }, { l: 'Minutes', v: '890' }, { l: 'Streak', v: '12 days' }]
  return (
    <main className="min-h-screen">
      <header className="border-b border-white/10 sticky top-0 z-50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-fit-orange to-fit-pink flex items-center justify-center text-xl">💪</div>
            <span className="text-xl font-bold">FitNexus</span>
          </div>
          <nav className="flex space-x-6 text-sm">
            {['Workouts', 'Progress', 'Nutrition', 'AI Coach'].map(i => <a key={i} href="#" className="hover:text-fit-orange">{i}</a>)}
          </nav>
          <Button className="bg-gradient-to-r from-fit-orange to-fit-pink">Start Workout</Button>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <Card key={s.l} className="bg-white/5 border-white/10">
              <p className="text-gray-400 text-sm">{s.l}</p>
              <p className="text-2xl font-bold text-fit-orange">{s.v}</p>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="bg-white/5 border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Today&apos;s Workouts</h3>
                <Badge variant="success">AI Coach Active</Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {workouts.map(w => (
                  <div key={w.id} className="p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer">
                    <span className="text-4xl">{w.icon}</span>
                    <h4 className="font-semibold mt-2">{w.name}</h4>
                    <p className="text-sm text-gray-400">{w.duration} • {w.calories} cal</p>
                    <Badge variant={w.level === 'Advanced' ? 'danger' : w.level === 'Intermediate' ? 'warning' : 'success'}>{w.level}</Badge>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="bg-white/5 border-white/10 mt-6">
              <h3 className="text-lg font-semibold mb-4">🎥 AI Form Analysis</h3>
              <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <span className="text-6xl">📹</span>
                  <p className="mt-4 text-gray-400">Enable camera for real-time form correction</p>
                  <Button className="mt-4 bg-fit-green">Start Camera Analysis</Button>
                </div>
              </div>
            </Card>
          </div>
          <div>
            <Card className="bg-white/5 border-white/10">
              <h3 className="text-lg font-semibold mb-4">Weekly Progress</h3>
              <div className="space-y-4">
                {[{ d: 'Mon', v: 80 }, { d: 'Tue', v: 65 }, { d: 'Wed', v: 90 }, { d: 'Thu', v: 45 }, { d: 'Fri', v: 100 }, { d: 'Sat', v: 70 }, { d: 'Sun', v: 55 }].map(d => (
                  <div key={d.d} className="flex items-center space-x-3">
                    <span className="text-sm w-8">{d.d}</span>
                    <div className="flex-1 h-8 bg-gray-700 rounded-lg overflow-hidden">
                      <div className="h-full bg-gradient-to-t from-fit-orange to-fit-pink" style={{ width: `${d.v}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
