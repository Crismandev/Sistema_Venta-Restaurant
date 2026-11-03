import { describe, expect, it } from 'vitest';
import menu from '../src/data/menu.json';
import { dishListSchema } from '../src/lib/menu-schema';
import { JsonMenuRepo } from '../src/lib/repo';

describe('menu data', () => {
  it('matches the original 24 dishes, prices, and category order', async () => {
    const dishes = dishListSchema.parse(menu);
    expect(dishes).toHaveLength(24);
    const repo = new JsonMenuRepo();
    expect(await repo.listCategories()).toEqual([
      'Hamburguesas',
      'Sánguches',
      'Papas y Más',
      'Brochetas y Parrilla',
      'Bebidas',
    ]);
    const byId = new Map(dishes.map((dish) => [dish.id, dish]));
    expect(byId.get(1)?.price).toBe(12);
    expect(byId.get(3)?.price).toBe(18.5);
    expect(byId.get(22)?.name).toBe('Hot Dog Clásico');
    expect(byId.get(22)?.image).not.toBe(byId.get(9)?.image);
    expect(byId.get(9)?.image).toBe('butifarra');
    expect(new Set(dishes.map((dish) => dish.image)).size).toBe(24);
    expect(dishes.some((dish) => [16, 20, 21].includes(dish.id))).toBe(false);
  });
});
