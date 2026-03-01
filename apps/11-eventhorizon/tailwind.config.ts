import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', '../../shared/ui/src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { event: { purple: '#7c3aed', pink: '#ec4899', blue: '#3b82f6' } } } },
  plugins: [],
}
export default config
