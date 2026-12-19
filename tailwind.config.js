/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F5F1E7',
          light: '#FAF7F0',
          dark: '#EAE4D6',
        },
        paper: '#FFFFFF',
        ink: {
          DEFAULT: '#292622',
          deep: '#1C1A17',
          soft: '#3D3934',
        },
        taupe: {
          DEFAULT: '#756F65',
          light: '#8E877C',
          dark: '#5E584F',
        },
        border: {
          DEFAULT: '#D8D1C5',
          light: '#E6E0D6',
          dark: '#C4BCAD',
        },
        muted: {
          DEFAULT: '#817966',
          light: '#968E7A',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.02em',
        tight: '-0.01em',
        normal: '0',
        wide: '0.04em',
        wider: '0.08em',
        widest: '0.12em',
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
}
