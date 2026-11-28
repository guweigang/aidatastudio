import { defineCollection, z } from 'astro:content';

const articles = defineCollection({ schema: z.object({ title: z.string(), description: z.string(), author: z.string().default('Ai Data Studio'), published: z.coerce.date(), locale: z.enum(['zh', 'en']).default('zh') }) });
export const collections = { articles };
