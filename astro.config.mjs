import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The production domain is not confirmed yet; see src/config.ts.
export default defineConfig({
  site: 'https://pathfinder-technologies.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
