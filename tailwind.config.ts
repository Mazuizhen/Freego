import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#f5ecd8',
        ink: '#2f2214',
        burgundy: '#5f1a1a'
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif']
      },
      keyframes: {
        inkGrow: {
          '0%': { strokeDashoffset: '1400', opacity: '0.25' },
          '100%': { strokeDashoffset: '0', opacity: '1' }
        }
      },
      animation: {
        inkGrow: 'inkGrow 2.5s ease-out forwards'
      }
    }
  },
  plugins: []
};

export default config;
