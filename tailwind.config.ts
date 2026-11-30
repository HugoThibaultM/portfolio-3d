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
        carbon: {
          950: '#050608',
          900: '#0A0D12',
          850: '#0F141C',
          800: '#161D29',
          700: '#222C3D',
        },
        papaya: {
          DEFAULT: '#FF5500',
          400: '#FF7733',
          500: '#FF5500',
          600: '#CC4400',
        },
        lidar: {
          DEFAULT: '#00F0FF',
          400: '#4DF5FF',
          500: '#00F0FF',
          600: '#00B8C4',
        },
        telemetry: {
          green: '#00FF88',
          amber: '#FFB800',
          crimson: '#FF2A55',
        },
        titanium: {
          100: '#F4F6FA',
          200: '#DCE2EC',
          300: '#B8C2D1',
          400: '#8A96A8',
          500: '#647084',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'pit-radial':
          'radial-gradient(circle at 50% 0%, rgba(255, 85, 0, 0.11) 0%, rgba(0, 240, 255, 0.04) 38%, rgba(5, 6, 8, 0) 72%)',
      },
      keyframes: {
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        'pulse-fast': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
      },
      animation: {
        'scan-line': 'scan-line 6s linear infinite',
        'pulse-fast': 'pulse-fast 1.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
