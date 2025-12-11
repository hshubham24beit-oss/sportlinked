/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#0f172a",
          subtle: "#111827",
          border: "#1f2937"
        },
        brand: {
          DEFAULT: "#14b8a6",
          dark: "#0f766e",
          light: "#5eead4"
        }
      },
      boxShadow: {
        card: "0 10px 30px rgba(0,0,0,0.25)"
      }
    }
  },
  plugins: []
};

