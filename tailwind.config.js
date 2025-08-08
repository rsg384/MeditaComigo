/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f7f9f4',
          100: '#edf2e7',
          200: '#dbe4d1',
          300: '#c3d1b3',
          400: '#a4c3a2',
          500: '#87a96b',
          600: '#6b8e5a',
          700: '#567148',
          800: '#475a3c',
          900: '#3d4b33',
        },
        warm: {
          beige: '#f5f1e8',
          cream: '#fffef7',
        },
        brown: {
          soft: '#8b7355',
          deep: '#5d4e37',
        },
        accent: {
          gold: '#d4a574',
          purple: '#b8a9c9',
          blue: '#a8c8d8',
        },
        surface: {
          DEFAULT: 'rgba(255, 255, 255, 0.95)',
          dark: 'rgba(0, 0, 0, 0.05)',
        },
        shadow: {
          soft: 'rgba(139, 115, 85, 0.1)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #87a96b 0%, #a4c3a2 100%)',
        'gradient-warm': 'linear-gradient(135deg, #f5f1e8 0%, #fffef7 100%)',
      },
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(139, 115, 85, 0.1)',
        'medium': '0 10px 15px -3px rgba(139, 115, 85, 0.1)',
        'large': '0 20px 25px -5px rgba(139, 115, 85, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
} 