/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#09090c', 900: '#0f0f14', 800: '#16161d', 700: '#1f1f28' },
        coral: { 300: '#ffb09a', 400: '#ff8f73', 500: '#ff7a59' },
        lilac: { 300: '#d8c8ff', 400: '#c4b0ff' },
        mint: { 300: '#9ff0cf', 400: '#6ee7b7' },
      },
      fontFamily: {
        sans: ['"Space Grotesk Variable"', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
