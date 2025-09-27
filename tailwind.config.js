/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}", // مسیر فایل‌های پروژه
  ],
  theme: {
    extend: {
      fontFamily: {
        vazir: ['Vazirmatn', 'sans-serif'], // تعریف فونت وزیر
      },
    },
  },
  plugins: [],
}
