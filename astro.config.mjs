// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  output: 'static',
  build: {
    assets: '_astro',
    assetsPrefix: './'
  },
  base: './',
  trailingSlash: 'never',
  vite: {
    build: {
      assetsInlineLimit: 0
    }
  }
});
