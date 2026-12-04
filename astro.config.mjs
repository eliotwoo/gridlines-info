// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://gridlines.info',
  integrations: [sitemap()],
  // Static output: Cloudflare serves the built `dist/` folder directly.
  output: 'static',
});
