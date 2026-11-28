import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.enum(['RB', 'ME', 'SD'])),
      image: image(),
      alt: z.string(),
      link: z.string().optional(),
      linkLabel: z.string().optional(),
    }),
});

export const collections = { projects };
