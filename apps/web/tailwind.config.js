// @ts-check
/** @type {import('tailwindcss').Config} */
const preset = require('@acme/tailwind-config');

module.exports = {
  presets: [preset],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    '../../packages/ui/src/**/*.{ts,tsx}'
  ]
};
