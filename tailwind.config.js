export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#f8f5ee',
          card: '#fcfbf7',
          panel: '#f5efe6',
          muted: '#e7ddd0',
        },
        accent: {
          DEFAULT: '#0f766e',
          hover: '#115e59',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 16px 40px rgba(15, 23, 42, 0.06)',
        card: '0 24px 70px rgba(15, 23, 42, 0.08)',
      },
      borderRadius: {
        '2xl': '1.5rem',
        '3xl': '1.75rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
