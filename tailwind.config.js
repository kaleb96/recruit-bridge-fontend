/** @type {import('tailwindcss').Config} */

export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        monoton: ['Monoton'],
      },
      colors: {
        'theme-header': '#E07A7A',
        'theme-container': '#115D72',
        'theme-item': '#F5E0DF',
        'theme-window': '#D9D9D9',
      },
    },
  },
};
