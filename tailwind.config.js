/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",  // Scan all React files for utilities
                                   // Tell Tailwind where to scan for utilities
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}