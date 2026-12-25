import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#07050F',
        panel: '#110D22',
        'panel-2': '#151029',
        'panel-3': '#1c1538',
        border: 'rgba(180,160,255,.14)',
        'border-strong': 'rgba(180,160,255,.32)',
        ink: '#F1EEFA',
        muted: '#9C95B8',
        dim: '#6f6890',
        violet: '#7C4DFF',
        orchid: '#E58BFF',
        core: '#FFF4FF',
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        ctl: '10px',
        panel: '18px',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(124,77,255,.55)',
        'glow-orchid': '0 0 44px -8px rgba(229,139,255,.5)',
      },
    },
  },
  plugins: [],
};

export default config;
