/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
      colors: {
        luxuryGold: "#C1A57B",
        deepBlack: "#1A1A1A",
        softWhite: "#F5F5F5",
      },
    },
  },
  plugins: [],
};
