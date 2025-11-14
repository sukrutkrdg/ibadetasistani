/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#10B981", // emerald-500
        secondary: "#F59E0B", // amber-500
        background: "#F9FAFB", // gray-50
        card: "#FFFFFF",
        danger: "#EF4444", // red-500
      },
    },
  },
  plugins: [],
};
