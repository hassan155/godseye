/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue,svelte}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        'on-primary': 'var(--color-on-primary)',
        secondary: 'var(--color-secondary)',
        'on-secondary': 'var(--color-on-secondary)',
        accent: 'var(--color-accent)',
        'on-accent': 'var(--color-on-accent)',
        background: 'var(--color-bg)',
        foreground: 'var(--color-fg)',
        card: 'var(--color-card)',
        'card-foreground': 'var(--color-card-fg)',
        muted: 'var(--color-muted)',
        'muted-foreground': 'var(--color-muted-fg)',
        border: 'var(--color-border)',
        destructive: 'var(--color-destructive)',
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
      },
    },
  },
  plugins: [],
}
