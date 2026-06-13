/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
    },
    extend: {
      colors: {
        charcoal: {
          50: '#f5f5f5',
          100: '#e0e0e0',
          200: '#b8b8b8',
          300: '#8a8a8a',
          400: '#6b6b6b',
          500: '#4a4a4a',
          600: '#3a3a3c',
          700: '#2c2c2e',
          800: '#1c1c1e',
          900: '#121212',
        },
        gold: {
          50: '#fdf8ed',
          100: '#f9ecc9',
          200: '#f3d88d',
          300: '#ecc45b',
          400: '#d9b04a',
          500: '#c9a96e',
          600: '#b8944f',
          700: '#9a7a3e',
          800: '#7d6233',
          900: '#654d29',
        },
        ivory: {
          50: '#fefdfb',
          100: '#fcfaf6',
          200: '#faf8f5',
          300: '#f5f2ed',
          400: '#ebe6de',
          500: '#d9d3c8',
        },
      },
      borderRadius: {
        'lg': '8px',
        'xl': '12px',
      },
    },
  },
  plugins: [],
};
