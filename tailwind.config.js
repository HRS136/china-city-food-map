/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          ink: '#07070b',
          red: '#ff2d2d',
          orange: '#ff7a18',
          gold: '#ffd166',
          ember: '#7f1d1d',
          slate: '#101522',
        },
      },
      boxShadow: {
        glow: '0 0 24px rgba(255, 86, 31, 0.38), 0 0 64px rgba(185, 28, 28, 0.22)',
        'glow-gold': '0 0 22px rgba(255, 209, 102, 0.34), 0 0 48px rgba(255, 122, 24, 0.22)',
        glass: '0 24px 80px rgba(0, 0, 0, 0.38)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', filter: 'blur(0px)' },
          '50%': { opacity: '0.9', filter: 'blur(1px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.8s linear infinite',
        'fade-in': 'fade-in 420ms ease-out both',
        'slide-up': 'slide-up 520ms ease-out both',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          'Segoe UI',
          'Helvetica Neue',
          'Arial',
          'Noto Sans SC',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
