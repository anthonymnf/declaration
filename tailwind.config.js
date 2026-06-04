/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        rose:      '#e8b4b8',
        'deep-rose': '#c17b82',
        wine:      '#7a3040',
        blush:     '#f9eeef',
        cream:     '#fdf8f4',
        gold:      '#c9a96e',
        dark:      '#1a0f12',
        mid:       '#4a2530',
        'text-main': '#2d1518',
        'text-soft': '#7a5560',
        'text-muted': '#b89099',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease forwards',
        'heartbeat': 'heartbeat 1.4s ease infinite',
        'pulse-slow': 'pulseSlow 4s ease-in-out infinite',
        'float-up': 'floatUp 4s ease-in forwards',
        'bounce-dot': 'bounceDot 1.2s infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        heartbeat: {
          '0%,100%': { transform: 'scale(1)' },
          '14%':     { transform: 'scale(1.15)' },
          '28%':     { transform: 'scale(1)' },
          '42%':     { transform: 'scale(1.1)' },
          '70%':     { transform: 'scale(1)' },
        },
        pulseSlow: {
          '0%,100%': { transform: 'translate(-50%,-52%) scale(1)' },
          '50%':     { transform: 'translate(-50%,-52%) scale(1.04)' },
        },
        floatUp: {
          '0%':   { opacity: '0', transform: 'translateY(0) scale(0.5)' },
          '20%':  { opacity: '1' },
          '80%':  { opacity: '0.7' },
          '100%': { opacity: '0', transform: 'translateY(-120px) scale(1.2)' },
        },
        bounceDot: {
          '0%,60%,100%': { transform: 'translateY(0)' },
          '30%':         { transform: 'translateY(-5px)' },
        },
      },
    },
  },
  plugins: [],
}
