import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './config/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        espresso: '#1C0F0A',
        'espresso-mid': '#2C1810',
        cinnamon: '#C4622D',
        terracotta: '#B85C38',
        cream: '#F5E6D3',
        beige: '#EDD9C0',
        'off-white': '#FAF7F2',
        'warm-gray': '#9B8C85',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.25em',
        widest2: '0.35em',
      },
      animation: {
        'slide-up': 'slideUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fadeIn 0.8s ease-out both',
        'reveal-right': 'revealRight 1s cubic-bezier(0.77, 0, 0.175, 1) both',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'bounce-slow': 'bounceSlow 2.5s ease-in-out infinite',
        'grain': 'grain 8s steps(10) infinite',
        'line-grow': 'lineGrow 1s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      keyframes: {
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(50px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        revealRight: {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0% 0 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        bounceSlow: {
          '0%, 100%': { transform: 'translateX(-50%) translateY(0)' },
          '50%': { transform: 'translateX(-50%) translateY(-6px)' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-3%, -4%)' },
          '20%': { transform: 'translate(-6%, 2%)' },
          '30%': { transform: 'translate(3%, -5%)' },
          '40%': { transform: 'translate(-3%, 5%)' },
          '50%': { transform: 'translate(-5%, 2%)' },
          '60%': { transform: 'translate(5%, 0%)' },
          '70%': { transform: 'translate(0%, 5%)' },
          '80%': { transform: 'translate(-4%, 2%)' },
          '90%': { transform: 'translate(3%, 3%)' },
        },
        lineGrow: {
          '0%': { transform: 'scaleX(0)', transformOrigin: 'left' },
          '100%': { transform: 'scaleX(1)', transformOrigin: 'left' },
        },
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}

export default config
