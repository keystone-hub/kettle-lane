import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative links, so the site works in any folder of any server.
  base: './',
  plugins: [react()],
  build: { outDir: '../dist/site', emptyOutDir: true },
});
