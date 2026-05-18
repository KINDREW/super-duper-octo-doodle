/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        lime: {
          DEFAULT: '#C8F135',
          dim: '#a8cc1f',
          50: 'rgba(200,241,53,0.06)',
          100: 'rgba(200,241,53,0.12)',
          200: 'rgba(200,241,53,0.25)',
          border: 'rgba(200,241,53,0.35)',
        },
        ink: {
          DEFAULT: '#0A0A0A',
          2: '#111111',
          3: '#1A1A1A',
          4: '#222222',
        },
        border: 'rgba(255,255,255,0.08)',
      },
      animation: {
        marquee: 'marquee 22s linear infinite',
        pulse_dot: 'pulse_dot 2s ease-in-out infinite',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        pulse_dot: { '0%,100%': { opacity: '1', transform: 'scale(1)' }, '50%': { opacity: '0.4', transform: 'scale(0.7)' } },
      },
    },
  },
  plugins: [],
}
