import { useEffect, useRef, useState } from 'preact/hooks';
import { useStore } from '@nanostores/preact';
import {
  addProduct,
  cartItems,
  countItems,
  hydrateCart,
  removeProduct,
  totalPrice,
  updateQuantity,
  type CartProduct,
} from '../stores/cart';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { formatMoney } from '../lib/money';

interface Props {
  products: CartProduct[];
  phone: string;
  restaurant: string;
}

export default function CartIsland({ products, phone, restaurant }: Props) {
  const items = useStore(cartItems);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const catalog = new Map(products.map((product) => [product.id, product]));

  const lines = items.flatMap((line) => {
    const product = catalog.get(line.id);
    if (!product) return [];
    return [{ ...line, name: product.name, price: product.price }];
  });
  const count = countItems(lines);
  const total = totalPrice(lines);
  const whatsappUrl = buildWhatsAppUrl(lines, phone, restaurant);

  useEffect(() => {
    hydrateCart();
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest<HTMLElement>('[data-add-id]');
      if (!button) return;
      const id = Number(button.dataset.addId);
      const product = catalog.get(id);
      if (!product) return;
      addProduct(product);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [products]);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>('button, a[href]')].filter(
        (element) => !element.hasAttribute('disabled'),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        class="cart-button"
        aria-label={`Abrir carrito, ${count} ${count === 1 ? 'producto' : 'productos'}`}
        onClick={() => setOpen(true)}
      >
        <CartIcon />
        {count > 0 && (
          <span class="cart-counter" aria-hidden="true">
            {count}
          </span>
        )}
      </button>

      <div
        class={open ? 'modal is-open' : 'modal'}
        hidden={!open}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
      >
        <div
          class="modal-content"
          role="dialog"
          aria-modal={open ? 'true' : undefined}
          aria-labelledby="cart-title"
          ref={dialogRef}
        >
          <div class="modal-header">
            <h2 id="cart-title">
              <ClipboardIcon /> Tu Pedido
            </h2>
            <button
              type="button"
              class="close-button"
              ref={closeRef}
              aria-label="Cerrar pedido"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>
          <div class="cart-items">
            {lines.length === 0 ? (
              <div class="cart-empty-message">
                <SadIcon />
                <p>Tu carrito está vacío</p>
              </div>
            ) : (
              lines.map((line) => (
                <div class="cart-item" key={line.id}>
                  <div class="cart-item-info">
                    <div class="item-name">{line.name}</div>
                    <div class="quantity-controls">
                      <button
                        type="button"
                        class="quantity-btn"
                        aria-label={`Disminuir ${line.name}`}
                        onClick={() => updateQuantity(line.id, -1)}
                      >
                        −
                      </button>
                      <span>{line.quantity}</span>
                      <button
                        type="button"
                        class="quantity-btn"
                        aria-label={`Aumentar ${line.name}`}
                        onClick={() => updateQuantity(line.id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <span class="item-price">{formatMoney(line.price * line.quantity)}</span>
                  <button
                    type="button"
                    class="remove-item-btn"
                    aria-label={`Quitar ${line.name}`}
                    onClick={() => removeProduct(line.id)}
                  >
                    <TrashIcon />
                  </button>
                </div>
              ))
            )}
          </div>
          <div class="cart-total">
            <strong>Total:</strong>
            <span>{formatMoney(total)}</span>
          </div>
          <div class="modal-footer">
            {lines.length > 0 ? (
              <a class="whatsapp-button" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Enviar por WhatsApp
              </a>
            ) : (
              <button type="button" class="whatsapp-button" disabled>
                <WhatsAppIcon /> Enviar por WhatsApp
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="9" cy="20" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="18" cy="20" r="1.4" fill="currentColor" stroke="none" />
      <path d="M3 4h2l2.2 11h11.3l2-7H7" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  );
}

function ClipboardIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="6" y="4" width="12" height="16" rx="2" />
      <path d="M9 4.5h6v2H9z" />
      <path d="M9 11h6M9 15h4" stroke-linecap="round" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M4 7h16M9 7V5h6v2M8 7l1 12h6l1-12" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  );
}

function SadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M8 10h.01M16 10h.01M8 16c1.2-1.4 2.5-2 4-2s2.8.6 4 2" stroke-linecap="round" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12.04 3C7.31 3 3.5 6.76 3.5 11.42c0 1.48.4 2.92 1.16 4.19L3.4 21l5.53-1.22a8.7 8.7 0 0 0 3.11.57h.01c4.73 0 8.54-3.76 8.54-8.42C20.59 6.76 16.77 3 12.04 3zm4.96 11.93c-.2.57-1.17 1.08-1.63 1.15-.42.06-.95.09-1.53-.1-.35-.11-.8-.26-1.38-.51-2.43-1.05-4.01-3.5-4.13-3.66-.12-.17-1-1.33-1-2.54s.63-1.8.86-2.05c.22-.24.49-.3.65-.3h.47c.15 0 .35-.06.55.42.2.5.69 1.73.75 1.85.06.13.1.28.02.45-.08.17-.12.28-.24.43-.12.15-.25.33-.36.44-.12.12-.24.25-.1.48.14.24.62 1.02 1.33 1.65.91.81 1.68 1.06 1.92 1.18.24.12.38.1.52-.06.14-.17.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.14 1.15z" />
    </svg>
  );
}
