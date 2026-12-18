/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  plugins: [
    // Edge shadows that appear only while a horizontally scrollable region
    // actually has content off-screen, so wide tables signal they can be
    // swiped on narrow viewports. Pure CSS, driven by `background-attachment:
    // local` vs `scroll` - no JS scroll listeners.
    function ({ addUtilities }) {
      addUtilities({
        '.scroll-x': {
          overflowX: 'auto',
          backgroundImage:
            'linear-gradient(to right, #fff 30%, rgba(255,255,255,0)),' +
            'linear-gradient(to right, rgba(255,255,255,0), #fff 70%),' +
            'linear-gradient(to right, rgba(46,66,52,0.08), rgba(46,66,52,0)),' +
            'linear-gradient(to left, rgba(46,66,52,0.08), rgba(46,66,52,0))',
          backgroundPosition: 'left center, right center, left center, right center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '36px 100%, 36px 100%, 12px 100%, 12px 100%',
          backgroundAttachment: 'local, local, scroll, scroll',
        },
      });
    },
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Nunito',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        // Rounded display face for headings on the site and in the workspace.
        // Loaded from Google Fonts in index.html.
        display: ['"Balsamiq Sans"', 'Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Forest / sage green: headings, selected states, positive accents.
        brand: {
          50: '#eff4ec',
          100: '#dde6d6',
          200: '#cfdbc9',
          300: '#a9bfa5',
          400: '#7f9d7f',
          500: '#5a7b5f',
          600: '#3e5a45',
          700: '#344d3b',
          800: '#2e4234',
          900: '#233328',
        },
        // Terracotta: primary actions, links and chart highlights.
        ember: {
          50: '#fdf0e7',
          100: '#fadfce',
          200: '#f3c7a8',
          300: '#e8a574',
          400: '#dd8149',
          500: '#cf6a34',
          600: '#c25a26',
          700: '#a2481c',
          800: '#83391a',
          900: '#6a3018',
        },
        // Deep forest for dark bands, the sidebar and the footer. 700 is the
        // warm grey used for body copy on the marketing site.
        ink: {
          950: '#2e4234',
          900: '#36503f',
          800: '#3e5a45',
          700: '#45483f',
          600: '#5b5e53',
        },
        // Cream page backgrounds.
        bone: {
          50: '#fbf6ec',
          100: '#f7f0e2',
          200: '#f3ecdf',
          300: '#e9dfcc',
          400: '#9a7640',
        },
        // The neutral, success and info ramps used by every workspace page are
        // warmed to sit on cream. Overriding them here keeps all screens on one
        // palette without page-level colour classes.
        slate: {
          50: '#fbf7ee',
          100: '#f4eee1',
          200: '#e8e0cf',
          300: '#d5cbb7',
          400: '#857f71',
          500: '#6b685c',
          600: '#56564b',
          700: '#42463c',
          800: '#2f382f',
          900: '#263a2d',
          950: '#1f2e24',
        },
        emerald: {
          50: '#e9f1e4',
          100: '#dbe8d4',
          400: '#7fae82',
          500: '#4f8a5b',
          600: '#3d7449',
          700: '#33603d',
          800: '#2b4f34',
        },
        sky: {
          50: '#eaf1f3',
          100: '#d8e6ea',
          400: '#6fa0b0',
          500: '#4a8296',
          600: '#3a6c7f',
          700: '#325a69',
          800: '#2b4a56',
        },
      },
      boxShadow: {
        card: '0 1px 2px 0 rgb(46 66 52 / 0.04), 0 2px 6px -2px rgb(46 66 52 / 0.05)',
        lifted: '0 8px 20px -10px rgb(46 66 52 / 0.18), 0 2px 4px -2px rgb(46 66 52 / 0.05)',
        pop: '0 20px 45px -14px rgb(46 66 52 / 0.28), 0 8px 16px -8px rgb(46 66 52 / 0.12)',
        'brand-glow': '0 6px 16px -8px rgb(194 90 38 / 0.55)',
        // Large, soft shadow for the product preview stages on marketing pages.
        stage: '0 34px 60px -30px rgb(46 66 52 / 0.38), 0 10px 24px -16px rgb(46 66 52 / 0.16)',
        'stage-sm':
          '0 22px 44px -24px rgb(46 66 52 / 0.32), 0 6px 14px -10px rgb(46 66 52 / 0.14)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-up': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        // Scroll reveal used by marketing sections (see [data-reveal] in CSS).
        'reveal-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out both',
        'slide-in-up': 'slide-in-up 0.25s ease-out both',
        'scale-in': 'scale-in 0.2s ease-out both',
        'slide-in-right': 'slide-in-right 0.25s ease-out both',
        shimmer: 'shimmer 1.6s linear infinite',
        'reveal-up': 'reveal-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
};