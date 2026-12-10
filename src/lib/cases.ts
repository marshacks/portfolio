import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/config';

export type CaseEntry = CollectionEntry<'cases'>;

/** Адрес кейса без языка: 'ru/fintech-app' → 'fintech-app' */
export const caseSlug = (entry: CaseEntry) => entry.id.split('/').slice(1).join('/');

/** Последний год кейса: 2025 → 2025, '2020–2026' → 2026. */
export const yearEnd = (year: number | string) => Number(String(year).match(/\d{4}/g)?.pop() ?? 0);

/** Опубликованные кейсы на нужном языке, отсортированные по полю order, затем по свежести. */
export async function getCases(lang: Lang) {
  const all = await getCollection('cases', ({ id, data }) => id.startsWith(`${lang}/`) && !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || yearEnd(b.data.year) - yearEnd(a.data.year));
}
