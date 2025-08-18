/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        main: "var(--main-bg)",
        toggle: "var(--toggle-bg)",
        screen: "var(--screen-bg)",
        key: "var(--key-bg)",
        shadow: "var(--key-shadow)",
        text: "var(--text-color)"
      },
      fontFamily: {
        'calculator': ['system-ui', '-apple-system', 'sans-serif'],
      }
    }
  },
  plugins: []
}
