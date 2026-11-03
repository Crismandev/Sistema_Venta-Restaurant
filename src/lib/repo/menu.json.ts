import menuData from '../../data/menu.json';
import { dishListSchema, type MenuItem } from '../menu-schema';
import type { MenuRepo } from './menu.repo';

const dishes: MenuItem[] = dishListSchema.parse(menuData);

export class JsonMenuRepo implements MenuRepo {
  async listDishes(): Promise<MenuItem[]> {
    return [...dishes].sort((a, b) => a.sort - b.sort);
  }

  async getDish(id: number): Promise<MenuItem | undefined> {
    return dishes.find((dish) => dish.id === id);
  }

  async listCategories(): Promise<string[]> {
    const ordered = [...dishes].sort((a, b) => a.sort - b.sort);
    return [...new Set(ordered.map((dish) => dish.category))];
  }
}
