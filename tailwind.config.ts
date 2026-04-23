import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'game-bg': '#0a0a0f',
        'game-surface': '#111118',
        'game-card': '#1a1a2e',
        'game-border': '#2a2a3e',
        'game-red': '#8b0000',
        'game-red-light': '#dc2626',
        'game-red-glow': '#ff000033',
        'game-gold': '#d4af37',
        'game-gold-light': '#f0d060',
        'game-slate': '#1e293b',
        'game-muted': '#6b7280',
        'game-green': '#16a34a',
        'game-blue': '#2563eb',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-red': 'pulse-red 2s ease-in-out infinite',
        'shake': 'shake 0.6s ease-in-out',
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
        'glow-gold': 'glow-gold 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'role-reveal': 'role-reveal 0.6s ease-out',
        'overlay-in': 'overlay-in 0.4s ease-out',
      },
      keyframes: {
        'pulse-red': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(139,0,0,0.3), inset 0 0 20px rgba(139,0,0,0.1)' },
          '50%': { boxShadow: '0 0 80px rgba(220,38,38,0.8), inset 0 0 40px rgba(220,38,38,0.2)' },
        },
        'shake': {
          '0%, 100%': { transform: 'translateX(0) rotate(0deg)' },
          '15%': { transform: 'translateX(-6px) rotate(-1deg)' },
          '30%': { transform: 'translateX(6px) rotate(1deg)' },
          '45%': { transform: 'translateX(-4px) rotate(-0.5deg)' },
          '60%': { transform: 'translateX(4px) rotate(0.5deg)' },
          '75%': { transform: 'translateX(-2px)' },
          '90%': { transform: 'translateX(2px)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'glow-gold': {
          '0%, 100%': { textShadow: '0 0 10px rgba(212,175,55,0.3)' },
          '50%': { textShadow: '0 0 30px rgba(212,175,55,0.9), 0 0 60px rgba(212,175,55,0.4)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'role-reveal': {
          '0%': { opacity: '0', transform: 'scale(0.8) rotateY(90deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotateY(0deg)' },
        },
        'overlay-in': {
          '0%': { opacity: '0', backdropFilter: 'blur(0px)' },
          '100%': { opacity: '1', backdropFilter: 'blur(8px)' },
        },
      },
      backgroundImage: {
        'radial-red': 'radial-gradient(ellipse at center, rgba(139,0,0,0.3) 0%, transparent 70%)',
        'radial-gold': 'radial-gradient(ellipse at center, rgba(212,175,55,0.15) 0%, transparent 70%)',
        'gradient-dark': 'linear-gradient(135deg, #0a0a0f 0%, #111118 50%, #0d0d1a 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
