import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://moto2026.paatna.ee',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
});
