/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./public/index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#eef6ff',
          100: '#d9e9ff',
          200: '#b5d3ff',
          300: '#8bb4e8',
          400: '#6a93c4',
          500: '#4d739e',
          600: '#38567a',
          700: '#243b58',
          800: '#121f33',
          900: '#0a1220',
          950: '#050810',
        },
        cyan: {
          DEFAULT: '#00e5ff',
          soft: 'rgba(0, 229, 255, 0.15)',
          dim: '#00b8d4',
        },
        violet: {
          DEFAULT: '#8b5cf6',
          soft: 'rgba(139, 92, 246, 0.18)',
          glow: '#a78bfa',
        },
        accent: {
          DEFAULT: '#00e5ff',
          dim: '#00b8d4',
          soft: 'rgba(0, 229, 255, 0.12)',
        },
        primary: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#00e5ff',
          600: '#00b8d4',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
          950: '#083344',
        },
        secondary: {
          50: '#eef6ff',
          100: '#d9e9ff',
          200: '#b5d3ff',
          300: '#8bb4e8',
          400: '#6a93c4',
          500: '#4d739e',
          600: '#38567a',
          700: '#243b58',
          800: '#121f33',
          900: '#0a1220',
        },
        success: '#22c55e',
        warning: '#f59e0b',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'sans-serif'],
        display: ['"Space Grotesk"', 'ui-sans-serif', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      boxShadow: {
        glow: '0 0 24px rgba(0, 229, 255, 0.45), 0 0 48px rgba(0, 229, 255, 0.2)',
        'glow-sm': '0 0 16px rgba(0, 229, 255, 0.35)',
        'glow-violet': '0 0 20px rgba(139, 92, 246, 0.4)',
        glass: '0 8px 32px rgba(0, 0, 0, 0.45)',
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(rgba(0,229,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.06) 1px, transparent 1px)',
        'brand-gradient': 'linear-gradient(135deg, #00e5ff 0%, #3b82f6 50%, #8b5cf6 100%)',
        'cta-gradient': 'linear-gradient(90deg, #2563eb 0%, #00e5ff 100%)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
    },
  },
  plugins: [],
}
