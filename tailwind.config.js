/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        surface: '#f9f9ff',
        'surface-dim': '#cadaff',
        'surface-bright': '#f9f9ff',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f1f3ff',
        'surface-container': '#e8edff',
        'surface-container-high': '#e0e8ff',
        'surface-container-highest': '#d7e2ff',
        'on-surface': '#041b3c',
        'on-surface-variant': '#434654',
        'inverse-surface': '#1d3052',
        'inverse-on-surface': '#edf0ff',
        outline: '#737685',
        'outline-variant': '#c3c6d6',
        'surface-tint': '#0c56d0',
        primary: {
          DEFAULT: '#003d9b',
          container: '#0052cc',
        },
        'on-primary': '#ffffff',
        'on-primary-container': '#c4d2ff',
        'inverse-primary': '#b2c5ff',
        secondary: {
          DEFAULT: '#5c5f60',
          container: '#dee0e2',
        },
        'on-secondary': '#ffffff',
        'on-secondary-container': '#606365',
        tertiary: {
          DEFAULT: '#004b58',
          container: '#006476',
        },
        'on-tertiary': '#ffffff',
        'on-tertiary-container': '#70e2ff',
        error: {
          DEFAULT: '#ba1a1a',
          container: '#ffdad6',
        },
        'on-error': '#ffffff',
        'on-error-container': '#93000a',
        background: '#f9f9ff',
        'on-background': '#041b3c',
        'surface-variant': '#d7e2ff',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Inter', 'sans-serif'],
        label: ['Work Sans', 'sans-serif'],
      },
      borderRadius: {
        'sm': '0.125rem',
        'DEFAULT': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        'xxl': '48px',
      }
    },
  },
  plugins: [],
}
