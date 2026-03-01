'use client'

import { useState } from 'react'
import { Button, Card, Badge } from '@portfolio-50/ui'

export default function Home() {
  const [level, setLevel] = useState(5)
  const [xp, setXp] = useState(2450)
  const [xpToNext, setXpToNext] = useState(3000)

  const courses = [
    { id: 1, title: 'JavaScript Mastery', progress: 75, lessons: 24, completed: 18, xp: 1200, icon: '🟨' },
    { id: 2, title: 'React Advanced', progress: 45, lessons: 20, completed: 9, xp: 650, icon: '⚛️' },
    { id: 3, title: 'Node.js Backend', progress: 30, lessons: 18, completed: 5, xp: 400, icon: '🟩' },
    { id: 4, title: 'Three.js 3D', progress: 10, lessons: 15, completed: 2, xp: 200, icon: '🎮' },
  ]

  const achievements = [
    { id: 1, title: 'First Steps', description: 'Complete your first lesson', icon: '🏆', unlocked: true },
    { id: 2, title: 'Week Warrior', description: '7 day streak', icon: '🔥', unlocked: true },
    { id: 3, title: 'Code Master', description: 'Complete 100 lessons', icon: '💻', unlocked: false },
    { id: 4, title: 'Speed Learner', description: 'Finish course in 1 week', icon: '⚡', unlocked: false },
  ]

  const leaderboard = [
    { rank: 1, name: 'Alex Chen', xp: 15420, avatar: '🧑‍💻' },
    { rank: 2, name: 'Sarah Kim', xp: 14890, avatar: '👩‍🎓' },
    { rank: 3, name: 'Mike Johnson', xp: 13560, avatar: '👨‍💼' },
    { rank: 4, name: 'You', xp: xp, avatar: '🎯', isUser: true },
  ]

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-game-purple to-game-pink flex items-center justify-center text-xl">🎓</div>
              <span className="text-xl font-bold">EduVerse</span>
            </div>
            <nav className="hidden md:flex space-x-6">
              {['Dashboard', 'Courses', 'VR Classes', 'Leaderboard', 'Achievements'].map((item) => (
                <a key={item} href="#" className="text-gray-300 hover:text-white transition-colors">{item}</a>
              ))}
            </nav>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-400">Level {level}</p>
                <div className="xp-bar w-32">
                  <div className="xp-fill" style={{ width: `${(xp / xpToNext) * 100}%` }} />
                </div>
              </div>
              <Button className="bg-gradient-to-r from-game-purple to-game-pink">Go Premium</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="glass-card p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2">Welcome back, Student! 🚀</h1>
              <p className="text-gray-400">You&apos;re on a 7-day streak! Keep it up!</p>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-game-green">7</p>
                <p className="text-sm text-gray-400">Day Streak</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-game-blue">{xp.toLocaleString()}</p>
                <p className="text-sm text-gray-400">Total XP</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-game-pink">{level}</p>
                <p className="text-sm text-gray-400">Level</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Courses */}
          <div className="lg:col-span-2">
            <Card className="glass-card border-0">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Your Courses</h3>
                <Button variant="ghost" size="sm">View All</Button>
              </div>
              <div className="space-y-4">
                {courses.map((course) => (
                  <div key={course.id} className="p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer">
                    <div className="flex items-center space-x-4">
                      <span className="text-4xl">{course.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{course.title}</h4>
                          <Badge variant="info">+{course.xp} XP</Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-400 mb-2">
                          <span>{course.completed}/{course.lessons} lessons</span>
                          <span>•</span>
                          <span>{course.progress}% complete</span>
                        </div>
                        <div className="xp-bar">
                          <div className="xp-fill" style={{ width: `${course.progress}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Leaderboard */}
          <div>
            <Card className="glass-card border-0">
              <h3 className="text-lg font-semibold mb-4">🏆 Leaderboard</h3>
              <div className="space-y-3">
                {leaderboard.map((user) => (
                  <div
                    key={user.rank}
                    className={`flex items-center space-x-3 p-3 rounded-lg ${user.isUser ? 'bg-white/10' : ''}`}
                  >
                    <span className={`w-6 text-center font-bold ${user.rank <= 3 ? 'text-game-pink' : 'text-gray-400'}`}>
                      {user.rank}
                    </span>
                    <span className="text-2xl">{user.avatar}</span>
                    <span className="flex-1 font-medium">{user.name}</span>
                    <span className="text-sm text-gray-400">{user.xp.toLocaleString()} XP</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Achievements */}
        <Card className="glass-card border-0 mt-6">
          <h3 className="text-lg font-semibold mb-4">🎖️ Achievements</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`p-4 rounded-xl text-center ${achievement.unlocked ? 'bg-gradient-to-br from-game-purple/20 to-game-pink/20' : 'bg-gray-800/50 opacity-50'}`}
              >
                <span className="text-4xl">{achievement.icon}</span>
                <p className="font-medium mt-2">{achievement.title}</p>
                <p className="text-sm text-gray-400">{achievement.description}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* VR Classes CTA */}
        <Card className="glass-card border-0 mt-6 bg-gradient-to-r from-game-purple/20 to-game-blue/20">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">🥽 VR Classes Available</h3>
              <p className="text-gray-400">Experience immersive learning with Meta Quest support</p>
            </div>
            <Button className="bg-gradient-to-r from-game-purple to-game-blue">Join VR Class</Button>
          </div>
        </Card>
      </div>
    </main>
  )
}
