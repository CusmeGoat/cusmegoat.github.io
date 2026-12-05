import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  site: 'https://cusmegoat.github.io',
  output: 'static',
  integrations: [react()],
  cacheDir: fileURLToPath(new URL('./tmp/astro-cache/', import.meta.url)),
});
