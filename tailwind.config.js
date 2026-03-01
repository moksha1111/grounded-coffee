/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        espresso: '#1C0F08',
        bean:     '#3D1C0C',
        caramel:  '#C4622D',
        cream:    '#F5EDD8',
        oat:      '#EAD9BF',
        fog:      '#9E8E7E',
        latte:    '#D4A96A',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
