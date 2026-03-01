import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', '../../shared/ui/src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { primary: { 500: '#ef2eab' } } } },
  plugins: [],
}
export default config
