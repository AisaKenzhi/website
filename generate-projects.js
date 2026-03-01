// Portfolio 50 - Project Generator Script
// Run with: node generate-projects.js

const fs = require('fs');
const path = require('path');

const projects = [
  { id: 12, name: 'artisanmarket', title: 'ArtisanMarket', niche: 'E-commerce', port: 3012, color: 'orange', icon: '🎨' },
  { id: 13, name: 'petpulse', title: 'PetPulse', niche: 'PetTech', port: 3013, color: 'green', icon: '🐾' },
  { id: 14, name: 'greengrid', title: 'GreenGrid', niche: 'CleanTech', port: 3014, color: 'emerald', icon: '⚡' },
  { id: 15, name: 'soundscape', title: 'SoundScape', niche: 'MusicTech', port: 3015, color: 'pink', icon: '🎵' },
  { id: 16, name: 'travelweave', title: 'TravelWeave', niche: 'TravelTech', port: 3016, color: 'blue', icon: '✈️' },
  { id: 17, name: 'insuretech', title: 'InsureTech Pro', niche: 'InsurTech', port: 3017, color: 'indigo', icon: '🛡️' },
  { id: 18, name: 'agrisense', title: 'AgriSense', niche: 'AgriTech', port: 3018, color: 'lime', icon: '🌾' },
  { id: 19, name: 'charitychain', title: 'CharityChain', niche: 'NonProfit', port: 3019, color: 'red', icon: '❤️' },
  { id: 20, name: 'gameforge', title: 'GameForge', niche: 'GameDev', port: 3020, color: 'purple', icon: '🎮' },
  { id: 21, name: 'securevault', title: 'SecureVault', niche: 'CyberSecurity', port: 3021, color: 'slate', icon: '🔐' },
  { id: 22, name: 'homeharmony', title: 'HomeHarmony', niche: 'IoT', port: 3022, color: 'cyan', icon: '🏠' },
  { id: 23, name: 'booknest', title: 'BookNest', niche: 'Publishing', port: 3023, color: 'amber', icon: '📚' },
  { id: 24, name: 'carconnect', title: 'CarConnect', niche: 'AutoTech', port: 3024, color: 'zinc', icon: '🚗' },
  { id: 25, name: 'mindspace', title: 'MindSpace', niche: 'MentalHealth', port: 3025, color: 'violet', icon: '🧠' },
  { id: 26, name: 'stylesync', title: 'StyleSync', niche: 'FashionTech', port: 3026, color: 'fuchsia', icon: '👗' },
  { id: 27, name: 'votesecure', title: 'VoteSecure', niche: 'GovTech', port: 3027, color: 'sky', icon: '🗳️' },
  { id: 28, name: 'spacedesk', title: 'SpaceDesk', niche: 'SpaceTech', port: 3028, color: 'gray', icon: '🚀' },
  { id: 29, name: 'waterwise', title: 'WaterWise', niche: 'CleanTech', port: 3029, color: 'teal', icon: '💧' },
  { id: 30, name: 'wastenot', title: 'WasteNot', niche: 'Sustainability', port: 3030, color: 'green', icon: '♻️' },
  { id: 31, name: 'buildflow', title: 'BuildFlow', niche: 'ConTech', port: 3031, color: 'stone', icon: '🏗️' },
  { id: 32, name: 'oceanguard', title: 'OceanGuard', niche: 'OceanTech', port: 3032, color: 'blue', icon: '🌊' },
  { id: 33, name: 'neurolink', title: 'NeuroLink', niche: 'NeuroTech', port: 3033, color: 'purple', icon: '🧬' },
  { id: 34, name: 'robotask', title: 'RoboTask', niche: 'Robotics', port: 3034, color: 'slate', icon: '🤖' },
  { id: 35, name: 'quantumlab', title: 'QuantumLab', niche: 'QuantumTech', port: 3035, color: 'indigo', icon: '⚛️' },
  { id: 36, name: 'biohack', title: 'BioHack', niche: 'BioTech', port: 3036, color: 'emerald', icon: '🧪' },
  { id: 37, name: 'nanotrack', title: 'NanoTrack', niche: 'NanoTech', port: 3037, color: 'cyan', icon: '🔬' },
  { id: 38, name: 'airpure', title: 'AirPure', niche: 'Environmental', port: 3038, color: 'sky', icon: '💨' },
  { id: 39, name: 'wildlifewatch', title: 'WildlifeWatch', niche: 'Conservation', port: 3039, color: 'orange', icon: '🦁' },
  { id: 40, name: 'forestai', title: 'ForestAI', niche: 'ClimateTech', port: 3040, color: 'green', icon: '🌲' },
  { id: 41, name: 'influencerhub', title: 'InfluencerHub', niche: 'Marketing', port: 3041, color: 'pink', icon: '📱' },
  { id: 42, name: 'podcastpro', title: 'PodcastPro', niche: 'MediaTech', port: 3042, color: 'violet', icon: '🎙️' },
  { id: 43, name: 'streamforge', title: 'StreamForge', niche: 'Streaming', port: 3043, color: 'red', icon: '📺' },
  { id: 44, name: 'newspulse', title: 'NewsPulse', niche: 'Media', port: 3044, color: 'slate', icon: '📰' },
  { id: 45, name: 'recipeai', title: 'RecipeAI', niche: 'FoodTech', port: 3045, color: 'orange', icon: '🍳' },
  { id: 46, name: 'sleepwell', title: 'SleepWell', niche: 'HealthTech', port: 3046, color: 'indigo', icon: '😴' },
  { id: 47, name: 'datingnexus', title: 'DatingNexus', niche: 'Dating', port: 3047, color: 'rose', icon: '💕' },
  { id: 48, name: 'parentlink', title: 'ParentLink', niche: 'FamilyTech', port: 3048, color: 'blue', icon: '👨‍👩‍👧' },
  { id: 49, name: 'seniorcare', title: 'SeniorCare', niche: 'AgeTech', port: 3049, color: 'teal', icon: '👴' },
  { id: 50, name: 'codecraft', title: 'CodeCraft', niche: 'DevTools', port: 3050, color: 'purple', icon: '💻' },
];

const baseDir = path.join(__dirname, 'apps');

projects.forEach(p => {
  const dir = path.join(baseDir, `${String(p.id).padStart(2, '0')}-${p.name}`);
  const srcDir = path.join(dir, 'src', 'app');
  
  // Create directories
  fs.mkdirSync(srcDir, { recursive: true });
  
  // package.json
  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({
    name: `${String(p.id).padStart(2, '0')}-${p.name}`,
    version: '1.0.0',
    private: true,
    scripts: {
      dev: `next dev -p ${p.port}`,
      build: 'next build',
      start: `next start -p ${p.port}`,
    },
    dependencies: {
      next: '^14.1.0',
      react: '^18.2.0',
      'react-dom': '^18.2.0',
      '@portfolio-50/ui': 'workspace:*',
      '@portfolio-50/types': 'workspace:*',
      tailwindcss: '^3.4.0',
      autoprefixer: '^10.4.0',
      postcss: '^8.4.0',
      typescript: '^5.4.0',
    },
    devDependencies: {
      '@types/node': '^20.0.0',
      '@types/react': '^18.2.0',
      eslint: '^8.57.0',
      'eslint-config-next': '^14.1.0',
    },
  }, null, 2));
  
  // tsconfig.json
  fs.writeFileSync(path.join(dir, 'tsconfig.json'), JSON.stringify({
    compilerOptions: {
      target: 'ES2020',
      lib: ['dom', 'dom.iterable', 'esnext'],
      allowJs: true,
      skipLibCheck: true,
      strict: true,
      noEmit: true,
      esModuleInterop: true,
      module: 'esnext',
      moduleResolution: 'bundler',
      resolveJsonModule: true,
      isolatedModules: true,
      jsx: 'preserve',
      incremental: true,
      plugins: [{ name: 'next' }],
      paths: { '@/*': ['./src/*'] },
    },
    include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
    exclude: ['node_modules'],
  }, null, 2));
  
  // next.config.js
  fs.writeFileSync(path.join(dir, 'next.config.js'), `/** @type {import('next').NextConfig} */
const nextConfig = { reactStrictMode: true }
module.exports = nextConfig
`);
  
  // tailwind.config.ts
  fs.writeFileSync(path.join(dir, 'tailwind.config.ts'), `import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', '../../shared/ui/src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { primary: { 500: '#${Math.floor(Math.random()*16777215).toString(16)}' } } } },
  plugins: [],
}
export default config
`);
  
  // postcss.config.js
  fs.writeFileSync(path.join(dir, 'postcss.config.js'), `module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } }
`);
  
  // globals.css
  fs.writeFileSync(path.join(srcDir, 'globals.css'), `@tailwind base;
@tailwind components;
@tailwind utilities;

body { min-height: 100vh; }
`);
  
  // layout.tsx
  fs.writeFileSync(path.join(srcDir, 'layout.tsx'), `import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '${p.title} — ${p.niche}',
  description: '${p.title} - ${p.niche} application',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
`);
  
  // page.tsx - Basic template
  fs.writeFileSync(path.join(srcDir, 'page.tsx'), `'use client'

import { Button, Card, Badge } from '@portfolio-50/ui'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-xl">${p.icon}</div>
            <span className="text-xl font-bold">${p.title}</span>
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
          <h1 className="text-3xl font-bold mb-4">${p.icon} Welcome to ${p.title}</h1>
          <p className="text-gray-600 mb-6">${p.niche} platform with modern features and integrations.</p>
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
`);
  
  console.log(`Created project ${p.id}: ${p.title}`);
});

console.log('\n✅ All projects generated successfully!');
