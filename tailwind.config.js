/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base':     '#0d0d14',
        'bg-surface':  '#13131f',
        'bg-card':     '#1a1a2e',
        'bg-hover':    '#1e1e30',
        'border-soft': '#2a2a40',
        'purple-dim':  '#6c5ce7',
        'purple-glow': '#a29bfe',
        'green-neon':  '#00b894',
        'green-dark':  '#0d2e1f',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
