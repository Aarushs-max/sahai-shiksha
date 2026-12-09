/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070B16',
          900: '#0A1020',
          800: '#10182B',
          700: '#192440',
          600: '#24345C',
        },
        royal: {
          500: '#326BFF',
          600: '#2456E8',
          700: '#1D44C2',
        },
        electric: {
          400: '#69B7FF',
          500: '#4EA5FF',
        },
        saffron: {
          400: '#FFC56D',
          500: '#FFB547',
          600: '#E59724',
        },
        surface: {
          light: '#F5F8FF',
          card: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: [
          'Plus Jakarta Sans',
          'Inter',
          'Manrope',
          'Noto Sans Devanagari',
          'system-ui',
          'sans-serif',
        ],
        display: [
          'Manrope',
          'Plus Jakarta Sans',
          'Noto Sans Devanagari',
          'system-ui',
          'sans-serif',
        ],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        glass: '0 12px 40px rgba(20, 40, 90, 0.08)',
        'glass-lg': '0 20px 60px rgba(16, 24, 43, 0.14)',
        glow: '0 0 36px rgba(50, 107, 255, 0.35)',
        'glow-saffron': '0 0 32px rgba(255, 181, 71, 0.35)',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: '0.7' },
          '70%': { transform: 'scale(1.25)', opacity: '0' },
          '100%': { transform: 'scale(1.25)', opacity: '0' },
        },
        'wave-bar': {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.24, 0, 0.38, 1) infinite',
        'wave-bar': 'wave-bar 0.9s ease-in-out infinite',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
