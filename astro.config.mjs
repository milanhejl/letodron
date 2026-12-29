import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://letodron.cz',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: { inlineStylesheets: 'never' },
  vite: { build: { minify: true, cssMinify: true, assetsInlineLimit: 0 } }
});
