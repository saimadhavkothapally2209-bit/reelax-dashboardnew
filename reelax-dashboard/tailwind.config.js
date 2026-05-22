/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#d4a853',
          light: '#e8c47a',
          dark: '#c49843',
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          500: '#d4a853',
          600: '#c49843',
          700: '#a37c30',
        },
        navy: {
          DEFAULT: '#0c0f1a',
          2: '#141828',
          3: '#1e2440',
        },
        sand: {
          DEFAULT: '#f0ede8',
          50: '#faf9f7',
          100: '#f5f3ef',
          200: '#ede9e2',
        },
      },
      fontFamily: {
        sans:    ['DM Sans', 'sans-serif'],
        heading: ['Syne',    'sans-serif'],
      },
      borderRadius: {
        'sm':  '6px',
        'md':  '8px',
        'lg':  '12px',
        'xl':  '14px',
        '2xl': '16px',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 20px rgba(0,0,0,0.08)',
        'modal': '0 25px 50px rgba(0,0,0,0.25)',
      },
    },
  },
  plugins: [],
}
