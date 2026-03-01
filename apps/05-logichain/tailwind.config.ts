import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', '../../shared/ui/src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        logistics: { blue: '#1e40af', teal: '#0d9488', orange: '#ea580c' },
      },
    },
  },
  plugins: [],
}
export default config
