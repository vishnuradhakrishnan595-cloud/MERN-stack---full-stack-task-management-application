
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#7657F6",
        dark: "#17152D",
        lavender: "#B8A7FF",
        background: "#F8F7FC",
      },
    },
  },
  plugins: [],
};
