/** @type {import('tailwindcss').Config} */
// هوية Foodie: لون «كركديه» أساسي على خلفيات محايدة، وزعفران للتقييمات.
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'canvas': 'rgb(var(--c-canvas) / <alpha-value>)',
        'surface': 'rgb(var(--c-surface) / <alpha-value>)',
        'surface-white': 'rgb(var(--c-surface-white) / <alpha-value>)',
        'surface-low': 'rgb(var(--c-surface-low) / <alpha-value>)',
        'surface-container': 'rgb(var(--c-surface-container) / <alpha-value>)',
        'ink': 'rgb(var(--c-ink) / <alpha-value>)',
        'muted': 'rgb(var(--c-muted) / <alpha-value>)',
        'line': 'rgb(var(--c-line) / <alpha-value>)',
        'primary': 'rgb(var(--c-primary) / <alpha-value>)',
        'primary-container': 'rgb(var(--c-primary-container) / <alpha-value>)',
        'primary-soft': 'rgb(var(--c-primary-soft) / <alpha-value>)',
        'saffron': 'rgb(var(--c-saffron) / <alpha-value>)',
        'saffron-soft': 'rgb(var(--c-saffron-soft) / <alpha-value>)',
        'positive': 'rgb(var(--c-positive) / <alpha-value>)',
        'positive-soft': 'rgb(var(--c-positive-soft) / <alpha-value>)',
        'indigo': 'rgb(var(--c-indigo) / <alpha-value>)',
        'indigo-soft': 'rgb(var(--c-indigo-soft) / <alpha-value>)',
        'warning': 'rgb(var(--c-warning) / <alpha-value>)',
        'warning-soft': 'rgb(var(--c-warning-soft) / <alpha-value>)',
        'danger': 'rgb(var(--c-danger) / <alpha-value>)',
        'danger-soft': 'rgb(var(--c-danger-soft) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        display: ['Alexandria', '"IBM Plex Sans Arabic"', 'sans-serif'],
      },
      // أوزان أهدى: الكود القديم يستخدم black/extrabold بكثرة، فنخفّفها مركزيًا.
      fontWeight: {
        semibold: '500',
        bold: '500',
        extrabold: '600',
        black: '700',
      },
      borderRadius: {
        card: '16px',
        hero: '24px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(28,21,23,0.04)',
        cardHover: '0 10px 28px -14px rgba(28,21,23,0.22)',
        glow: 'none',
        float: '0 18px 40px -18px rgba(28,21,23,0.35)',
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
        rise: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in .2s ease-out',
        'slide-in': 'slide-in .3s cubic-bezier(.4,0,.2,1)',
        rise: 'rise .3s ease-out both',
      },
    },
  },
  plugins: [],
}
