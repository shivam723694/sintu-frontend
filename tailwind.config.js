/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Mukta', 'system-ui', 'sans-serif'],
      },
      colors: {
        wood: {
          50: '#FCF3E4',
          100: '#F3E9D8',
          200: '#EADBC2',
          300: '#E8D3B0',
          400: '#D8C4A6',
          500: '#C8B392',
          600: '#B49B79',
          700: '#A07A4E',
          800: '#8A6F50',
          900: '#6F5B45',
        },
        bark: {
          50: '#9C8568',
          100: '#6E5C45',
          200: '#5A4632',
          300: '#4A3825',
          400: '#3d2a1a',
          500: '#2C1E12',
          600: '#241710',
          700: '#160F09',
          800: '#100A06',
          900: '#100a06',
        },
        ember: {
          DEFAULT: '#C2571B',
          dark: '#A8470F',
          light: '#E8A33D',
        },
      },
      animation: {
        glow: 'glow 5s ease-in-out infinite',
        fade: 'fade 0.25s ease',
        slide: 'slide 0.3s ease',
        pop: 'pop 0.3s ease',
        marquee: 'marquee 32s linear infinite',
        heartbeat: 'heartbeat 0.4s ease',
        float: 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 2s infinite',
      },
      keyframes: {
        glow: {
          '0%,100%': { opacity: '.55', transform: 'scale(1)' },
          '50%': { opacity: '.9', transform: 'scale(1.06)' },
        },
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        slide: { from: { transform: 'translateX(40px)', opacity: '0' }, to: { transform: 'translateX(0)', opacity: '1' } },
        pop: { from: { transform: 'translateY(18px) scale(.96)', opacity: '0' }, to: { transform: 'translateY(0) scale(1)', opacity: '1' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        heartbeat: { '0%,100%': { transform: 'scale(1)' }, '40%': { transform: 'scale(1.45)' }, '70%': { transform: 'scale(.92)' } },
        float: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-14px)' } },
      },
    },
  },
  plugins: [],
};
