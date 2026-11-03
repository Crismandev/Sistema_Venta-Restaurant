import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { dishSchema } from './lib/menu-schema';

const menu = defineCollection({
  loader: file('src/data/menu.json'),
  schema: dishSchema.omit({ id: true }),
});

export const collections = { menu };
