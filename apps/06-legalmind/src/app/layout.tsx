import type { Metadata } from 'next'
import { Playfair_Display } from 'next/font/google'
import './globals.css'
const playfair = Playfair_Display({ subsets: ['latin'] })
export const metadata: Metadata = {
  title: 'LegalMind — AI Contract Analysis',
  description: 'AI-powered contract review and risk assessment',
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className={playfair.className}>{children}</body></html>)
}
