/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        islamic: {
          green: '#1B5E20',
          'green-light': '#4CAF50',
          'green-pale': '#E8F5E9',
          gold: '#D4AF37',
          'gold-light': '#F5D061',
          cream: '#FFF8E7',
          dark: '#1A1A2E',
          'dark-card': '#16213E',
          teal: '#0F3D3E',
          sand: '#F5F0E8',
          border: '#E8DCC8',
        }
      },
      fontFamily: {
        arabic: ['Amiri', 'serif'],
        sans: ['Cairo', 'sans-serif'],
      },
      animation: {
        'pop': 'pop 0.2s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'scale-in': 'scaleIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'bounce-soft': 'bounceSoft 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        pop: {
          '0%': { transform: 'scale(0.95)' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.3)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        bounceSoft: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.15)' },
          '70%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'gold': '0 4px 20px rgba(212, 175, 55, 0.4)',
        'green': '0 4px 20px rgba(27, 94, 32, 0.3)',
        'inner-gold': 'inset 0 2px 8px rgba(212, 175, 55, 0.2)',
      },
    },
  },
  plugins: [],
}
