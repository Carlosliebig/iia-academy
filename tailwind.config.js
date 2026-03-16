/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
        // kept for any legacy usage during transition
        barlow: ['Poppins', 'sans-serif'],
        dm: ['Roboto', 'sans-serif'],
      },
      colors: {
        brand: {
          blue:  '#0F3A6B',
          gold:  '#D4AF37',
          dark:  '#1F2937',
          light: '#F9FAFB',
        },
      },
      keyframes: {
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        ticker:           'ticker 32s linear infinite',
        'fade-up':        'fade-up 0.6s ease forwards',
        'fade-up-delay':  'fade-up 0.6s ease 0.15s forwards',
        'fade-up-delay-2':'fade-up 0.6s ease 0.3s forwards',
      },
    },
  },
  plugins: [],
};
