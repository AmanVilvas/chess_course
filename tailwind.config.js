/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        luxe: {
          bg: '#f9f9f7',
          text: '#1a1c1b',
          primary: '#000000',
          secondary: '#5e5d67',
          accent: '#8b5cf6',
          accentDim: '#23005c',
          accentLight: '#e9ddff',
          accentLightDim: '#d0bcff',
          border: '#c4c7c7',
          container: '#eeeeec',
          containerLow: '#f4f4f2',
          containerHigh: '#e8e8e6'
        },
        gm: {
          bg: '#0b1326',
          text: '#dae2fd',
          primary: '#bdc2ff',
          secondary: '#ffb95f',
          tertiary: '#4edea3',
          success: '#10b981',
          card: 'rgba(30, 41, 59, 0.6)',
          surface: '#171f33',
          surfaceLow: '#131b2e',
          surfaceLowest: '#060e20',
          surfaceHigh: '#222a3d',
          surfaceHighest: '#2d3449',
          border: 'rgba(51, 65, 85, 0.5)',
          borderHover: '#475569',
          locked: '#334155',
          unlocked: '#5E6AD2',
          completed: '#10B981',
          gold: '#F59E0B'
        }
      },
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        hanken: ["var(--font-hanken)", "sans-serif"],
        geist: ["var(--font-geist)", "sans-serif"],
        geistmono: ["var(--font-geist-mono)", "monospace"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        sm: '0.25rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1.5rem',
        full: '9999px',
      },
      spacing: {
        'margin-desktop': '40px',
        'margin-mobile': '16px',
        'gutter': '24px',
        'container-max': '1280px',
      }
    },
  },
  plugins: [],
}
