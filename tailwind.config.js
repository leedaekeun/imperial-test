/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Cinzel', 'serif'],
        'serif': ['"Noto Serif KR"', 'Georgia', 'serif'],
        'sans': ['"Noto Serif KR"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
