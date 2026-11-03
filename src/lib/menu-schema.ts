import { z } from 'zod';

export const CATEGORIES = [
  'Hamburguesas',
  'Sánguches',
  'Papas y Más',
  'Brochetas y Parrilla',
  'Bebidas',
] as const;

export const dishSchema = z.object({
  id: z.number().int().positive(),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  category: z.enum(CATEGORIES),
  name: z.string().min(1),
  description: z.string().min(1).optional(),
  price: z.number().positive(),
  image: z.string().min(1),
  available: z.boolean(),
  stock: z.number().int().nonnegative().optional(),
  sort: z.number().int(),
});

export const dishListSchema = z.array(dishSchema).superRefine((dishes, ctx) => {
  const ids = new Set<number>();
  const slugs = new Set<string>();
  for (const dish of dishes) {
    if (ids.has(dish.id)) {
      ctx.addIssue({ code: 'custom', message: `id duplicado: ${dish.id}` });
    }
    ids.add(dish.id);
    if (slugs.has(dish.slug)) {
      ctx.addIssue({ code: 'custom', message: `slug duplicado: ${dish.slug}` });
    }
    slugs.add(dish.slug);
  }
});

export type MenuItem = z.infer<typeof dishSchema>;
