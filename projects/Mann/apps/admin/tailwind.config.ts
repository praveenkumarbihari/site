import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mann: {
          orange: '#E8652A',
          magenta: '#D946A8',
          dark: '#08080C',
          surface: '#12121A',
          card: '#16161F',
          border: '#FFFFFF14',
        },
      },
    },
  },
  plugins: [],
};

export default config;
