/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F8F5EE',
        paper2: '#F1ECE2',
        paper3: '#E9E3D6',
        folio: '#FDFCFA',
        ink: '#161614',
        ink2: '#4F4B44',
        surface: '#787368',
        line: '#DDD8CE',
        'line-strong': '#BDB6A8',
        navy: '#1E3A6E',
        'navy-deep': '#152B54',
        'navy-wash': '#EEF2F8',
        brass: '#9B7E46',
        'brass-wash': '#F6F1E6',
        night: '#141923',
        night2: '#1B2230',
        nline: '#2D3648',
        nmuted: '#9AA3B5',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        ledger: '1340px',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-rev': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        pinPing: {
          '0%': { opacity: '0.9', transform: 'scale(0.5)' },
          '100%': { opacity: '0', transform: 'scale(2)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmerLine: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
      },
      animation: {
        marquee: 'marquee 48s linear infinite',
        'marquee-rev': 'marquee-rev 54s linear infinite',
        'pin-ping': 'pinPing 2.6s cubic-bezier(0.16, 1, 0.3, 1) infinite',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'shimmer-line': 'shimmerLine 2.8s ease-in-out infinite',
      },
      boxShadow: {
        folio: '0 24px 60px -28px rgba(22, 22, 20, 0.14), 0 4px 14px -4px rgba(30, 58, 110, 0.06)',
        'folio-hover': '0 32px 72px -24px rgba(30, 58, 110, 0.18), 0 8px 20px -6px rgba(22, 22, 20, 0.08)',
      },
    },
  },
  plugins: [],
};
