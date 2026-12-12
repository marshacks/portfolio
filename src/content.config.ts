import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Каждый кейс — отдельный .mdx файл в src/content/cases/
const cases = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/cases' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      client: z.string(),
      role: z.string(),
      year: z.union([z.number().int(), z.string().regex(/^\d{4}((–| — )\d{4})?$/, 'год: 2025 или диапазон 2020–2026 / 2020 — 2026')]),
      duration: z.string().optional(),
      tags: z.array(z.string()).default([]),
      cover: image(),
      coverAlt: z.string(),
      // Галерея: файлы одинаковые в ru и en, подписи (alt) — на своём языке; пустая подпись допустима
      gallery: z.array(z.object({ src: image(), alt: z.string().default('') })).default([]),
      accent: z.string().default('#5b5bf0'),
      // Ссылка на макеты в Figma (одна для обеих версий); пусто — ссылка на странице не показывается
      figma: z.string().url().optional(),
      // Ссылка на готовый результат (сайт, приложение, бот); пусто — ссылка не показывается
      result: z.string().url().optional(),
      order: z.number().default(100), // меньше — выше в списке
      featured: z.boolean().default(false), // показывать на главной
      draft: z.boolean().default(false), // скрыть с сайта
    }),
});

export const collections = { cases };
