/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FAF6F0',
        paperdeep: '#F3ECE2',
        ink: '#2B2622',
        inksoft: '#5C5650',
        earth: '#9B5B3C',
        sky: '#3D5A6C',
        gold: '#C9A961',
        line: '#E4DCD0',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        sans: ['var(--font-public-sans)', 'sans-serif'],
      },
      maxWidth: {
        site: '1320px',
      },
    },
  },
  plugins: [],
}
