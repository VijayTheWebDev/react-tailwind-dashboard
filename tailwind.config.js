/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: { ink: '#0f172a', limebrand: '#c7f36b' },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      boxShadow: { soft: '0 20px 50px rgba(15,23,42,.12)' }
    }
  },
  plugins: []
}
