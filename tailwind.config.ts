import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./src/app/**/*.{ts,tsx}', './src/components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif']
      },
      colors: {
        brand: {
          50: '#fdf8f3',
          100: '#f7e9d7',
          200: '#f0d2af',
          300: '#e8b476',
          400: '#df9341',
          500: '#c87523',
          600: '#a35819',
          700: '#814417',
          800: '#663618',
          900: '#543017'
        },
        night: '#0c1b33',
        sand: '#f4e6d7'
      },
      backgroundImage: {
        'woven-pattern': 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.08) 1px, transparent 0)'
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};

export default config;
