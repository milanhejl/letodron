import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://letodron.cz',
  output: 'static',
  compressHTML: true,
  build: { inlineStylesheets: 'never' },
  vite: { build: { minify: true, cssMinify: true, assetsInlineLimit: 0 } }
});
