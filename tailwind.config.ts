import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Bright, clean Champaign-Urbana palette: sky/clear-water blue + grass green + white.
        sky: {
          50: '#eff9ff',
          100: '#def2ff',
          200: '#b6e7ff',
          300: '#76d5ff',
          400: '#2cc0ff',
          500: '#06a8f4',
          600: '#0086d1',
          700: '#016aa9',
          800: '#065a8b',
          900: '#0b4b73',
        },
        grass: {
          50: '#f1fbf2',
          100: '#defae1',
          200: '#bff3c6',
          300: '#8de79c',
          400: '#54d268',
          500: '#2db847',
          600: '#1e9737',
          700: '#1b772f',
          800: '#1a5e2a',
          900: '#174e25',
        },
      },
      fontFamily: {
        // Rounded, friendly system stack. No build-time font fetch, fast first paint.
        sans: [
          'ui-rounded',
          '"Hiragino Maru Gothic ProN"',
          '"Quicksand"',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(6, 122, 169, 0.25)',
        card: '0 8px 30px -10px rgba(11, 75, 115, 0.18)',
        // Bigger, friendlier "lift" + a bright sky glow for big CTAs.
        'soft-lg': '0 24px 60px -18px rgba(6, 122, 169, 0.30)',
        glow: '0 16px 50px -12px rgba(6, 168, 244, 0.45)',
      },
      backgroundImage: {
        'sky-fade': 'linear-gradient(180deg, #eff9ff 0%, #ffffff 100%)',
      },
      keyframes: {
        sparkle: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        // Gentle bobbing for the floating "badge" chips on the hero.
        'floaty-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(-1deg)' },
          '50%': { transform: 'translateY(-6px) rotate(1deg)' },
        },
      },
      animation: {
        sparkle: 'sparkle 2.8s ease-in-out infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        'floaty-slow': 'floaty-slow 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
