// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import admin from './admin/integration.mjs';

// https://astro.build/config
export default defineConfig({
  // Домен сайта — нужен для sitemap, canonical и Open Graph
  site: 'https://nidtefes.ru',
  integrations: [
    admin(),
    mdx(),
    sitemap({
      // hreflang-ссылки между русской и английской версиями в sitemap
      i18n: { defaultLocale: 'ru', locales: { ru: 'ru-RU', en: 'en-US' } },
    }),
  ],
  // Локальный сервер слушает 127.0.0.1: без этого он слушает только IPv6 (::1) и localhost:4321 может не открываться
  server: { host: '127.0.0.1' },
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
