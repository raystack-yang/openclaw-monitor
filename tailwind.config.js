/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F8FAFC',       // slate-50
        surface: 'rgba(255, 255, 255, 0.9)', // White glass
        surfaceHighlight: 'rgba(59, 130, 246, 0.05)', 
        primary: '#3B82F6',          // blue-500
        secondary: '#10B981',        // emerald-500
        accent: '#F59E0B',           // amber-500 (used for warnings/alerts)
        textMain: '#0F172A',         // slate-900
        textMuted: '#64748B',        // slate-500
        border: 'rgba(203, 213, 225, 0.4)', // slate-300 transparent
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}

