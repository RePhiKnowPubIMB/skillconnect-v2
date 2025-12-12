/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
        "*.{js,ts,jsx,tsx,mdx}"
    ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#2563EB',
          teal: '#14B8A6',
        },
      },
    },
  },
  plugins: [],
};
