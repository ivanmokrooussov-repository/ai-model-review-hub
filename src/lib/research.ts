import { getCollection, type CollectionEntry } from 'astro:content';

export type ResearchArticle = CollectionEntry<'research'>;

export async function getResearch(): Promise<ResearchArticle[]> {
  const articles = await getCollection('research', ({ data }) => data.draft !== true);
  return articles.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function researchPath(slug: string): string {
  return `/research/${slug}/`;
}
