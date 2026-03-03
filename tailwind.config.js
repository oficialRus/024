/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050D17',
          900: '#0B1A2B',
          800: '#0F2440',
          700: '#132D52',
          600: '#1A3A63',
        },
        blue: {
          DEFAULT: '#1E5EFF',
          500: '#1E5EFF',
          400: '#4A7FFF',
          300: '#7AA3FF',
          600: '#1545CC',
        },
        teal: {
          DEFAULT: '#2BC4B7',
          500: '#2BC4B7',
          400: '#3DD6C9',
          600: '#1FA99E',
        },
        gray: {
          100: '#F0F3F9',
          200: '#D8DDE8',
          300: '#AAB3C5',
          400: '#7B899E',
          500: '#4A5568',
          600: '#2D3748',
          700: '#1A202C',
          800: '#0F1623',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'SF Pro Display', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(30,94,255,0.15) 0%, transparent 70%)',
        'teal-glow': 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(43,196,183,0.12) 0%, transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(30,94,255,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(30,94,255,0.6)' },
        }
      },
      boxShadow: {
        'glow-blue': '0 0 30px rgba(30,94,255,0.3)',
        'glow-teal': '0 0 30px rgba(43,196,183,0.3)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(30,94,255,0.2)',
      }
    },
  },
  plugins: [],
}

