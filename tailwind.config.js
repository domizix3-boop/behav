/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta del brief: crema de fondo, oliva, marrón para texto, acento tostado.
        cream: { DEFAULT: '#F7F3EC', 50: '#FCFAF6', 200: '#EFE7DA', 300: '#E4D8C6' },
        olive: { DEFAULT: '#5C6E49', 50: '#EEF0E8', 100: '#DDE3D2', 700: '#4A5A3A', 800: '#3B4730', 900: '#2D3625' },
        ink: { DEFAULT: '#3A332B', soft: '#6A5F52' },
        accent: { DEFAULT: '#C97B3C', light: '#F1DCC6', deep: '#9A5424', ground: '#A55A26' },
        whatsapp: { DEFAULT: '#25D366', hover: '#2EE073', ink: '#0B2E22' },
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.75rem' },
      boxShadow: {
        soft: '0 1px 2px rgba(58,51,43,.05), 0 16px 36px -22px rgba(58,51,43,.35)',
        lift: '0 2px 6px rgba(58,51,43,.07), 0 28px 56px -26px rgba(58,51,43,.5)',
      },
      maxWidth: { wrap: '76rem' },
      transitionTimingFunction: { out: 'cubic-bezier(.22,1,.36,1)' },
    },
  },
  plugins: [],
};
