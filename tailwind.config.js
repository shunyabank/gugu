/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eef6ff",
          100: "#dbeefe",
          200: "#b7dcfd",
          300: "#8ac3fb",
          400: "#55a4f7",
          500: "#1e7ae6",  /* main brand blue */
          600: "#155fc5",
          700: "#124ea3",
          800: "#113f82",
          900: "#0d2c59"
        }
      },
      gradientColorStops: {
        'brand-start': '#f5faff',
        'brand-end': '#ffffff'
      }
    }
  },
  plugins: [],
};
