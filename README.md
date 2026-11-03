# Grill Master

Carta digital estática de Grill Master. El cliente arma el pedido y lo envía por WhatsApp.

La versión HTML original (sin build, con las fotos de ~72 MB) sigue en el tag `v1-html-original`.

## Stack

- Astro 7, salida estática
- TypeScript
- Tailwind CSS v4 (tokens `#FFB300`, `#101010`, `#1A1A1A`)
- Una isla Preact para el carrito, con `nanostores` y persistencia en `localStorage`
- Fuentes Anton y Poppins autoalojadas
- Iconos SVG en línea
- Fotos propias en AVIF y WebP

## Datos

`src/data/menu.json` es la carta: los 24 platos del sitio original (ids 1–15, 17–19 y 22–27). La propuesta decía 26, pero tanto `productsDB` como su propia tabla listan estos 24. La UI solo habla con `MenuRepo` (`src/lib/repo`). Hoy la implementación es `JsonMenuRepo`. `SupabaseMenuRepo` queda lista para enchufar inventario y login sin cambiar la carta.

El número de WhatsApp vive en `src/data/site.json` (`whatsapp`). El texto del pedido conserva el formato original.

## Scripts

```bash
npm install
npm run dev
npm test
npm run build
```

`npm run build` optimiza las fotos, genera `dist/` y falla si las imágenes pasan de 1.5 MB, si un archivo pasa de 80 KB, o si el JS pasa de 30 KB gzip.

Las fotos maestras están en `src/assets/photos`. `scripts/optimize-images.mjs` escribe `public/media` y `src/data/images.manifest.json`.

## Netlify

`netlify.toml` publica `dist` con `npm run build` y deja caché de un año en `/_astro/*` y `/media/*` (nombres con hash).

## Módulos futuros

`src/modules/inventory`, `src/modules/auth` y `src/modules/admin` están reservados y todavía no tienen código. Ver el README de cada uno.
