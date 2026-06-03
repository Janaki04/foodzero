/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // This overrides or extends the utility class 'font-serif'
        serif: ['Rufina', 'Georgia', 'ui-serif', 'serif'],
      },
    },
  },
  plugins: [],
}