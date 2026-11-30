import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F6F7F1',
          soft: '#EBEDE4',
          line: '#D9DDD0',
        },
        olive: {
          DEFAULT: '#272922',
          deep: '#1D1F19',
          tint: '#3B3D35',
          lime: '#A6BD37',
        },
        lime: {
          DEFAULT: '#D2FF00',
          hover: '#DCFF33',
        },
        jet: {
          DEFAULT: '#0A0A0A',
          card: '#111111',
        },
        ink: {
          DEFAULT: '#181915',
          muted: '#5D6056',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        serif: ['var(--font-serif)', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      transitionTimingFunction: {
        lando: 'cubic-bezier(0.65, 0.05, 0, 1)',
      },
      keyframes: {
        'marquee-left': {
          '0%': { transform: 'translate3d(0%, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        'marquee-right': {
          '0%': { transform: 'translate3d(-50%, 0, 0)' },
          '100%': { transform: 'translate3d(0%, 0, 0)' },
        },
        'blob-float': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(18px, -14px, 0) scale(1.04)' },
        },
      },
      animation: {
        'marquee-left': 'marquee-left 28s linear infinite',
        'marquee-right': 'marquee-right 30s linear infinite',
        'blob-float': 'blob-float 16s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
