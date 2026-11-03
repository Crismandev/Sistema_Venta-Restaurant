import { JsonMenuRepo } from './menu.json';
import type { MenuRepo } from './menu.repo';

export type { MenuItem, MenuRepo } from './menu.repo';
export { JsonMenuRepo } from './menu.json';
export { SupabaseMenuRepo } from './menu.supabase';

/** The only place that chooses where the menu comes from. */
export function getMenuRepo(): MenuRepo {
  return new JsonMenuRepo();
}
