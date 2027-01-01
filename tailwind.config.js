/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2f6f2',
          100: '#dfe9e0',
          200: '#bcd2be',
          300: '#93b697',
          400: '#6b8f71', // buttons / accents
          500: '#4b6b4f', // primary
          600: '#3c5640',
          700: '#324635',
          800: '#2a392c',
          900: '#233026',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1rem',
      },
    },
  },
  plugins: [],
}
