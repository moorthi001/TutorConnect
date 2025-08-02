/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#007bff",
        secondary: "#030017",
        tertiary: "#030017",
        quaternary: "#030017",
        quinary: "#030017",
        senary: "#030017",
        septenary: "#030017",
        octonary: "#030017",
      },
    },
  },
  plugins: [],
}

