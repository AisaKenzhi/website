import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', '../../shared/ui/src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { eco: { green: '#22c55e', lime: '#84cc16', teal: '#14b8a6' } } } },
  plugins: [],
}
export default config
