/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0368a4',
          dark: '#024f7e',
          light: '#e8f4fc',
        },
        accent: {
          DEFAULT: '#e67424',
          dark: '#c45e15',
          light: '#fef3eb',
        },
        'text-dark': '#1a2332',
        'text-body': '#4a5568',
        'text-muted': '#718096',
        border: '#e2e8f0',
        'bg-light': '#f8fafc',
        'bg-grey': '#f1f5f9',
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        sm: '0 1px 4px rgba(0,0,0,.06)',
        md: '0 4px 16px rgba(0,0,0,.08)',
        lg: '0 8px 32px rgba(0,0,0,.12)',
        xl: '0 16px 48px rgba(0,0,0,.15)',
      },
      borderRadius: {
        DEFAULT: '8px',
        lg: '16px',
      },
      maxWidth: {
        '8xl': '1280px',
      },
      keyframes: {
        pulse: {
          '0%, 100%': { boxShadow: '0 4px 20px rgba(37,211,102,.4)' },
          '50%': { boxShadow: '0 4px 30px rgba(37,211,102,.65)' },
        },
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(24px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        'wa-pulse': 'pulse 2.5s infinite',
        'fade-up': 'fadeUp .5s ease forwards',
      },
    },
  },
  plugins: [],
}
