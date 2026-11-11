import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(kind?: 'article' | 'guide'): Promise<Post[]> {
  const all = await getCollection('posts', (p) => !kind || p.data.kind === kind);
  return all.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export const postUrl = (p: Post) => `/${p.data.kind === 'guide' ? 'guides' : 'blog'}/${p.id}`;

// The plates that illustrate a post, by category. Each plate belongs to one category.
const categoryPlates: Record<Post['data']['category'], string[]> = {
  Guides: ['guides'],
  Strategy: ['ai-readiness-assessment', 'recruitment'],
  Automation: ['operational-automation', 'system-data-integration'],
  'AI agents': ['ai-agents', 'cybersecurity-automation'],
  Compliance: ['secure-ai-implementation', 'legal-services'],
  'Sales & CRM': ['sales-marketing', 'revenue-operations'],
  'Finance ops': ['finance-ops', 'financial-services'],
};

// A post's place among the posts of its category, newest first. The posts of a category take
// its plates in turn, so two cards that sit next to each other in a list sorted by date don't
// show the same plate.
const turn = new Map<string, number>();
{
  const seen = new Map<string, number>();
  for (const p of await getPosts()) {
    const n = seen.get(p.data.category) ?? 0;
    turn.set(p.id, n);
    seen.set(p.data.category, n + 1);
  }
}

export const postPlate = (p: Post): string => {
  const set = categoryPlates[p.data.category];
  return set[(turn.get(p.id) ?? 0) % set.length];
};

export const readingMinutes = (p: Post) =>
  Math.max(1, Math.round((p.body ?? '').split(/\s+/).filter(Boolean).length / 220));

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Johannesburg' });
