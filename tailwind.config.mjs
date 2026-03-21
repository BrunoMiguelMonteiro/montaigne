/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light Theme (Day)
        paper: '#fcfaf7',
        ink: '#1a1a1a',
        'ink-muted': '#4a4a4a', // Replaces opacity-40 for better readable contrast
        'ink-faint': '#767676', // Replaces opacity-20/30
        
        // Dark Theme (Midnight Library)
        midnight: '#0f1115',
        ivory: '#FBF9F7', // Crisper off-white, less yellowish
        'ivory-muted': '#b3b0ad',
        'ivory-faint': '#7a7876',
      },
      fontFamily: {
        serif: ['Crimson Pro Variable', 'serif'],
        display: ['Spectral', 'serif'],
        sans: ['Montserrat Variable', 'sans-serif'],
      },
    },
  },
  plugins: [],
}