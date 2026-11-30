import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/config';

export type CaseEntry = CollectionEntry<'cases'>;

/** Адрес кейса без языка: 'ru/fintech-app' → 'fintech-app' */
export const caseSlug = (entry: CaseEntry) => entry.id.split('/').slice(1).join('/');

/** Опубликованные кейсы на нужном языке, отсортированные по полю order. */
export async function getCases(lang: Lang) {
  const all = await getCollection('cases', ({ id, data }) => id.startsWith(`${lang}/`) && !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}
