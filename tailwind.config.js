/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: { extend: { colors: { border: 'hsl(var(--border))', background: 'hsl(var(--background))', foreground: 'hsl(var(--foreground))', card: 'hsl(var(--card))', muted: 'hsl(var(--muted))', primary: 'hsl(var(--primary))' }, boxShadow: { soft: '0 12px 40px rgba(15, 23, 42, .07)' } } },
  plugins: []
};
