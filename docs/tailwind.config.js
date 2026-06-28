/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0d0d0d',
        'dark-side': '#111111',
        'dark-card': '#161616',
        'dark-border': '#252525',
        'dark-text': '#e8e8e8',
        'dark-dim': '#888888',
      },
    },
  },
  plugins: [],
}
