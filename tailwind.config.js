/** Configuration Tailwind CSS v3 — build de production du portfolio.
 *  Regénérer assets/tailwind.css après toute modification de classes dans index.html :
 *    npx tailwindcss@3 -c tailwind.config.js -i tailwind.input.css -o assets/tailwind.css --minify
 */
module.exports = {
  content: ['./index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: '#0B0F17',
        surface: '#111827',
        line: '#1F2937',
        plasma: '#06B6D4',
        'plasma-hover': '#22D3EE',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
};
