/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
        green: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e',
          600: '#16a34a',
        },
        orange: {
          50: '#fff7ed',
          100: '#ffedd5',
          600: '#ea580c',
        },
        yellow: {
          50: '#fefce8',
          100: '#fef3c7',
          400: '#facc15',
          600: '#ca8a04',
        },
        purple: {
          500: '#8b5cf6',
        },
        red: {
          500: '#ef4444',
          600: '#dc2626',
        }
      }
    },
  },
  plugins: [],
}