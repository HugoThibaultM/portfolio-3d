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
        obsidian: {
          DEFAULT: '#111112',
          950: '#0B0B0C',
          900: '#111112',
          800: '#19191B',
          700: '#242428',
        },
        volt: {
          DEFAULT: '#D2FF00',
          300: '#E2FF52',
          400: '#D9FF26',
          500: '#D2FF00',
          600: '#B2D900',
        },
        bone: {
          DEFAULT: '#F3F3EE',
          100: '#FAFAF7',
          200: '#F3F3EE',
          300: '#E4E4DC',
        },
        smoke: {
          300: '#C7C7CC',
          400: '#9A9AA1',
          500: '#6E6E75',
        },
        papaya: {
          DEFAULT: '#FF5500',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        serif: ['var(--font-serif)', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0%, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        'topo-drift': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(-1.5%, 1.2%, 0) scale(1.03)' },
        },
      },
      animation: {
        marquee: 'marquee 24s linear infinite',
        'topo-drift': 'topo-drift 18s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
