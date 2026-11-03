import type { MenuItem } from '../menu-schema';
import type { MenuRepo } from './menu.repo';

/**
 * Future Supabase implementation.
 * Not wired into the static build. Swap it in from `getMenuRepo()` when
 * inventory and auth land: same MenuItem shape, backed by Postgres + RLS.
 */
export class SupabaseMenuRepo implements MenuRepo {
  constructor(private readonly _client: unknown = null) {
    void this._client;
  }

  async listDishes(): Promise<MenuItem[]> {
    throw new Error('SupabaseMenuRepo no está configurado. Usa JsonMenuRepo.');
  }

  async getDish(_id: number): Promise<MenuItem | undefined> {
    throw new Error('SupabaseMenuRepo no está configurado. Usa JsonMenuRepo.');
  }

  async listCategories(): Promise<string[]> {
    throw new Error('SupabaseMenuRepo no está configurado. Usa JsonMenuRepo.');
  }
}
