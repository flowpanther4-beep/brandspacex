/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      borderRadius: {
        "3xl": "1.75rem"
      },
      boxShadow: {
        "kora": "0 24px 60px rgba(15, 23, 42, 0.20)"
      }
    },
  },
  plugins: [],
};
