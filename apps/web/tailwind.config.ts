import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Versus Design System Colors
      colors: {
        // Primary - Electric Blue (use sparingly)
        primary: {
          DEFAULT: '#0095FF',
          dark: '#0077CC',
        },
        // Backgrounds
        surface: {
          base: '#0A0A0A',
          elevated: '#111111',
          overlay: '#1A1A1A',
        },
        // Text
        text: {
          primary: '#F5F5F5',
          secondary: '#999999',
          muted: '#666666',
        },
        // System
        error: '#E53935',
        // Border
        border: {
          DEFAULT: 'rgba(255, 255, 255, 0.08)',
          hover: 'rgba(255, 255, 255, 0.12)',
        },
      },
      // Font families
      fontFamily: {
        display: ['var(--font-bebas)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      // Border radius - subtle, never pill shapes
      borderRadius: {
        sm: '3px',
        DEFAULT: '4px',
        md: '5px',
        lg: '8px',
      },
      // Touch target sizes
      spacing: {
        'touch-min': '44px',
        'touch': '56px',
        'touch-lg': '72px',
      },
      // Font sizes with fluid scaling
      fontSize: {
        // Fluid score display - scales from phone to TV
        'score-sm': ['clamp(2rem, 5vw, 3rem)', { lineHeight: '1', fontWeight: '400' }],
        'score': ['clamp(3rem, 8vw, 6rem)', { lineHeight: '1', fontWeight: '400' }],
        'score-lg': ['clamp(4rem, 12vw, 10rem)', { lineHeight: '1', fontWeight: '400' }],
        // UI text
        'ui-xs': ['0.75rem', { lineHeight: '1', letterSpacing: '0.05em' }],
        'ui-sm': ['0.875rem', { lineHeight: '1.25', letterSpacing: '0.05em' }],
        'ui': ['1rem', { lineHeight: '1.5', letterSpacing: '0.025em' }],
        'ui-lg': ['1.125rem', { lineHeight: '1.5', letterSpacing: '0.025em' }],
      },
      // Letter spacing for uppercase text
      letterSpacing: {
        ui: '0.05em',
        display: '0.1em',
      },
      // Safe area support
      padding: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-left': 'env(safe-area-inset-left)',
        'safe-right': 'env(safe-area-inset-right)',
      },
    },
  },
  plugins: [],
}

export default config
