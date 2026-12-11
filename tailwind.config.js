/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Manrope", "system-ui", "sans-serif"] },
      colors: {
        ink: "#16213E",
        paper: "#F4F6FA",
        brand: { DEFAULT: "#3B5BDB", soft: "#E7ECFD" },
      },
    },
  },
  plugins: [],
};
