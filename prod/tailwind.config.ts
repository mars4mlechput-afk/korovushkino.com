import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './contexts/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  corePlugins: {
    container: false,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-alegreya-sans)', 'sans-serif'],
      },
      fontWeight: {
        semibold: '700',
        extralight: '100',
      },
      colors: {
        primary: 'var(--color-primary)',
        'primary-hover': 'var(--color-primary-hover)',
        white: 'rgb(var(--color-white-rgb) / <alpha-value>)',
        background: 'var(--color-background)',
      },
      textColor: {
        brand: 'var(--color-text-primary)',
        secondary: 'var(--color-text-secondary)',
        invert: 'var(--color-text-invert)',
        highlight: 'var(--color-text-highlight)',
      },
    },
  },
  plugins: [
    function ({ addComponents }: { addComponents: (c: Record<string, Record<string, string>>) => void }) {
      addComponents({
        '.container': {
          width: '100%',
          maxWidth: '1280px',
          marginLeft: 'auto',
          marginRight: 'auto',
          paddingLeft: '1rem',
          paddingRight: '1rem',
        },
      })
    },
  ],
}
export default config

