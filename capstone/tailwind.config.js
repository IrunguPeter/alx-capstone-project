/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx,py}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
        display: ['"IM Fell English SC"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: '#f4f0e7',
        fold: '#fafaf7',
        line: '#ccd4c8',
        ink: {
          DEFAULT: '#2a2f28',
          soft: '#5f695e',
          faint: '#879184',
        },
        sage: {
          DEFAULT: '#90a48e',
          deep: '#627f68',
          tint: '#dde6da',
        },
      },
      boxShadow: {
        fold: '0 18px 36px -24px rgba(42, 47, 40, 0.34)',
        lift: '0 28px 54px -28px rgba(42, 47, 40, 0.4)',
      },
    },
  },
  plugins: [],
}
