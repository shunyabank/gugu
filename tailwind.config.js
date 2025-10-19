/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eef6ff",
          100: "#daecff",
          200: "#b7d8ff",
          300: "#8cbcff",
          400: "#5b98fb",
          500: "#2f74f1",
          600: "#1f5ed1",
          700: "#1749a8",
          800: "#133d85",
          900: "#0f2e63"
        },
        ink: {
          50:  "#f6f7fb",
          100: "#eceff6",
          200: "#d7dbe8",
          300: "#b3bcd0",
          400: "#8294b0",
          500: "#586c89",
          600: "#40516c",
          700: "#2f3c52",
          800: "#242f40",
          900: "#1a2330"
        }
      },
      boxShadow: {
        soft: "0 8px 30px rgba(17, 24, 39, 0.08)"
      }
    }
  },
  plugins: [],
};
