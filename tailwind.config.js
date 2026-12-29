import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['pages/**/*.{vue,js,ts}', 'components/**/*.{vue,js,ts}', 'app.vue', 'error.vue'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      // Same palette as the mobile app (tailwind.config.js in water-tracker-hydration)
      colors: {
        water: {
          50: '#eef6ff',
          100: '#d8ecfe',
          200: '#b0d4fc',
          500: '#2680eb',
          600: '#1868d8',
          700: '#1352b0',
          800: '#0e3d88',
          900: '#0a2a62',
          950: '#061940',
        },
      },
    },
  },
  plugins: [typography],
}
