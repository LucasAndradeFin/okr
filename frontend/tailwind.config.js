/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Hierarquia por níveis
        vision: {
          bg: '#FEE2E2',
          text: '#991B1B',
          border: '#FCA5A5',
        },
        mission: {
          bg: '#FFEDD5',
          text: '#9A3412',
          border: '#FDBA74',
        },
        objective: {
          bg: '#E9D5FF',
          text: '#6B21A8',
          border: '#C084FC',
        },
        keyResult: {
          bg: '#DBEAFE',
          text: '#1E40AF',
          border: '#93C5FD',
        },
        actionPlan: {
          bg: '#D1FAE5',
          text: '#065F46',
          border: '#6EE7B7',
        },
        // Departamentos
        dept: {
          comercial: '#10B981',
          financeiro: '#3B82F6',
          producao: '#F59E0B',
          rh: '#8B5CF6',
          ti: '#EC4899',
        },
        // Status
        status: {
          notStarted: '#94A3B8',
          inProgress: '#3B82F6',
          completed: '#10B981',
          delayed: '#EF4444',
          blocked: '#DC2626',
        },
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
