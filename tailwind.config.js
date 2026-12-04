module.exports = {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Cormorant Garamond', 'Noto Serif', 'Georgia', 'serif'],
        serif: ['Cormorant Garamond', 'Playfair Display', 'Noto Serif', 'Georgia', 'serif'],
        sans: ['Be Vietnam Pro', 'Nunito', 'Roboto', 'system-ui', 'sans-serif']
      },
      colors: {
        void: '#13111c',
        abyss: '#1e1a2d',
        mystic: '#48346c',
        gold: {
          200: '#F2EDE4',
          300: '#DEC07C',
          400: '#DEC07C',
          500: '#c7a45e',
          600: '#a68544'
        },
        blush: {
          200: '#C9BDD8',
          300: '#C9BDD8',
          400: '#b39ec9'
        }
      }
    }
  },
  plugins: []
};
