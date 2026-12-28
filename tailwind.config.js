/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#fffaf6',
        'ink': '#2b2a28',
        'blush': '#f4c8b4',
        'terracotta': '#d0704e',
        'mustard': '#d9a73e',
        'sage': '#6f8b51',
        'dusty': '#6f8cb9',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        script: ['"Pinyon Script"', 'cursive'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
