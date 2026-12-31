/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,ts}'],
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["lofi"],
    darkTheme: false,
    logs: false,
  },
};
