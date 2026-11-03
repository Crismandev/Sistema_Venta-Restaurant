import { describe, expect, it } from 'vitest';
import { WHATSAPP_NUMBER } from '../src/config';
import { buildOrderMessage, buildWhatsAppUrl } from '../src/lib/whatsapp';

describe('whatsapp order', () => {
  const lines = [
    { name: 'Hamburguesa Clásica', price: 12, quantity: 2 },
    { name: 'Inca Kola 500ml', price: 5, quantity: 1 },
  ];

  it('keeps the original message, including the open address line', () => {
    expect(buildOrderMessage(lines, 'Grill Master')).toBe(
      [
        'Hola *Grill Master*, quiero hacer el siguiente pedido:',
        '',
        '• Hamburguesa Clásica x2 - *S/ 24.00*',
        '• Inca Kola 500ml x1 - *S/ 5.00*',
        '',
        '*Total a pagar: S/ 29.00*',
        '',
        '¡Esta es mi dirección: ',
      ].join('\n'),
    );
  });

  it('uses the configured number without rewriting it', () => {
    expect(WHATSAPP_NUMBER).toBe('+51904032964');
    const url = buildWhatsAppUrl(lines, WHATSAPP_NUMBER, 'Grill Master');
    expect(url.startsWith('https://wa.me/+51904032964?text=')).toBe(true);
    expect(decodeURIComponent(url.split('?text=')[1] ?? '')).toContain('*Total a pagar: S/ 29.00*');
  });
});
