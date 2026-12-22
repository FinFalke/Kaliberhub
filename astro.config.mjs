import preact from '@astrojs/preact';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kaliberhub.ch',
  trailingSlash: 'always',
  integrations: [preact()],
});
