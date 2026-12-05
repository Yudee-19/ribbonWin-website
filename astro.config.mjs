// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

// Set `site` to the real address before deploying (used for canonical URLs and the sitemap).
export default defineConfig({
  site: 'https://ribbonwin.yudee.dev',
  integrations: [preact()],
});
