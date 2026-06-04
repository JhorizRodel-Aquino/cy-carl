/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#6B2737',
          dark: '#4A1A26',
          light: '#8C3A4A',
        },
        olive: {
          DEFAULT: '#808000',
          muted: '#6B6B3A',
          light: '#A3A368',
        },
        cream: '#F6EFE2',
        kraft: '#EFE6D5',
        sand: '#D8C1A5',
        blush: '#F3E0C7',
        taupe: '#B8A28E',
        sepia: '#826652',
        ink: '#3A2E28',
      },
      fontFamily: {
        script: ['"Pinyon Script"', 'cursive'],
        title: ['"Cormorant Garamond"', 'serif'],
        body: ['"EB Garamond"', 'serif'],
        hand: ['"Caveat"', 'cursive'],
        type: ['"Special Elite"', 'monospace'],
      },
      boxShadow: {
        paper: '0 10px 25px -12px rgba(58, 46, 40, 0.45)',
        lift: '0 18px 40px -18px rgba(58, 46, 40, 0.55)',
      },
      keyframes: {
        sway: {
          '0%, 100%': { transform: 'rotate(-1.5deg)' },
          '50%': { transform: 'rotate(1.5deg)' },
        },
        float: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.7' },
          '100%': { transform: 'translateY(-110vh) rotate(220deg)', opacity: '0' },
        },
      },
      animation: {
        sway: 'sway 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
