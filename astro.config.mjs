import { defineConfig } from 'astro/config';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: 'https://moto2026.paatna.ee',
  trailingSlash: 'never',

  build: {
    format: 'directory',
  },

  adapter: cloudflare()
});