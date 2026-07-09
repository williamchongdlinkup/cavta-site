import { defineConfig } from 'astro/config';

// Static output. `site` is the live Railway domain — drives canonical + Open Graph URLs.
export default defineConfig({
  output: 'static',
  site: 'https://cavta-site-production.up.railway.app',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
