/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body:    ['var(--font-body)', 'sans-serif'],
        telugu:  ['Noto Sans Telugu', 'sans-serif'],
        hindi:   ['Noto Sans Devanagari', 'sans-serif'],
      },
      colors: {
        soil:    '#1a0f00',
        earth:   '#3d1f00',
        mud:     '#6b3a1f',
        harvest: '#f5a623',
        gold:    '#ffd700',
        leaf:    '#2d7d32',
        sprout:  '#4caf50',
        lime:    '#8bc34a',
        sky:     '#0288d1',
        cloud:   '#e1f5fe',
        grain:   '#fff8e1',
        dusk:    '#ff8f00',
        ember:   '#ff5722',
      },
    },
  },
  plugins: [],
}
