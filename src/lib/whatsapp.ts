import { formatMoney } from './money';

export interface OrderLine {
  name: string;
  price: number;
  quantity: number;
}

/** Same message the original script.js sent, including the trailing address prompt. */
export function buildOrderMessage(lines: OrderLine[], restaurant: string): string {
  let total = 0;
  let message = `Hola *${restaurant}*, quiero hacer el siguiente pedido:\n\n`;
  for (const item of lines) {
    const subtotal = item.price * item.quantity;
    message += `• ${item.name} x${item.quantity} - *${formatMoney(subtotal)}*\n`;
    total += subtotal;
  }
  message += `\n*Total a pagar: ${formatMoney(total)}*\n\n`;
  message += '¡Esta es mi dirección: ';
  return message;
}

export function buildWhatsAppUrl(lines: OrderLine[], phone: string, restaurant: string): string {
  const message = buildOrderMessage(lines, restaurant);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
