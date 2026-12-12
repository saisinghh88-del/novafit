/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: { 950: '#07070f', 900: '#0b0b17', 800: '#11111f', 700: '#1a1a2e', 600: '#26263d' },
        volt: { 400: '#4d8dff', 500: '#2f6bff', 600: '#1f54e0' },
        violet: { 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed' },
      },
      backgroundImage: {
        'nova-gradient': 'linear-gradient(120deg, #2f6bff 0%, #8b5cf6 100%)',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(79,110,255,0.55)',
      },
      keyframes: {
        rise: { '0%': { opacity: '0', transform: 'translateY(18px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        drift: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        pop: { '0%': { transform: 'scale(.96)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
      },
      animation: {
        rise: 'rise .7s cubic-bezier(.2,.7,.2,1) both',
        drift: 'drift 7s ease-in-out infinite',
        shimmer: 'shimmer 1.6s infinite',
        pop: 'pop .25s ease-out both',
      },
    },
  },
  plugins: [],
}
