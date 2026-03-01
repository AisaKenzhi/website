import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', '../../shared/ui/src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { legal: { navy: '#1e3a5f', gold: '#c9a959', gray: '#6b7280' } } } },
  plugins: [],
}
export default config
