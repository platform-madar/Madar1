/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          900: '#030a12',
          800: '#061321',
          700: '#0a1625',
          600: '#0f2032',
          500: '#142a42',
        },
        gold: {
          DEFAULT: '#d4af37',
          light: '#e6c677',
          pale: '#f3dc9e',
          dark: '#b58d22',
        },
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
