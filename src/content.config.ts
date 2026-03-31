import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const essaysCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/essays' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.date(),
    chapter: z.string().optional(),
    theme: z.string().optional(),
    source: z.string().url().optional(),
  }),
});

export const collections = {
  'essays': essaysCollection,
};
