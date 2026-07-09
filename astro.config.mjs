import { defineConfig } from 'astro/config';

// Static output. `site` is updated to the real Railway domain at deploy time (M6).
export default defineConfig({
  output: 'static',
  site: 'https://cavta.example.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
