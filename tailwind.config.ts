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
        glacier: {
          DEFAULT: '#F4F5F7',
          soft: '#E9ECF1',
          line: '#D6DCE6',
        },
        midnight: {
          DEFAULT: '#0D1017',
          deep: '#07090D',
          card: '#131823',
          elevated: '#1B2232',
        },
        signal: {
          DEFAULT: '#FF4D00',
          light: '#FF6E2E',
          glow: '#FF8547',
        },
        arctic: {
          DEFAULT: '#38BDF8',
          bright: '#7DD3FC',
          deep: '#0284C7',
        },
        graphite: {
          DEFAULT: '#12151C',
          muted: '#5B6475',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        serif: ['var(--font-serif)', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'stream-left': {
          '0%': { transform: 'translate3d(0%, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        'stream-right': {
          '0%': { transform: 'translate3d(-50%, 0, 0)' },
          '100%': { transform: 'translate3d(0%, 0, 0)' },
        },
        'wave-drift': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(-16px, 8px, 0)' },
        },
      },
      animation: {
        'stream-left': 'stream-left 28s linear infinite',
        'stream-right': 'stream-right 30s linear infinite',
        'wave-drift': 'wave-drift 14s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
