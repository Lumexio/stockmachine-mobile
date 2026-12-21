/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    // Square corners everywhere, like the web and desktop apps; rounded-full stays for circles.
    borderRadius: { none: '0px', sm: '0px', DEFAULT: '0px', md: '0px', lg: '0px', xl: '0px', '2xl': '0px', '3xl': '0px', full: '9999px' },
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--theme-primary, #C62828)',
          light: 'var(--theme-primary-light, #EF5350)',
          dark: 'var(--theme-primary-dark, #B71C1C)',
          // Translucent, so the same tint works on light and dark cards (error boxes, the selected option).
          tint: 'rgba(198, 40, 40, 0.14)',
        },
        // Solid fills that carry white text at 4.5:1 or more (stock entry, withdrawal, export).
        fill: { success: '#2E7D32', warning: '#B45309' },
        theme: {
          background: 'var(--theme-background)',
          surface: 'var(--theme-surface)',
          card: 'var(--theme-card)',
          text: 'var(--theme-text)',
          textSecondary: 'var(--theme-text-secondary)',
          border: 'var(--theme-border)',
          icon: 'var(--theme-icon)',
          success: 'var(--theme-success)',
          warning: 'var(--theme-warning)',
          error: 'var(--theme-error)',
          info: 'var(--theme-info)',
        }
      },
      minHeight: {
        touchable: '44px',
      },
      minWidth: {
        touchable: '44px',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0,0,0,0.06)',
      }
    },
  },
  plugins: [],
};
