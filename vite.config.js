import { defineConfig } from 'vite';

// Source entry is dev.html. `npm run build` bundles it and scripts/make-playable.mjs inlines
// everything into index.html: one self-contained file that plays anywhere (double-click it,
// GitHub Pages, any static host), no server or build step needed.
export default defineConfig({
  base: './',
  server: { open: '/dev.html' },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 4000,
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: { input: 'dev.html', output: { inlineDynamicImports: true } },
  },
});
