import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://www.aidata.studio',
  integrations: [mdx()],
  output: 'static',
  build: { format: 'directory' }
});
