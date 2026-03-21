import { defineCollection, z } from 'astro:content';

const essaysCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.date(),
    chapter: z.string().optional(),
    theme: z.string().optional(),
  }),
});

export const collections = {
  'essays': essaysCollection,
};
