import preact from '@astrojs/preact';
import { defineConfig } from 'astro/config';
import sitemap from './scripts/sitemap.js';

export default defineConfig({
  site: 'https://kaliberhub.ch',
  trailingSlash: 'always',
  integrations: [preact(), sitemap()],
});
