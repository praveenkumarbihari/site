import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        mann: {
          orange: '#E8652A',
          'orange-hover': '#D4561F',
          magenta: '#D946A8',
          'magenta-hover': '#C03698',
          dark: '#08080C',
          surface: '#12121A',
          card: '#16161F',
          border: '#FFFFFF14',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(ellipse 80% 60% at 70% 20%, rgba(232,101,42,0.12) 0%, transparent 60%)',
        'card-glow': 'radial-gradient(circle at top right, rgba(217,70,168,0.08) 0%, transparent 50%)',
      },
    },
  },
  plugins: [],
};

export default config;
