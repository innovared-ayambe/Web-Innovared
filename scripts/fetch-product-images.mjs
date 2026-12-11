import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalogPath = path.join(root, 'src', 'data', 'catalogSourceEntries.ts');
const imageDirectory = path.join(root, 'public', 'images', 'catalog');
const apiUrl = 'https://commons.wikimedia.org/w/api.php';
const productDelayMinimum = 1500;
const productDelayMaximum = 3000;
const checkpointSize = 15;
const maxImageBytes = 15 * 1024 * 1024;
const excludedTerms = /\b(logo|banner|watermark|wordmark|icon|flag)\b/i;
const reusableLicense = /\b(CC0|public domain)\b/i;
let lastRequestCompletedAt = 0;

function getArgument(name) {
  const prefix = `${name}=`;
  const argument = process.argv.find((value) => value.startsWith(prefix));
  if (argument) return argument.slice(prefix.length).trim();

  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1]?.trim() ?? '' : '';
}

const limitArgument = getArgument('--limit');
const limit = limitArgument ? Number(limitArgument) : Infinity;
const queryFilter = getArgument('--query');
const resetMatch = getArgument('--reset-match');

if (process.argv.some((argument) => argument === '--limit' || argument.startsWith('--limit=')) &&
  (!Number.isInteger(limit) || limit < 1)) {
  throw new Error('El parámetro --limit debe ser un entero positivo.');
}
if (process.argv.some((argument) => argument === '--query' || argument.startsWith('--query=')) && !queryFilter) {
  throw new Error('El parámetro --query requiere un texto para filtrar los productos.');
}
if (process.argv.some((argument) => argument === '--reset-match' || argument.startsWith('--reset-match=')) && !resetMatch) {
  throw new Error('El parámetro --reset-match requiere una palabra para filtrar los productos.');
}

let sharp = null;
try {
  const sharpModule = await import('sharp');
  sharp = sharpModule.default;
} catch (error) {
  if (!['ERR_MODULE_NOT_FOUND', 'ERR_DLOPEN_FAILED'].includes(error?.code)) {
    throw error;
  }
  console.warn('sharp no está disponible; solo se guardarán miniaturas JPEG como .jpg.');
}

const source = await readFile(catalogPath, 'utf8');
const lines = source.split(/\r?\n/);
const products = [];

for (let index = 0; index < lines.length; index += 1) {
  const match = lines[index].match(/^(\s*)(\{.*\})(,?)\s*$/);
  if (!match) continue;

  let entry;
  try {
    entry = JSON.parse(match[2]);
  } catch {
    continue;
  }

  if (typeof entry.id !== 'string' || typeof entry.name !== 'string') continue;
  products.push({ entry, index, match });
}

function normalizeSearchText(value) {
  return value
    .replace(/\bW\s*\/\s*D\b/gi, 'Western Digital')
    .replace(/\bT\s*\/\s*C\b/gi, 'Tipo C')
    .replace(/\b24\s*\/\s*7\b/gi, ' ')
    .replace(/\b\d+(?:[.,]\d+)?\s*["“”]/g, ' ')
    .replace(/[+/]/g, ' ')
    .replace(/[^\p{L}\p{N}.-]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchesFilter(entry, filter) {
  if (!filter) return true;
  const normalizedFilter = normalizeSearchText(filter).toLocaleLowerCase();
  const normalizedProduct = normalizeSearchText(`${entry.name} ${entry.model ?? ''} ${entry.id}`).toLocaleLowerCase();
  return normalizedProduct.includes(normalizedFilter);
}

const hasProductFilter = Boolean(queryFilter || resetMatch);
const pendingProducts = products
  .filter(({ entry }) =>
    hasProductFilter
      ? matchesFilter(entry, queryFilter) && matchesFilter(entry, resetMatch)
      : entry.image == null,
  )
  .sort((left, right) => Number(right.entry.model !== null) - Number(left.entry.model !== null))
  .slice(0, limit);

if (pendingProducts.length === 0) {
  console.log('No hay productos que coincidan con los filtros pendientes.');
  process.exit(0);
}

await mkdir(imageDirectory, { recursive: true });

function sleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function fetchWithDelay(url, options) {
  if (lastRequestCompletedAt > 0) {
    const delay =
      productDelayMinimum +
      Math.floor(Math.random() * (productDelayMaximum - productDelayMinimum + 1));
    await sleep(Math.max(0, lastRequestCompletedAt + delay - Date.now()));
  }

  try {
    return await fetch(url, options);
  } finally {
    lastRequestCompletedAt = Date.now();
  }
}

function hasReusableLicense(metadata) {
  const license = metadata?.LicenseShortName?.value ?? '';
  return reusableLicense.test(license);
}

function candidateIsProductPhoto(imageInfo, title) {
  const width = imageInfo.width ?? 0;
  const height = imageInfo.height ?? 0;
  const ratio = width / height;
  const metadata = imageInfo.extmetadata ?? {};
  const description = metadata.ImageDescription?.value ?? '';
  const mime = imageInfo.mime ?? '';

  return (
    mime.startsWith('image/') &&
    !mime.includes('svg') &&
    !excludedTerms.test(`${title} ${description}`) &&
    hasReusableLicense(metadata) &&
    width >= 160 &&
    height >= 120 &&
    ratio >= 0.4 &&
    ratio <= 2
  );
}

async function resizeProductImage(imageBuffer) {
  const image = sharp(imageBuffer, { failOn: 'error' });
  try {
    return await image
      .clone()
      .rotate()
      .trim({ threshold: 15 })
      .resize({ width: 600, height: 600, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
  } catch (error) {
    console.warn(`No se pudo recortar la imagen; se usará la original: ${error.message}`);
    return await image
      .rotate()
      .resize({ width: 600, height: 600, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
  }
}

async function findReusableCommonsImage(searchTerm, relevantTerms = /\b(hard disk|hard drive|disk drive|hdd)\b/i) {
  const searchUrl = new URL(apiUrl);
  searchUrl.searchParams.set('action', 'query');
  if (searchTerm.startsWith('File:')) {
    searchUrl.searchParams.set('titles', searchTerm);
  } else {
    searchUrl.searchParams.set('generator', 'search');
    searchUrl.searchParams.set('gsrsearch', searchTerm);
    searchUrl.searchParams.set('gsrnamespace', '6');
    searchUrl.searchParams.set('gsrlimit', '20');
  }
  searchUrl.searchParams.set('prop', 'imageinfo');
  searchUrl.searchParams.set('iiprop', 'url|size|mime|extmetadata');
  searchUrl.searchParams.set('iiurlwidth', '800');
  searchUrl.searchParams.set('format', 'json');

  const response = await fetchWithDelay(searchUrl, {
    headers: { 'User-Agent': 'InnovaredCatalogImageBot/1.0' },
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) {
    throw new Error(`Wikimedia Commons respondió HTTP ${response.status}.`);
  }

  const data = await response.json();
  const pages = Object.values(data.query?.pages ?? {});
  for (const page of pages) {
    const imageInfo = page.imageinfo?.[0];
    const description = imageInfo?.extmetadata?.ImageDescription?.value ?? '';
    if (
      !imageInfo ||
      !candidateIsProductPhoto(imageInfo, page.title) ||
      !relevantTerms.test(`${page.title} ${description}`)
    ) {
      continue;
    }

    const imageResponse = await fetchWithDelay(imageInfo.thumburl ?? imageInfo.url, {
      headers: { 'User-Agent': 'InnovaredCatalogImageBot/1.0' },
      signal: AbortSignal.timeout(20000),
    });
    if (!imageResponse.ok) continue;

    const imageBuffer = Buffer.from(await imageResponse.arrayBuffer());
    if (imageBuffer.length === 0 || imageBuffer.length > maxImageBytes) continue;

    try {
      const metadata = await sharp(imageBuffer, { failOn: 'error' }).metadata();
      if ((metadata.width ?? 0) < 250 || (metadata.height ?? 0) < 250) continue;
      return { buffer: await resizeProductImage(imageBuffer), extension: '.webp' };
    } catch {
      continue;
    }
  }

  return null;
}

async function findImage(product) {
  const normalizedName = normalizeSearchText(`${product.name} ${product.model ?? ''}`);
  const words = normalizedName.match(/[\p{L}\p{N}.-]+/gu) ?? [];
  const lowerWords = words.map((word) => word.toLocaleLowerCase());
  const isHardDrive = lowerWords.includes('hdd');
  const isMemoryCard = /\b(micro\s*sd|microsd|sdxc)\b/i.test(normalizedName);
  const brand = lowerWords.includes('western') && lowerWords.includes('digital')
    ? 'Western Digital'
    : '';
  const capacityIndex = words.findIndex((word) => /^\d+(?:\.\d+)?(?:tb|gb)$/i.test(word));
  const capacity = capacityIndex >= 0 ? words[capacityIndex] : '';
  const excludedWords = new Set([
    'hdd', 'hard', 'drive', 'western', 'digital', 'intel', 'amd', 'lga', 'compatible',
    'pulgadas', 'pulgada',
  ]);
  const descriptors = words.filter((word, index) =>
    !excludedWords.has(lowerWords[index]) &&
    !/^\d+(?:\.\d+)?(?:tb|gb)$/i.test(word) &&
    !/^\d+(?:\.\d+)?$/.test(word),
  );
  const technicalContext = isHardDrive ? 'HDD' : '';
  const queryWords = [...new Set([brand, ...descriptors, capacity, technicalContext].filter(Boolean))];
  const query = queryWords.join(' ').trim() || normalizedName;
  if (isHardDrive) {
    console.log(`  Consulta de HDD con licencia reutilizable: ${query}`);
    return (
      (await findReusableCommonsImage('File:HDD Internal.jpg')) ??
      (await findReusableCommonsImage(`${query} hard disk drive`)) ??
      (await findReusableCommonsImage('hard disk drive'))
    );
  }
  if (isMemoryCard) {
    console.log(`  Consulta de microSD con licencia reutilizable: ${query}`);
    return findReusableCommonsImage(
      'File:SanDisk Ultra 32GB MicroSD card with Adapter - 2015.jpg',
      /\b(microsd|micro\s*sd|memory card)\b/i,
    );
  }

  console.log(`  Consulta Bing: ${query}`);
  const searchUrl = new URL('https://www.bing.com/images/search');
  searchUrl.searchParams.set('q', query);
  const browserUserAgent =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
  const response = await fetchWithDelay(searchUrl, {
    headers: { 'User-Agent': browserUserAgent },
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) {
    throw new Error(`Bing Images respondió HTTP ${response.status}.`);
  }

  const html = (await response.text())
    .replace(/&quot;|&#34;|&#x22;/gi, '"')
    .replace(/&amp;/gi, '&');
  const imageUrls = new Set();
  const imageUrlPattern = /"murl"\s*:\s*"((?:\\.|[^"\\])*)"/g;
  for (const match of html.matchAll(imageUrlPattern)) {
    try {
      const imageUrl = JSON.parse(`"${match[1]}"`);
      if (/^https?:\/\//i.test(imageUrl)) imageUrls.add(imageUrl);
    } catch {
      continue;
    }
  }

  for (const imageUrl of imageUrls) {
    const imageResponse = await fetchWithDelay(imageUrl, {
      headers: { 'User-Agent': browserUserAgent },
      signal: AbortSignal.timeout(20000),
    });
    if (!imageResponse.ok) continue;

    const imageBuffer = Buffer.from(await imageResponse.arrayBuffer());
    if (imageBuffer.length === 0 || imageBuffer.length > maxImageBytes) continue;

    try {
      const image = sharp(imageBuffer, { failOn: 'error' });
      const metadata = await image.metadata();
      if ((metadata.width ?? 0) < 250 || (metadata.height ?? 0) < 250) continue;

      const output = await resizeProductImage(imageBuffer);
      return { buffer: output, extension: '.webp' };
    } catch {
      continue;
    }
  }

  return null;
}

async function saveProgress() {
  const updatedLines = [...lines];
  for (const { entry, index, match } of products) {
    if (!entry.image) continue;
    updatedLines[index] = `${match[1]}${JSON.stringify(entry)}${match[3]}`;
  }
  const temporaryPath = `${catalogPath}.tmp`;
  await writeFile(temporaryPath, updatedLines.join('\n'), 'utf8');
  await rename(temporaryPath, catalogPath);
}

let processed = 0;
let assigned = 0;
for (const product of pendingProducts) {
  processed += 1;
  const { entry } = product;
  try {
    const image = await findImage(entry);
    if (!image) {
      console.log(`[${processed}/${pendingProducts.length}] Sin imagen reutilizable: ${entry.name}`);
    } else {
      const fileName = `${entry.id}${image.extension}`;
      await writeFile(path.join(imageDirectory, fileName), image.buffer);
      entry.image = `/images/catalog/${fileName}`;
      assigned += 1;
      console.log(`[${processed}/${pendingProducts.length}] Imagen asignada: ${entry.name}`);
    }
  } catch (error) {
    console.error(`[${processed}/${pendingProducts.length}] Error con "${entry.name}": ${error.message}`);
  }

  if (processed % checkpointSize === 0) {
    await saveProgress();
    console.log(`Progreso guardado (${assigned} imágenes asignadas).`);
  }
}

await saveProgress();
console.log(`Terminado: ${assigned} de ${processed} productos recibieron imagen.`);
