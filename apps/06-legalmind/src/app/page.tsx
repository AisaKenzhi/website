'use client'
import { Button, Card, Badge } from '@portfolio-50/ui'
import { useState } from 'react'

export default function Home() {
  const [analyzing, setAnalyzing] = useState(false)
  const contracts = [
    { id: 1, name: 'Service Agreement v2.pdf', risk: 'Low', score: 92, date: '2024-03-01' },
    { id: 2, name: 'NDA - TechCorp.pdf', risk: 'Medium', score: 75, date: '2024-02-28' },
    { id: 3, name: 'Employment Contract.pdf', risk: 'High', score: 45, date: '2024-02-25' },
  ]
  return (
    <main className="min-h-screen">
      <header className="bg-legal-navy text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-legal-gold flex items-center justify-center text-legal-navy font-bold">⚖️</div>
            <span className="text-xl font-bold">LegalMind</span>
          </div>
          <nav className="flex space-x-6 text-sm">
            {['Dashboard', 'Contracts', 'Templates', 'E-Signature', 'Settings'].map(i => <a key={i} href="#" className="hover:text-legal-gold">{i}</a>)}
          </nav>
          <Button className="bg-legal-gold text-legal-navy">Upload Contract</Button>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Card className="mb-8 bg-gradient-to-r from-legal-navy to-legal-navy/80 text-white">
          <h2 className="text-2xl font-bold mb-4">AI Contract Analysis</h2>
          <p className="text-gray-300 mb-4">Upload any contract and get instant risk assessment with clause-by-clause analysis powered by GPT-4.</p>
          <div className="flex space-x-4">
            <div className="flex-1 p-8 border-2 border-dashed border-gray-600 rounded-lg text-center hover:border-legal-gold transition-colors cursor-pointer">
              <span className="text-4xl">📄</span>
              <p className="mt-2">Drop PDF or Word document</p>
            </div>
            <div className="flex items-center">
              <Button onClick={() => setAnalyzing(true)} isLoading={analyzing} className="bg-legal-gold text-legal-navy">
                {analyzing ? 'Analyzing...' : 'Analyze Contract'}
              </Button>
            </div>
          </div>
        </Card>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <h3 className="text-lg font-semibold mb-4">Recent Contracts</h3>
              <div className="space-y-4">
                {contracts.map(c => (
                  <div key={c.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{c.name}</p>
                      <p className="text-sm text-gray-500">{c.date}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Risk Score</p>
                        <p className={`font-bold ${c.score >= 80 ? 'text-green-600' : c.score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>{c.score}/100</p>
                      </div>
                      <Badge variant={c.risk === 'Low' ? 'success' : c.risk === 'Medium' ? 'warning' : 'danger'}>{c.risk} Risk</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div>
            <Card>
              <h3 className="text-lg font-semibold mb-4">Risk Categories</h3>
              <div className="space-y-4">
                {[{ l: 'Liability Clauses', v: 85 }, { l: 'Payment Terms', v: 92 }, { l: 'Termination', v: 67 }, { l: 'IP Rights', v: 78 }].map(i => (
                  <div key={i.l}>
                    <div className="flex justify-between text-sm mb-1"><span>{i.l}</span><span>{i.v}%</span></div>
                    <div className="h-2 bg-gray-200 rounded-full"><div className="h-full bg-legal-navy rounded-full" style={{ width: `${i.v}%` }} /></div>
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
