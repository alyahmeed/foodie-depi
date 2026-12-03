/** @type {import('tailwindcss').Config} */
// هوية Foodie: لون «كركديه» أساسي على خلفيات محايدة، وزعفران للتقييمات.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAFAF9',
        surface: '#F7F6F5',
        'surface-white': '#FFFFFF',
        'surface-low': '#F4F2F1',
        'surface-container': '#ECE9E7',
        ink: '#1C1517',
        muted: '#6F6669',
        line: '#E8E3E1',
        // primary = نسخة أغمق للنصوص والـ hover، primary-container = لون البراند الأساسي
        primary: '#86123B',
        'primary-container': '#A3184A',
        'primary-soft': '#FBEEF2',
        saffron: '#E8A317',
        'saffron-soft': '#FDF5E1',
        positive: '#12805C',
        'positive-soft': '#E4F3EC',
        indigo: '#2F55C9',
        'indigo-soft': '#ECF1FD',
        warning: '#B45309',
        'warning-soft': '#FDF1DC',
        danger: '#D92D20',
        'danger-soft': '#FDECEA',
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
