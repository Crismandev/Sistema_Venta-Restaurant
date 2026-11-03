import { atom } from 'nanostores';

export interface CartLine {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface CartProduct {
  id: number;
  name: string;
  price: number;
}

export const CART_STORAGE_KEY = 'grill-master-cart';

export const cartItems = atom<CartLine[]>([]);

let hydrated = false;

export function readCart(storage: Pick<Storage, 'getItem'>): CartLine[] {
  try {
    const raw = storage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((item) => {
      if (!item || typeof item !== 'object') return [];
      const line = item as Partial<CartLine>;
      if (typeof line.id !== 'number' || !Number.isInteger(line.id)) return [];
      if (typeof line.name !== 'string' || line.name.length === 0) return [];
      if (typeof line.price !== 'number' || !Number.isFinite(line.price)) return [];
      if (typeof line.quantity !== 'number' || !Number.isInteger(line.quantity) || line.quantity < 1) {
        return [];
      }
      return [{ id: line.id, name: line.name, price: line.price, quantity: line.quantity }];
    });
  } catch {
    return [];
  }
}

export function writeCart(storage: Pick<Storage, 'setItem'>, lines: CartLine[]): void {
  storage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
}

export function addLine(lines: CartLine[], product: CartProduct): CartLine[] {
  const existing = lines.find((line) => line.id === product.id);
  if (!existing) return [...lines, { ...product, quantity: 1 }];
  return lines.map((line) =>
    line.id === product.id
      ? { ...line, quantity: line.quantity + 1, name: product.name, price: product.price }
      : line,
  );
}

export function changeQuantity(lines: CartLine[], id: number, delta: number): CartLine[] {
  return lines.flatMap((line) => {
    if (line.id !== id) return [line];
    const quantity = line.quantity + delta;
    return quantity < 1 ? [] : [{ ...line, quantity }];
  });
}

export function removeLine(lines: CartLine[], id: number): CartLine[] {
  return lines.filter((line) => line.id !== id);
}

export function countItems(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export function totalPrice(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
}

export function addProduct(product: CartProduct): void {
  cartItems.set(addLine(cartItems.get(), product));
}

export function updateQuantity(id: number, delta: number): void {
  cartItems.set(changeQuantity(cartItems.get(), id, delta));
}

export function removeProduct(id: number): void {
  cartItems.set(removeLine(cartItems.get(), id));
}

/** Load the saved cart after mount so server HTML and the first client render match. */
export function hydrateCart(): void {
  if (hydrated || typeof localStorage === 'undefined') return;
  hydrated = true;
  cartItems.set(readCart(localStorage));
  cartItems.subscribe((lines) => writeCart(localStorage, lines));
}
