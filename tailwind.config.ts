import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',

  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],

  theme: {
    container: {
      center: true,
      padding: '1.25rem',
      screens: {
        '2xl': '1240px',
      },
    },

    extend: {
      colors: {
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          muted: 'rgb(var(--ink-muted) / <alpha-value>)',
        },

        surface: {
          DEFAULT: 'rgb(var(--surface) / <alpha-value>)',
          raised: 'rgb(var(--surface-raised) / <alpha-value>)',
        },

        base: 'rgb(var(--base) / <alpha-value>)',

        line: 'rgb(var(--line) / <alpha-value>)',

        cyan: {
          DEFAULT: 'rgb(var(--cyan) / <alpha-value>)',
        },

        violet: {
          DEFAULT: 'rgb(var(--violet) / <alpha-value>)',
        },

        amber: {
          DEFAULT: 'rgb(var(--amber) / <alpha-value>)',
        },
      },

      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },

      backgroundImage: {
        'grid-dots':
          'radial-gradient(rgb(var(--line) / 0.55) 1px, transparent 1px)',

        aurora:
          'radial-gradient(60% 50% at 20% 10%, rgb(var(--cyan) / 0.18), transparent), radial-gradient(50% 45% at 85% 20%, rgb(var(--violet) / 0.16), transparent)',
      },

      keyframes: {
        blink: {
          '0%, 49%': {
            opacity: '1',
          },
          '50%, 100%': {
            opacity: '0',
          },
        },

        'fade-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(14px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },

        float: {
          '0%, 100%': {
            transform: 'translateY(0px)',
          },
          '50%': {
            transform: 'translateY(-10px)',
          },
        },

        'pulse-node': {
          '0%, 100%': {
            opacity: '0.55',
            transform: 'scale(1)',
          },
          '50%': {
            opacity: '1',
            transform: 'scale(1.12)',
          },
        },
      },

      animation: {
        blink: 'blink 1s step-end infinite',

        'fade-up':
          'fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both',

        float: 'float 6s ease-in-out infinite',

        'pulse-node':
          'pulse-node 2.6s ease-in-out infinite',
      },
    },
  },

  plugins: [],
};

export default config;