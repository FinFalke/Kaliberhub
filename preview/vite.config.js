import preact from '@preact/preset-vite';
import { defineConfig } from 'vite';
/** Builds the whole website as one page for the private preview; it draws the same components as the real site. */
export default defineConfig({ root: 'preview', base: './', publicDir: '../public', plugins: [preact()], build: { outDir: 'dist', emptyOutDir: true, assetsInlineLimit: 0 } });
