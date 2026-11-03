import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['Guides', 'Strategy', 'Automation', 'AI agents', 'Compliance', 'Sales & CRM', 'Finance ops']),
    kind: z.enum(['article', 'guide']),
  }),
});

export const collections = { posts };
