// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: замените на свой домен — нужен для sitemap, canonical и Open Graph
  site: 'https://example.ru',
  integrations: [mdx(), sitemap()],
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
