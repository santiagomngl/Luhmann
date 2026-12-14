import { defineConfig } from 'vite';

// Relative base so the built site works from any path:
// a domain root, a GitHub Pages project URL (/Luhmann/), or a sub-folder on any server.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
