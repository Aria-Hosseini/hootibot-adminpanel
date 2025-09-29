/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // 👈 اینو اضافه کن
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        vazir: ['Vazirmatn', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
