import type { MenuItem } from '../menu-schema';

export type { MenuItem };

/**
 * Data access for the public menu.
 * The UI talks only to this interface. JSON today, Supabase later.
 */
export interface MenuRepo {
  listDishes(): Promise<MenuItem[]>;
  getDish(id: number): Promise<MenuItem | undefined>;
  listCategories(): Promise<string[]>;
}
