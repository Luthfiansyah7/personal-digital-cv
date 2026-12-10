import animate from 'tailwindcss-animate'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(var(--bg) / <alpha-value>)', surface: 'hsl(var(--surface) / <alpha-value>)',
        'text-primary': 'hsl(var(--text) / <alpha-value>)', muted: 'hsl(var(--muted) / <alpha-value>)',
        stroke: 'hsl(var(--stroke) / <alpha-value>)', accent: 'hsl(var(--accent) / <alpha-value>)',
      },
      fontFamily: { body: ['Inter', 'sans-serif'], display: ['Instrument Serif', 'serif'] },
    },
  },
  plugins: [animate],
}
