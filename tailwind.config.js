/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#10263E',
          dark: '#0A192A',
          light: '#1A3A5C',
        },
        brand: {
          DEFAULT: '#0645ff',
          hover: '#0537cc',
          active: '#042ea8',
          soft: '#EBF0FF',
          tint: '#F4F7FF',
        },
        teal: {
          DEFAULT: '#168B9B',
          accessible: '#0F6E7B',
          soft: '#E6F4F6',
          tint: '#F0F8F9',
        },
        softgrey: '#F4F7FA',
        charcoal: '#1F2937',
      },
      fontFamily: {
        heading: ['Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 2px 12px -2px rgba(16, 38, 62, 0.05), 0 1px 3px 0 rgba(16, 38, 62, 0.03)',
        card: '0 12px 32px -6px rgba(16, 38, 62, 0.08), 0 2px 6px -1px rgba(16, 38, 62, 0.04)',
        elevated: '0 20px 48px -12px rgba(16, 38, 62, 0.14)',
      },
    },
  },
  plugins: [],
};
