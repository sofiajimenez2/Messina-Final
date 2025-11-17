/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#F1EEEA",
        primary: "#005598",
        accent:  "#DF5438",
        borderc: "#A9ABAE",
        textc:   "#201E1E",
        mutedc:  "#4E5A62",
      },
      borderRadius: {
        '2xl': '1rem',
      },
    },
  },
  plugins: [],
};
