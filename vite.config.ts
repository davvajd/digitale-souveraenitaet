import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Ein klassisches IIFE-Bundle ohne Chunks: läuft auch über file:// ohne Modul-/CORS-Probleme.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2021',
    assetsInlineLimit: 10_000_000,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true, entryFileNames: 'app.js', assetFileNames: 'app[extname]' } },
  },
});
