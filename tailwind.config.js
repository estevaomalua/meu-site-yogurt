/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Baloo 2"', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      colors: {
        // Paleta da marca — fresca, jovem, ligada ao iogurte
        cream: {
          50: '#fffdf8',
          100: '#fdf6e9',
          200: '#f9ead0',
          300: '#f3d9a8',
        },
        pink: {
          soft: '#ffe4ef',
          100: '#ffd9e8',
          200: '#ffc1da',
          300: '#ff9cc4',
          400: '#ff6fa6',
          500: '#f5478a',
          600: '#db2777',
        },
        grape: {
          100: '#f3ecff',
          200: '#e6d4ff',
          300: '#d3b4ff',
          400: '#b88dff',
          500: '#9a63f7',
          600: '#7e44e0',
          700: '#6a2fcb',
        },
        lemon: {
          300: '#ffe98a',
          400: '#ffdd4d',
          500: '#f5c518',
        },
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(178, 120, 200, 0.35)',
        card: '0 18px 40px -18px rgba(219, 39, 119, 0.28)',
        glow: '0 0 0 6px rgba(255, 224, 239, 0.6)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(6deg)' },
        },
        floatySlow: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(-5deg)' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.85)' },
          '70%': { transform: 'scale(1.04)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-8deg)' },
          '50%': { transform: 'rotate(8deg)' },
        },
        badgeBounce: {
          '0%': { transform: 'scale(0)' },
          '60%': { transform: 'scale(1.3)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.8s ease-out both',
        floaty: 'floaty 5s ease-in-out infinite',
        floatySlow: 'floatySlow 6.5s ease-in-out infinite',
        popIn: 'popIn 0.5s ease-out both',
        slideInRight: 'slideInRight 0.35s ease-out both',
        wiggle: 'wiggle 0.6s ease-in-out',
        badgeBounce: 'badgeBounce 0.4s ease-out',
      },
    },
  },
  plugins: [],
};
