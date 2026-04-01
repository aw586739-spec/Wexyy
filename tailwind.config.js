/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./*.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      backgroundImage: {
        'hero': "url('../images/hero-2-bg.4f136e2cb3334913d0ce.png')",
      }
    },
  },
  plugins: [],
}
