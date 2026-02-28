/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dojo: {
          bg: '#060b14',
          surface: '#0d1524',
          card: '#111827',
          border: '#1e293b',
          orange: '#f97316',
          'orange-dim': '#7c2d12',
        },
      },
    },
  },
  plugins: [],
}
