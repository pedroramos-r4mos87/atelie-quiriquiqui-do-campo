/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'laranja-quiri': '#E06A26', // Laranja principal da logo
        'roxo-quiri': '#A02B7A',    // Magenta/Roxo do fundo
        'amarelo-quiri': '#EBD542', // Amarelo do miolo da flor
        'fundo-quiri': '#FFFFFF',   // Branco para os fundos claros
      }
    },
  },
  plugins: [],
}