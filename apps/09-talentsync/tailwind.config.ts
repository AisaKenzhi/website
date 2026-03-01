import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', '../../shared/ui/src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { talent: { purple: '#8b5cf6', indigo: '#6366f1', pink: '#ec4899' } } } },
  plugins: [],
}
export default config
