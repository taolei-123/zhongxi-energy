/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // 品牌科技感渐变：青 -> 深蓝
        brand: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#22d3ee',
          600: '#0891b2',
          700: '#0369a1',
          800: '#0e7490',
          900: '#155e75',
        },
        // 深色表面层级
        surface: {
          DEFAULT: '#111827',
          light: '#1f2937',
          dark: '#0b1020',
        },
      },
      maxWidth: {
        // 移动端优先，桌面定宽容器
        container: '48rem',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #22d3ee 0%, #0369a1 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}
