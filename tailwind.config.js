/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        engineering: {
          slate: '#0b0f19',
          dark: '#1e293b',
          blue: '#2563eb',
          lightBlue: '#3b82f6',
          yellow: '#d97706',
          red: '#dc2626',
          green: '#16a34a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
