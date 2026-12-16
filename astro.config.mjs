// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hksoftech.com',
  trailingSlash: 'always',
  // Inline the (small) stylesheet so the first paint does not wait for a CSS request.
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !page.includes('/thank-you/') })],
});
