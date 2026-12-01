import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const wiki = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/wiki' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    plugin: z.enum(['traderoutes', 'aicordia']),
    section: z.string(),
    order: z.number().int().positive(),
    updatedAt: z.union([z.string(), z.date()]).transform((val) =>
      val instanceof Date ? val.toISOString().slice(0, 10) : val
    ),
  }),
});

export const collections = { wiki };
