/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        army: { 50: '#f5f0ff', 100: '#e9deff', 300: '#b69cff', 500: '#7c4dff', 600: '#6a35f0', 700: '#5a28cc', 900: '#1a0b3d' },
        ink: '#0b0618',
        pink: { army: '#ff5fa2' },
      },
      fontFamily: { display: ['"Space Grotesk"', 'sans-serif'], sans: ['"Plus Jakarta Sans"', 'sans-serif'] },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-16px)' } },
        glow: { '0%,100%': { opacity: '.5' }, '50%': { opacity: '.9' } },
      },
      animation: { float: 'float 7s ease-in-out infinite', glow: 'glow 5s ease-in-out infinite' },
    },
  },
  plugins: [],
}
