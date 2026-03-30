import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        teal: { DEFAULT: '#0A7B6E', light: '#0D9E8E', dark: '#075E54' },
        coral: { DEFAULT: '#E8563A', light: '#F06B52', dark: '#C4422A' },
        sand: { DEFAULT: '#F5EDD6', light: '#FAF5E8', dark: '#E8D9B8' },
        navy: { DEFAULT: '#1A2B3C', light: '#243650', dark: '#111C28' },
        cream: '#FAFAF8',
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
