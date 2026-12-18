// Theme for the prebuilt stylesheet (assets/tailwind.css).
// After adding or changing Tailwind classes in any page or script, rebuild it with:
//   npx tailwindcss@3.4.17 -i tailwind.input.css -o assets/tailwind.css --minify
module.exports = {
  content: ['./*.html', './assets/*.js'],
  theme: {
    extend: {
      fontFamily: { sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        navy: { DEFAULT: '#020817' },
        gold: { DEFAULT: '#D4A84B', light: '#F1D58A', dark: '#E5BF66' },
        ink: '#F5F5F7',
        mute: 'rgba(255,255,255,0.68)',
        line: 'rgba(255,255,255,0.14)',
        mist: 'rgba(255,255,255,0.09)',
      },
      maxWidth: { site: '1320px' },
      boxShadow: { card: '0 10px 36px -6px rgba(0,0,0,.45)' },
    },
  },
};
