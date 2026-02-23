/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          DEFAULT: '#16a34a',
          dark: '#15803d',
          deep: '#166534',
        },
        gold: {
          DEFAULT: '#d97706',
          light: '#fbbf24',
          bg: '#fffbeb',
        },
        navy: {
          DEFAULT: '#0c1222',
          light: '#1e293b',
        },
      },
      fontFamily: {
        sans: ["'DM Sans'", 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
