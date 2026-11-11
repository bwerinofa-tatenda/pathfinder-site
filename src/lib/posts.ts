import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(kind?: 'article' | 'guide'): Promise<Post[]> {
  const all = await getCollection('posts', (p) => !kind || p.data.kind === kind);
  return all.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export const postUrl = (p: Post) => `/${p.data.kind === 'guide' ? 'guides' : 'blog'}/${p.id}`;

// The plate that illustrates a post, chosen by its category.
const categoryPlates: Record<Post['data']['category'], string> = {
  Guides: 'guides',
  Strategy: 'ai-readiness-assessment',
  Automation: 'operational-automation',
  'AI agents': 'ai-agents',
  Compliance: 'secure-ai-implementation',
  'Sales & CRM': 'sales-marketing',
  'Finance ops': 'finance-ops',
};
export const postPlate = (p: Post): string => categoryPlates[p.data.category] ?? 'guides';

export const readingMinutes = (p: Post) =>
  Math.max(1, Math.round((p.body ?? '').split(/\s+/).filter(Boolean).length / 220));

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Johannesburg' });
