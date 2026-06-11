/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neon-black': '#0a0e27',
        'neon-cyan': '#00ffff',
        'neon-purple': '#b600ff',
        'neon-magenta': '#ff0080',
        'neon-green': '#00ff41',
        'neon-orange': '#ff6600',
        'neon-yellow': '#ffff00',
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'neon-cyan': '0 0 10px #00ffff, 0 0 20px #00ffff88, 0 0 40px #00ffff44',
        'neon-purple': '0 0 10px #b600ff, 0 0 20px #b600ff88, 0 0 40px #b600ff44',
        'neon-magenta': '0 0 10px #ff0080, 0 0 20px #ff008088, 0 0 40px #ff008044',
        'neon-glow-lg': '0 0 30px rgba(255, 0, 128, 0.4), 0 0 60px rgba(0, 255, 255, 0.2)',
      },
      animation: {
        'neon-pulse': 'neon-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glitch': 'glitch 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite',
        'glitch-2': 'glitch-2 3s infinite',
        'float': 'float 6s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        'neon-pulse': {
          '0%, 100%': { opacity: 1, filter: 'brightness(1)' },
          '50%': { opacity: 0.7, filter: 'brightness(1.5)' },
        },
        'glitch': {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        'glitch-2': {
          '0%': { transform: 'none', opacity: '1' },
          '7%': { transform: 'skew(-0.5deg, -0.9deg)', opacity: '0.75' },
          '10%': { transform: 'none', opacity: '1' },
          '27%': { transform: 'none', opacity: '1' },
          '30%': { transform: 'skew(0.8deg, -0.1deg)', opacity: '0.75' },
          '35%': { transform: 'none', opacity: '1' },
          '52%': { transform: 'none', opacity: '1' },
          '55%': { transform: 'skew(-1deg, 0.2deg)', opacity: '0.75' },
          '50%': { transform: 'none', opacity: '1' },
          '72%': { transform: 'none', opacity: '1' },
          '75%': { transform: 'skew(0.4deg, 1deg)', opacity: '0.75' },
          '80%': { transform: 'none', opacity: '1' },
          '100%': { transform: 'none', opacity: '1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'scanline': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        }
      },
    },
  },
  plugins: [],
}
