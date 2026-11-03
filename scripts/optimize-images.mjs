import { createHash } from 'node:crypto';
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mastersDir = path.join(root, 'src/assets/photos');
const outDir = path.join(root, 'public/media');
const manifestPath = path.join(root, 'src/data/images.manifest.json');
const artifactsDir = '/opt/cursor/artifacts/assets';

const BUDGET = Math.floor(1.5 * 1024 * 1024);
const PER_FILE = 80 * 1024;
const DISH_WIDTHS = [480, 800];
const HERO_WIDTHS = [800, 1400];

async function prepareMasters() {
  const existing = await readdir(mastersDir).catch(() => []);
  const refresh = process.argv.includes('--from-artifacts');
  if (existing.some((name) => name.endsWith('.jpg')) && !refresh) return;

  await mkdir(mastersDir, { recursive: true });
  const files = (await readdir(artifactsDir)).filter((name) => name.endsWith('.jpg'));
  if (files.length === 0) {
    throw new Error('No hay fotos maestras en src/assets/photos ni en los artefactos generados.');
  }
  for (const name of files) {
    const stem = path.basename(name, '.jpg');
    const input = path.join(artifactsDir, name);
    const output = path.join(mastersDir, `${stem}.jpg`);
    const pipeline = sharp(input).rotate();
    if (stem === 'og') {
      pipeline.resize(1600, 900, { fit: 'cover', position: 'attention' });
    } else if (stem === 'hero') {
      pipeline.resize({ width: 1600, withoutEnlargement: true });
    } else {
      pipeline.resize(1200, 1200, { fit: 'cover', position: 'attention' });
    }
    await pipeline.jpeg({ quality: 74, mozjpeg: true }).toFile(output);
  }
}

async function encode(input, { width, height, format, quality }) {
  let pipeline = sharp(input).rotate();
  if (height) pipeline = pipeline.resize(width, height, { fit: 'cover', position: 'attention' });
  else pipeline = pipeline.resize({ width, withoutEnlargement: false });

  let q = quality;
  let buffer = await pipeline.toFormat(sharpFormat(format), formatOptions(format, q)).toBuffer();
  while (buffer.length > PER_FILE && q > 18) {
    q -= 4;
    buffer = await sharp(input)
      .rotate()
      .resize(height ? { width, height, fit: 'cover', position: 'attention' } : { width })
      .toFormat(sharpFormat(format), formatOptions(format, q))
      .toBuffer();
  }
  return { buffer, quality: q };
}

function sharpFormat(format) {
  return format === 'jpg' ? 'jpeg' : format;
}

function formatOptions(format, quality) {
  if (format === 'avif') return { quality, effort: 4, chromaSubsampling: '4:2:0' };
  if (format === 'webp') return { quality, effort: 4, smartSubsample: true };
  return { quality, mozjpeg: true };
}

function fileName(stem, width, format, buffer) {
  const hash = createHash('sha1').update(buffer).digest('hex').slice(0, 8);
  return `${stem}-${width}.${hash}.${format}`;
}

async function emitSet(input, stem, widths, avifQ, webpQ, heightFor) {
  const variants = { avif: [], webp: [] };
  const files = [];
  for (const width of widths) {
    const height = heightFor ? heightFor(width) : undefined;
    for (const format of ['avif', 'webp']) {
      const quality = format === 'avif' ? avifQ : webpQ;
      const { buffer } = await encode(input, { width, height, format, quality });
      const name = fileName(stem, width, format, buffer);
      files.push({ name, buffer });
      variants[format].push({ src: `/media/${name}`, w: width });
    }
  }
  const meta = await sharp(input).metadata();
  const sampleWidth = widths[widths.length - 1];
  const sampleHeight = heightFor ? heightFor(sampleWidth) : Math.round((sampleWidth * (meta.height ?? 1)) / (meta.width ?? 1));
  return {
    files,
    picture: { ...variants, width: sampleWidth, height: sampleHeight },
  };
}

async function build(params) {
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  const files = [];
  const dishes = {};
  const names = (await readdir(mastersDir)).filter((name) => name.endsWith('.jpg')).sort();

  for (const name of names) {
    const stem = path.basename(name, '.jpg');
    const input = path.join(mastersDir, name);
    if (stem === 'hero' || stem === 'og') continue;
    const emitted = await emitSet(input, stem, DISH_WIDTHS, params.dishAvif, params.dishWebp, (width) => width);
    dishes[stem] = emitted.picture;
    files.push(...emitted.files);
  }

  const hero = await emitSet(
    path.join(mastersDir, 'hero.jpg'),
    'hero',
    HERO_WIDTHS,
    params.heroAvif,
    params.heroWebp,
  );
  files.push(...hero.files);

  const og = await encode(path.join(mastersDir, 'og.jpg'), {
    width: 1200,
    height: 630,
    format: 'jpg',
    quality: params.og,
  });
  const ogName = `og-1200.${createHash('sha1').update(og.buffer).digest('hex').slice(0, 8)}.jpg`;
  files.push({ name: ogName, buffer: og.buffer });

  const total = files.reduce((sum, file) => sum + file.buffer.length, 0);
  const maxFile = files.reduce((max, file) => Math.max(max, file.buffer.length), 0);
  return {
    files,
    total,
    maxFile,
    manifest: {
      dishes,
      hero: hero.picture,
      og: { src: `/media/${ogName}`, width: 1200, height: 630 },
    },
  };
}

await prepareMasters();

let params = { dishAvif: 24, dishWebp: 18, heroAvif: 34, heroWebp: 34, og: 40 };
let result = await build(params);
console.log(
  `pass 0: ${(result.total / 1024).toFixed(0)} KB, max ${(result.maxFile / 1024).toFixed(0)} KB, q=${JSON.stringify(params)}`,
);
let guard = 0;
while ((result.total > BUDGET || result.maxFile > PER_FILE) && guard < 6) {
  guard += 1;
  params = {
    dishAvif: Math.max(14, params.dishAvif - 2),
    dishWebp: Math.max(12, params.dishWebp - 2),
    heroAvif: Math.max(20, params.heroAvif - 2),
    heroWebp: Math.max(22, params.heroWebp - 2),
    og: Math.max(32, params.og - 3),
  };
  result = await build(params);
  console.log(
    `pass ${guard}: ${(result.total / 1024).toFixed(0)} KB, max ${(result.maxFile / 1024).toFixed(0)} KB, q=${JSON.stringify(params)}`,
  );
}

if (result.total > BUDGET || result.maxFile > PER_FILE) {
  console.error(
    `Presupuesto incumplido: ${(result.total / 1024).toFixed(1)} KB total, máximo ${(result.maxFile / 1024).toFixed(1)} KB`,
  );
  process.exit(1);
}

await Promise.all(result.files.map((file) => writeFile(path.join(outDir, file.name), file.buffer)));
await writeFile(manifestPath, `${JSON.stringify(result.manifest, null, 2)}\n`);
console.log(
  `Imágenes listas: ${result.files.length} archivos, ${(result.total / 1024).toFixed(1)} KB (tope ${Math.round(BUDGET / 1024)} KB).`,
);
