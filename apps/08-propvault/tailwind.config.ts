import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', '../../shared/ui/src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { prop: { blue: '#0ea5e9', slate: '#64748b', emerald: '#10b981' } } } },
  plugins: [],
}
export default config
