import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#0b1120',
        panel: '#111826',
        glow: '#6d7cff',
      },
      boxShadow: {
        soft: '0 24px 80px rgba(15, 23, 42, 0.35)',
        glow: '0 0 48px rgba(109, 124, 255, 0.22)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top right, rgba(109,124,255,0.16), transparent 28%), radial-gradient(circle at bottom left, rgba(14,165,233,0.14), transparent 30%)',
      },
    },
  },
  plugins: [],
};

export default config;
