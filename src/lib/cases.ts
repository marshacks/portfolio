import { getCollection } from 'astro:content';

/** Опубликованные кейсы, отсортированные по полю order. */
export async function getCases() {
  const all = await getCollection('cases', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}
