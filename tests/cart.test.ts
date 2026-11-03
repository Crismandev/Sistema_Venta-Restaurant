import { describe, expect, it } from 'vitest';
import {
  addLine,
  changeQuantity,
  countItems,
  readCart,
  removeLine,
  totalPrice,
  writeCart,
  type CartLine,
} from '../src/stores/cart';

const clasica = { id: 1, name: 'Hamburguesa Clásica', price: 12 };

describe('cart', () => {
  it('adds, increments, decrements to removal, and totals quantities', () => {
    let lines: CartLine[] = [];
    lines = addLine(lines, clasica);
    lines = addLine(lines, clasica);
    lines = addLine(lines, { id: 23, name: 'Inca Kola 500ml', price: 5 });
    expect(countItems(lines)).toBe(3);
    expect(totalPrice(lines)).toBe(29);
    lines = changeQuantity(lines, 1, -1);
    expect(lines.find((line) => line.id === 1)?.quantity).toBe(1);
    lines = changeQuantity(lines, 23, -1);
    expect(lines.some((line) => line.id === 23)).toBe(false);
    lines = removeLine(lines, 1);
    expect(lines).toEqual([]);
  });

  it('persists only valid lines', () => {
    const memory = new Map<string, string>();
    const storage = {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => {
        memory.set(key, value);
      },
    };
    writeCart(storage, [{ ...clasica, quantity: 2 }]);
    expect(readCart(storage)).toEqual([{ ...clasica, quantity: 2 }]);
    memory.set('grill-master-cart', '{"no":"array"}');
    expect(readCart(storage)).toEqual([]);
    memory.set(
      'grill-master-cart',
      JSON.stringify([
        { id: 1, name: 'Hamburguesa Clásica', price: 12, quantity: 1 },
        { id: 'x', name: 'Malo', price: 1, quantity: 1 },
        { id: 2, name: 'Cero', price: 15, quantity: 0 },
      ]),
    );
    expect(readCart(storage)).toEqual([{ id: 1, name: 'Hamburguesa Clásica', price: 12, quantity: 1 }]);
  });
});
