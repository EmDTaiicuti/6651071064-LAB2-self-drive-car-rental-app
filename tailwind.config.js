/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emeraldBrand: '#059669',
        emeraldDeep: '#065f46',
        paper: '#fffefa',
        softPaper: '#f4f4ec',
        sageBand: '#dfead8',
        ink: '#242723',
        mutedInk: '#5c635a',
        line: '#e1e4dc',
      },
      fontFamily: {
        serifBrand: ['"Times New Roman"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
