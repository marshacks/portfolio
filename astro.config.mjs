// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import admin from './admin/integration.mjs';

// https://astro.build/config
export default defineConfig({
  // Домен сайта — нужен для canonical и Open Graph
  site: 'https://nidtefes.ru',
  integrations: [
    admin(),
    mdx(),
  ],
  // Локальный сервер слушает 127.0.0.1: без этого он слушает только IPv6 (::1) и localhost:4321 может не открываться
  server: { host: '127.0.0.1' },
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
