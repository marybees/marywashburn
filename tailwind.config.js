/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#f3f8f7', // page background: a pale, cool mint
        'ink': '#1d4a37', // deep green for text
        'blush': '#f7c6da',
        'terracotta': '#e8559a', // hot pink accent
        'mustard': '#f4c64f',
        'sage': '#9fcbb6',
        'dusty': '#bcdade',
        'teal': '#2c6a7d',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Impact', 'sans-serif'],
        sans: ['Barlow', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
