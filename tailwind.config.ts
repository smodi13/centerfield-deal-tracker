import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050c1a',
          900: '#081220',
          800: '#0c1c30',
          700: '#102540',
          600: '#152e50',
          500: '#1a3760',
          400: '#204070',
        },
        gold: {
          600: '#a8872a',
          500: '#c9a84c',
          400: '#d8bb6e',
          300: '#e8ce8e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
