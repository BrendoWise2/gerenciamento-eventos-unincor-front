/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "green-accent": "#00e676",
        "dark-green-detail": "#008f57",
        "navy-text-bg": "#0a3d4d",
        "light-background": "#f4f7fa",
        "navy": "#023047",
      },
    },
  },
  plugins: [],
}
