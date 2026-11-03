import { gzipSync } from 'node:zlib';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const MAX_IMAGES = Math.floor(1.5 * 1024 * 1024);
const MAX_FILE = 80 * 1024;
const MAX_JS = 30 * 1024;
const IMAGE_EXT = new Set(['.avif', '.webp', '.jpg', '.jpeg', '.png', '.gif', '.svg']);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

const files = await walk(dist);
const images = [];
let jsGzip = 0;
for (const file of files) {
  const ext = path.extname(file).toLowerCase();
  const info = await stat(file);
  if (IMAGE_EXT.has(ext)) images.push({ file, size: info.size });
  if (ext === '.js') {
    const source = await readFile(file);
    jsGzip += gzipSync(source).length;
  }
}

const imageTotal = images.reduce((sum, image) => sum + image.size, 0);
const offenders = images.filter((image) => image.size > MAX_FILE);
const lines = [
  `Imágenes: ${(imageTotal / 1024).toFixed(1)} KB en ${images.length} archivos (tope ${(MAX_IMAGES / 1024).toFixed(0)} KB)`,
  `JS gzip: ${(jsGzip / 1024).toFixed(1)} KB (tope ${(MAX_JS / 1024).toFixed(0)} KB)`,
];
let failed = false;
if (imageTotal > MAX_IMAGES) {
  failed = true;
  lines.push('ERROR: el peso total de imágenes supera 1.5 MB.');
}
if (offenders.length > 0) {
  failed = true;
  for (const image of offenders) {
    lines.push(`ERROR: ${path.relative(dist, image.file)} pesa ${(image.size / 1024).toFixed(1)} KB`);
  }
}
if (jsGzip > MAX_JS) {
  failed = true;
  lines.push('ERROR: el JavaScript supera 30 KB gzip.');
}
console.log(lines.join('\n'));
if (failed) process.exit(1);
