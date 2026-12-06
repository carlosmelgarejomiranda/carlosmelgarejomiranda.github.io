// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://carlosmelgarejomiranda.github.io',
  integrations: [mdx(), sitemap()],
});
