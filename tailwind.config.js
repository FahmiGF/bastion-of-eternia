/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medieval: {
          gold: '#f59e0b',
          dark: '#0f172a',
          surface: '#1e293b',
          border: '#334155',
          accent: '#d97706',
          crimson: '#991b1b',
          arcane: '#7c3aed',
          emerald: '#059669',
          wood: '#78350f'
        }
      },
      fontFamily: {
        fantasy: ['Cinzel', 'Trajan Pro', 'Georgia', 'serif'],
        medieval: ['MedievalSharp', 'Uncial Antiqua', 'serif']
      }
    },
  },
  plugins: [],
}
