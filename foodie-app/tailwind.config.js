/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFAF6',
        surface: '#FFF8F5',
        'surface-white': '#FFFFFF',
        'surface-low': '#FAF2EE',
        'surface-container': '#F4ECE8',
        ink: '#1E1B19',
        muted: '#78716C',
        line: '#EBE1D7',
        primary: '#9D4300',
        'primary-container': '#F97316',
        'primary-soft': '#FFF1E7',
        positive: '#16A34A',
        'positive-soft': '#DCFCE7',
        indigo: '#4F46E5',
        'indigo-soft': '#EEF2FF',
        warning: '#D97706',
        'warning-soft': '#FEF3C7',
        danger: '#DC2626',
        'danger-soft': '#FEE2E2',
      },
      fontFamily: {
        sans: ['Cairo', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
        hero: '28px',
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(28,25,23,0.06)',
        cardHover: '0 16px 38px -10px rgba(28,25,23,0.18)',
        glow: '0 14px 30px -10px rgba(249,115,22,0.55)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-in': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'rise': {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in .25s ease-out',
        'slide-in': 'slide-in .3s cubic-bezier(.4,0,.2,1)',
        rise: 'rise .35s ease-out both',
      },
    },
  },
  plugins: [],
}
