/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./screens/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "gray-1": "rgba(51, 51, 51, 1)",
        "op-black": "rgba(20, 35, 38, 1)",
        "op-charcoal": "rgba(58, 70, 73, 1)",
        "op-dark-gray": "rgba(96, 106, 108, 1)",
        "op-off-white": "rgba(237, 238, 238, 1)",
        "op-teal": "rgba(3, 150, 166, 1)",
      },
    },
  },
  plugins: [],
};
