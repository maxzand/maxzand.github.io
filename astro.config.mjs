// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://maxzand.github.io',
  trailingSlash: 'always',
  // The /phd/ version is reachable by link but kept out of the sitemap and search results.
  integrations: [sitemap({ filter: (page) => !page.includes('/phd/') })],
});
