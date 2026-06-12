/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'dh-navy':     '#0F172A',
        'dh-navy-800': '#1E293B',
        'dh-navy-700': '#334155',
        'dh-navy-600': '#475569',
        'dh-navy-500': '#64748B',
        'dh-blue':     '#0369A1',
        'dh-blue-l':   '#0284C7',
        'dh-blue-xl':  '#0EA5E9',
        'dh-bg':       '#F8FAFC',
        'dh-text':     '#020617',
        'dh-muted':    '#64748B',
        'dh-border':   '#E2E8F0',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body:    ['"Open Sans"', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [],
};
