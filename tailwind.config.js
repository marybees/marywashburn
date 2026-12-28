/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#fbf5ee',
        'ink': '#2e2724',
        'blush': '#eab7b0',
        'terracotta': '#c97a5d',
        'mustard': '#e6bb63',
        'sage': '#a3b79b',
        'dusty': '#a9c7d0',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        script: ['Caveat', 'cursive'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
