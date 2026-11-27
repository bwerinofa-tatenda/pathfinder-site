import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The final domain is not confirmed yet. Use PUBLIC_SITE_URL when it is; until
// then, canonical tags and the sitemap point at the live Vercel deployment
// rather than the unregistered pathfinder-technologies.io domain.
const siteUrl = process.env.PUBLIC_SITE_URL || 'https://pathfinder-site-ten.vercel.app';

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
