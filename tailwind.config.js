/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
    theme: {
      extend: {
        colors: {
          brandPink: "#ec4899",
          brandBlack: "#111111",
          brandWhite: "#ffffff",
        },
      },
    },
    plugins: [],
  }
  