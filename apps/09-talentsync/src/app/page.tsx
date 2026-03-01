'use client'
import { Button, Card, Badge } from '@portfolio-50/ui'

export default function Home() {
  const candidates = [
    { id: 1, name: 'Alex Chen', role: 'Senior Frontend Dev', match: 94, skills: ['React', 'TypeScript', 'Node.js'], status: 'Interview' },
    { id: 2, name: 'Sarah Kim', role: 'UX Designer', match: 89, skills: ['Figma', 'User Research', 'Prototyping'], status: 'New' },
    { id: 3, name: 'Mike Johnson', role: 'Backend Engineer', match: 87, skills: ['Python', 'AWS', 'PostgreSQL'], status: 'Screening' },
    { id: 4, name: 'Emily Davis', role: 'Product Manager', match: 92, skills: ['Agile', 'Strategy', 'Analytics'], status: 'Offer' },
  ]
  const jobs = [{ title: 'Senior Frontend Dev', applicants: 124, status: 'Active' }, { title: 'UX Designer', applicants: 89, status: 'Active' }, { title: 'Backend Engineer', applicants: 156, status: 'Reviewing' }]
  return (
    <main className="min-h-screen">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-talent-purple to-talent-pink flex items-center justify-center text-white text-xl">🎯</div>
            <span className="text-xl font-bold text-talent-purple">TalentSync</span>
          </div>
          <nav className="flex space-x-6 text-sm">
            {['Jobs', 'Candidates', 'Interviews', 'Analytics', 'Settings'].map(i => <a key={i} href="#" className="text-gray-600 hover:text-talent-purple">{i}</a>)}
          </nav>
          <Button className="bg-talent-purple">Post a Job</Button>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card><p className="text-gray-500 text-sm">Active Jobs</p><p className="text-3xl font-bold text-talent-purple">12</p></Card>
          <Card><p className="text-gray-500 text-sm">Total Applicants</p><p className="text-3xl font-bold text-talent-indigo">847</p></Card>
          <Card><p className="text-gray-500 text-sm">Interviews This Week</p><p className="text-3xl font-bold text-talent-pink">24</p></Card>
          <Card><p className="text-gray-500 text-sm">Avg. Time to Hire</p><p className="text-3xl font-bold text-green-600">18 days</p></Card>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Top Candidates (AI Ranked)</h3>
                <Badge variant="info">🤖 Bias-Free Matching</Badge>
              </div>
              <div className="space-y-4">
                {candidates.map(c => (
                  <div key={c.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-talent-purple to-talent-pink flex items-center justify-center text-white font-bold">{c.name.split(' ').map(n=>n[0]).join('')}</div>
                      <div>
                        <p className="font-semibold">{c.name}</p>
                        <p className="text-sm text-gray-500">{c.role}</p>
                        <div className="flex gap-2 mt-1">{c.skills.map(s => <span key={s} className="text-xs bg-white px-2 py-0.5 rounded">{s}</span>)}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-talent-purple">{c.match}%</div>
                      <p className="text-xs text-gray-500">Match Score</p>
                      <Badge variant={c.status === 'Offer' ? 'success' : c.status === 'Interview' ? 'info' : 'warning'}>{c.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div>
            <Card>
              <h3 className="text-lg font-semibold mb-4">Open Positions</h3>
              <div className="space-y-4">
                {jobs.map((j, i) => (
                  <div key={i} className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-medium">{j.title}</p>
                    <p className="text-sm text-gray-500">{j.applicants} applicants</p>
                    <Badge variant={j.status === 'Active' ? 'success' : 'warning'}>{j.status}</Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4" variant="outline">View All Jobs</Button>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
