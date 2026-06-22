/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        cream: '#FFF8E7',
        'cream-dark': '#F5E6C8',
        noodle: '#F4D06F',
        'noodle-dark': '#D4A84B',
        soup: '#8B4513',
        'soup-light': '#A0522D',
        primary: '#FF6B35',
        'primary-dark': '#E55A2B',
        'primary-light': '#FF8C5A',
        accent: '#FF8C42',
        warning: '#FF4444',
        'warning-light': '#FF6B6B',
      },
      fontFamily: {
        hand: ['"ZCOOL KuaiLe"', '"Ma Shan Zheng"', 'cursive', 'sans-serif'],
        sans: ['"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', 'sans-serif'],
      },
      boxShadow: {
        'hand': '4px 4px 0px rgba(0,0,0,0.1)',
        'hand-hover': '6px 6px 0px rgba(0,0,0,0.15)',
        'glow-red': '0 0 20px rgba(255,68,68,0.6), 0 0 40px rgba(255,68,68,0.3)',
      },
      animation: {
        'shake': 'shake 0.5s ease-in-out',
        'steam-float': 'steamFloat 3s ease-in-out infinite',
        'pulse-red': 'pulseRed 1.5s ease-in-out infinite',
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translate(-4px, 0)' },
          '20%, 40%, 60%, 80%': { transform: 'translate(4px, 0)' },
        },
        steamFloat: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0.7' },
          '50%': { transform: 'translateY(-20px) scale(1.1)', opacity: '0.4' },
          '100%': { transform: 'translateY(-40px) scale(0.8)', opacity: '0' },
        },
        pulseRed: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(255,68,68,0.4), inset 0 0 10px rgba(255,68,68,0.1)' },
          '50%': { boxShadow: '0 0 30px rgba(255,68,68,0.7), inset 0 0 20px rgba(255,68,68,0.2)' },
        },
      },
    },
  },
  plugins: [],
};
