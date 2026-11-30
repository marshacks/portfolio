// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Домен сайта — нужен для sitemap, canonical и Open Graph
  site: 'https://nidtefes.ru',
  integrations: [
    mdx(),
    sitemap({
      // hreflang-ссылки между русской и английской версиями в sitemap
      i18n: { defaultLocale: 'ru', locales: { ru: 'ru-RU', en: 'en-US' } },
    }),
  ],
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
