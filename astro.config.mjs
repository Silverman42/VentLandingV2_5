// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Keep addresses such as /easypay.html, so existing links still work
  build: { format: 'file' },
  trailingSlash: 'never',
  compressHTML: true,
  // Leave the CSS as written, so browsers get exactly the rules in src/styles
  vite: { build: { cssMinify: false } },
});
