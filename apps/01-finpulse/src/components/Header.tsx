'use client'

import { useState } from 'react'
import { Button } from '@portfolio-50/ui'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <span className="text-xl font-bold neon-text">FinPulse</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#dashboard" className="text-gray-400 hover:text-white transition-colors">Dashboard</a>
            <a href="#transactions" className="text-gray-400 hover:text-white transition-colors">Transactions</a>
            <a href="#analytics" className="text-gray-400 hover:text-white transition-colors">Analytics</a>
            <a href="#ai-advisor" className="text-gray-400 hover:text-neon-blue transition-colors">AI Advisor</a>
          </nav>

          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">Connect Wallet</Button>
            <Button size="sm">Get Started</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
