# Grill Master — Carta Digital con Carrito y Pedidos por WhatsApp

> Proyecto de **Pixelia Web** · Páginas Web y Automatización de Pedidos para Restaurantes ([pixeliaweb.netlify.app](https://pixeliaweb.netlify.app/#inicio))

**Problema:** Negocios de comida rápida y restaurantes pierden ventas diarias por demoras al responder mensajes, enviar cartas en PDF difíciles de leer desde el celular y tomar pedidos incompletos por chat.

**Solución:** Carta digital ultrarrápida y *mobile-first* construida con Astro 7 y una isla reactiva en Preact para el carrito de compras (persistencia en `localStorage`, filtros por categoría e imágenes optimizadas en AVIF/WebP). Con unos toques, el cliente arma su pedido y lo envía estructurado directamente al WhatsApp del restaurante, con arquitectura desacoplada lista para conectar a Supabase.

**Tecnologías:** Astro 7, Preact, TypeScript, Tailwind CSS v4, Nanostores + Zod, Vitest, Netlify.

**Resultado / Valor:** Acelera la toma de pedidos por delivery eliminando fricción en el celular, con tiempos de carga instantáneos y cero comisiones por intermediarios.

**Despliegue:**
- **Demo en vivo:** [grillmasterweb.netlify.app](https://grillmasterweb.netlify.app/)
- **Despliegue en un comando:** `npm run build && npx netlify deploy --prod --dir=dist`

**¿Quieres una carta digital conectada a WhatsApp para tu restaurante?** Pide tu demo o cotización en [pixeliaweb.netlify.app](https://pixeliaweb.netlify.app) · [crisman.dev@gmail.com](mailto:crisman.dev@gmail.com)

---

## Scripts de desarrollo

```bash
npm install
npm run dev      # Servidor local
npm test         # Pruebas con Vitest
npm run build    # Optimización AVIF/WebP + build estático + control de presupuesto
```
