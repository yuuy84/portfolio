/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        aincrad: {
          obsidian: '#060913',
          slate: '#0c1324',
          panel: 'rgba(12, 19, 36, 0.72)',
          cyan: '#38bdf8',
          neon: '#22d3ee',
          amber: '#f59e0b',
          gold: '#fbbf24',
          emerald: '#34d399',
          crimson: '#fb7185',
        },
      },
      fontFamily: {
        sans: ['"Rajdhani"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        display: ['"Orbitron"', '"Rajdhani"', 'sans-serif'],
      },
      boxShadow: {
        sao: '0 0 24px rgba(34, 211, 238, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
        'sao-amber': '0 0 24px rgba(245, 158, 11, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
      },
    },
  },
  plugins: [],
};
