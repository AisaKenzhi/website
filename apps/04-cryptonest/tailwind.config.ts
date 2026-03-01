import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', '../../shared/ui/src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        crypto: {
          green: '#00ffa3',
          blue: '#00d4ff',
          purple: '#bd00ff',
          dark: '#0a0a0f',
          card: '#12121a',
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 255, 163, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 255, 163, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
