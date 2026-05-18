/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0a',
        'bg-secondary': '#111111',
        'bg-card': '#141414',
        neon: '#00f5ff',
        secondary: '#7c3aed',
        accent: '#00ffae',
        'neon-dim': 'rgba(0,245,255,0.15)',
        'secondary-dim': 'rgba(124,58,237,0.15)',
        'accent-dim': 'rgba(0,255,174,0.15)',
      },
      fontFamily: {
        grotesk: ['"Space Grotesk"', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.15) 0%, rgba(0,245,255,0.05) 50%, transparent 70%)',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0,245,255,0.4), 0 0 40px rgba(0,245,255,0.2)',
        'neon-sm': '0 0 10px rgba(0,245,255,0.3), 0 0 20px rgba(0,245,255,0.1)',
        'secondary': '0 0 20px rgba(124,58,237,0.4), 0 0 40px rgba(124,58,237,0.2)',
        'accent': '0 0 20px rgba(0,255,174,0.4), 0 0 40px rgba(0,255,174,0.2)',
        'glass': '0 8px 32px rgba(0,0,0,0.3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-neon': 'pulseNeon 2s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseNeon: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(0,245,255,0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(0,245,255,0.7), 0 0 60px rgba(0,245,255,0.3)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
