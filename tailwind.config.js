/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        odoo: {
          purple: '#714B67',
          'purple-light': '#875A7B',
          'purple-dark': '#5a3d53',
          'purple-hover': 'rgba(255,255,255,0.08)',
          'purple-active': 'rgba(255,255,255,0.15)',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
