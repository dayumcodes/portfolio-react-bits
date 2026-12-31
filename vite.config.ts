import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Served from https://dayumcodes.github.io/portfolio-react-bits/
export default defineConfig({
  base: '/portfolio-react-bits/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 2048,
  },
});
