/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#07111d',
        panel: '#0b1725',
        panel2: '#0e1d2d',
        line: '#1b3041',
        neon: '#a3ff5f',
        muted: '#91a3b5'
      },
      boxShadow: {
        glow: '0 0 30px rgba(163,255,95,.12)',
        card: '0 14px 45px rgba(0,0,0,.18)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
