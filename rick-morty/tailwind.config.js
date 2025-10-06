/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'portal': {
          light: '#44D492',
          DEFAULT: '#97CE4C',
          dark: '#5F9E3D',
        },
        'rick': {
          blue: '#87C9E5',
          white: '#F0F0F0',
        },
        'morty': {
          yellow: '#F3D673',
        },
        'space': {
          purple: '#A855F7',
          pink: '#EC4899',
          dark: '#1E293B',
        },
        'custom-cyan': '#14AFC9',
        'custom-green': '#419737',
        'custom-purple': '#7C3AED',
      },
      fontFamily: {
        'rick': ['GetSchwifty', 'sans-serif'],
      },
    },
  },
  plugins: [],
}