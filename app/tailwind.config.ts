import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['\"Plus Jakarta Sans\"', 'ui-sans-serif', 'system-ui']
      },
      colors: {
        brand: {
          50: '#e9f2ff',
          100: '#c9dffe',
          200: '#9ec3fd',
          300: '#6fa4fc',
          400: '#3a7af9',
          500: '#1555f0',
          600: '#0d3fd2',
          700: '#0b34a8',
          800: '#0e2d85',
          900: '#0b255f'
        }
      },
      backgroundImage: {
        'hero-glow-light': 'radial-gradient(circle at 20% 20%, rgba(90, 185, 255, 0.4), transparent 60%), radial-gradient(circle at 80% 10%, rgba(21, 85, 240, 0.6), transparent 55%), linear-gradient(135deg, #0b255f 0%, #0d3fd2 50%, #1555f0 100%)',
        'hero-glow-dark': 'radial-gradient(circle at 20% 20%, rgba(90, 185, 255, 0.15), transparent 60%), radial-gradient(circle at 80% 10%, rgba(21, 85, 240, 0.25), transparent 55%), linear-gradient(135deg, #050b25 0%, #071c4d 50%, #0d3fd2 100%)',
        'section-light': 'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.3), transparent 65%), radial-gradient(circle at 100% 0%, rgba(90, 185, 255, 0.25), transparent 55%)',
        'section-dark': 'radial-gradient(circle at 0% 0%, rgba(21,85,240,0.2), transparent 65%), radial-gradient(circle at 100% 0%, rgba(9,37,95,0.6), transparent 55%)'
      }
    }
  },
  plugins: []
};

export default config;
