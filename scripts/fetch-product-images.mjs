// node scripts/fetch-product-images.mjs [--limit=N] [--query="texto"] [--reset-match="texto"] [--dry-run] [--set=ID=URL]
import fs from 'node:fs/promises';
import sharp from 'sharp';
import * as lib from './lib/catalog.mjs';

const flag = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const DRY = process.argv.includes('--dry-run');

const BRANDS = ['western digital', 'seagate', 'toshiba', 'kingston', 'adata', 'crucial', 'sandisk', 'samsung', 'genius', 'logitech', 'tp-link', 'd-link', 'mikrotik', 'ubiquiti', 'tenda', 'mercusys', 'hikvision', 'dahua', 'epson', 'canon', 'brother', 'hp', 'dell', 'lenovo', 'asus', 'acer', 'msi', 'gigabyte', 'intel', 'amd', 'xtech', 'klipxtreme', 'forza', 'nexxt', 'apc', 'cdp', 'redragon', 'corsair', 'cooler master', 'thermaltake'];
const BLOCKED = /anime|manga|wallpaper|fan-?art|cosplay|pinterest|deviantart|wikimedia|wikipedia|fandom|youtube|tiktok|facebook|instagram|clip-?art|shutterstock|freepik|vecteezy|zerochan/;
const ACCESSORIES = ['cable', 'funda', 'estuche', 'case', 'cover', 'repuesto', 'adaptador', 'soporte', 'manual'];
const SERIES = ['purple', 'red', 'blue', 'black', 'gold', 'skyhawk', 'barracuda', 'ironwolf'];
const STOP = new Set(['para', 'con', 'de', 'del', 'el', 'la', 'y', 'negro', 'blanco', 'color', 'the', 'for']);

const norm = (s = '') => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/\bw\/d\b|\bwd\b/g, 'western digital').replace(/\s+/g, ' ').trim();
const compact = (s) => norm(s).replace(/[^a-z0-9]/g, '');
const words = (s) => norm(s).split(/[^a-z0-9.]+/).filter((w) => w.length > 1 && !STOP.has(w));
const hasWord = (text, w) => new RegExp(`(?<![a-z0-9])${w}(?![a-z0-9])`).test(text);

function profile(p) {
  const name = norm(p.name);
  const model = compact(p.model);
  return {
    name,
    brand: BRANDS.find((b) => hasWord(name, b)),
    // Un modelo sirve como prueba solo si parece un código (letras y números, o 5+ caracteres).
    code: model.length >= 4 && ((/\d/.test(model) && /[a-z]/.test(model)) || model.length >= 5) && !/^\d+(tb|gb|cm|mm|w|va)$/.test(model) ? model : null,
    specs: [...name.matchAll(/(?<![\d.])(\d+(?:\.\d+)?)\s?(tb|gb|va|cm)(?![a-z])/g)].map((m) => [m[1], m[2]]),
    series: SERIES.filter((s) => hasWord(name, s) && /hdd|disco|western|seagate/.test(name)),
    tokens: words(p.name),
  };
}

function score(info, c) {
  const title = norm(c.title);
  const all = norm(`${c.title} ${decodeURIComponent(c.page.replace(/%(?![0-9a-f]{2})/gi, '%25'))} ${c.url}`);
  if (BLOCKED.test(all)) return null;
  if (ACCESSORIES.some((a) => hasWord(title, a) && !hasWord(info.name, a))) return null;
  if (info.series.some((s) => !hasWord(all, s))) return null;
  if (info.specs.some(([n, u]) => !new RegExp(`(?<![\\d.])${n.replace('.', '\\.')}[\\s_-]?${u}(?![a-z])`).test(all))) return null;
  const overlap = info.tokens.filter((t) => all.includes(t)).length / (info.tokens.length || 1);
  const hasCode = info.code && compact(all).includes(info.code);
  const hasBrand = info.brand && all.includes(info.brand);
  // Con código de modelo se exige el código; sin él, marca (si se conoce) y alta coincidencia.
  if (info.code ? !hasCode : (info.brand && !hasBrand) || overlap < 0.6) return null;
  const store = /amazon|mercadolibre|mlstatic|newegg|bhphotovideo|tienda|store|shop/.test(all);
  return overlap * 5 + (hasCode ? 5 : 0) + (hasBrand ? 2 : 0) + (store ? 1 : 0);
}

const HEADERS = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130 Safari/537.36', 'accept-language': 'es-EC,es;q=0.9,en;q=0.8' };
const get = (url) => fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(12000) });
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

let emptyPages = 0;
async function search(query) {
  const res = await get(`https://www.bing.com/images/search?q=${encodeURIComponent(query)}&adlt=strict&form=HDRSC2`);
  if (!res.ok) throw new Error('Bing respondió ' + res.status);
  const found = [];
  for (const [, raw] of (await res.text()).matchAll(/\sm="(\{&quot;[^"]*)"/g)) {
    try {
      const m = JSON.parse(decode(raw));
      if (m.murl) found.push({ url: m.murl, page: m.purl ?? '', title: m.t ?? '' });
    } catch {}
  }
  emptyPages = found.length ? 0 : emptyPages + 1;
  if (emptyPages >= 8) throw new Error('STOP: 8 búsquedas sin resultados. Bing te bloqueó o cambió su HTML.');
  return found;
}

async function download(url, seen) {
  const res = await get(url);
  if (!res.ok || !res.headers.get('content-type')?.startsWith('image/')) return null;
  const input = Buffer.from(await res.arrayBuffer());
  if (input.length > 10e6) return null;
  const trimmed = await sharp(input).rotate().flatten({ background: '#fff' }).trim({ threshold: 15 }).toBuffer();
  const { width, height } = await sharp(trimmed).metadata();
  if (Math.max(width, height) < 300 || width / height > 2.5 || width / height < 0.4) return null;
  const webp = await sharp(trimmed).resize(600, 600, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
  const print = await lib.fingerprint(webp);
  return seen.some((s) => lib.similar(s, print)) ? null : { webp, print };
}

async function findImage(p, seen, rejectedUrls) {
  const info = profile(p);
  const base = [info.brand, p.model].filter(Boolean).join(' ');
  const queries = [...new Set([
    info.code && `"${p.model}" ${info.brand ?? ''} ${info.series.join(' ')} ${info.specs.map((s) => s.join('')).join(' ')}`,
    `${norm(p.name)} ${info.code ? p.model : ''} producto`,
    `${base} ${norm(p.category)} tienda`,
  ].filter(Boolean))];
  for (const q of queries) {
    const ranked = (await search(q))
      .filter((c) => !rejectedUrls.has(c.url))
      .map((c) => ({ ...c, score: score(info, c) }))
      .filter((c) => c.score !== null)
      .sort((a, b) => b.score - a.score);
    for (const c of ranked.slice(0, 6)) {
      try {
        const img = await download(c.url, seen);
        if (img) return { ...c, ...img };
      } catch {}
    }
  }
  return null;
}

async function main() {
  await fs.mkdir(lib.IMG_DIR, { recursive: true });
  let { entries } = await lib.loadCatalog();
  const manifest = await lib.loadManifest();
  const rejected = await lib.loadRejected();
  const matches = (p, text) => norm(`${p.id} ${p.name} ${p.model}`).includes(norm(text));

  const reset = flag('reset-match');
  if (reset) {
    const changes = new Map();
    for (const p of entries.filter((p) => p.image && matches(p, reset))) {
      changes.set(p.id, null);
      try { rejected.hashes.push(await lib.fingerprint(await fs.readFile(lib.imageFile(p.image)))); } catch {}
    }
    console.log(`Reset: ${changes.size} productos`);
    if (!DRY) { await lib.saveImages(changes); await lib.saveRejected(rejected); }
    for (const p of entries) if (changes.has(p.id)) p.image = null;
  }

  const seen = [...rejected.hashes];
  for (const p of entries.filter((p) => p.image)) {
    try { seen.push(await lib.fingerprint(await fs.readFile(lib.imageFile(p.image)))); } catch {}
  }

  const changes = new Map();
  const store = async (p, hit) => {
    const image = `/images/catalog/${p.id}.webp`;
    seen.push(hit.print);
    changes.set(p.id, image);
    if (DRY) return;
    await fs.writeFile(lib.imageFile(image), hit.webp);
    manifest[p.id] = { url: hit.url, page: hit.page, title: hit.title };
  };
  const flush = async () => {
    if (!DRY) { await lib.saveImages(changes); await lib.saveManifest(manifest); }
    changes.clear();
  };

  const manual = flag('set'); // asignación a mano: --set=ID=URL
  if (manual) {
    const at = manual.indexOf('=');
    const p = entries.find((e) => e.id === manual.slice(0, at));
    const url = manual.slice(at + 1);
    const hit = p && (await download(url, [])); // manual: se permite repetir
    if (!hit) throw new Error('ID inexistente o imagen no válida');
    await store(p, { ...hit, url, page: '', title: 'manual' });
    return flush();
  }

  const query = flag('query');
  const targets = entries.filter((p) => !p.image && (!query || matches(p, query)))
    .slice(0, Number(flag('limit') ?? Infinity));
  let ok = 0;
  try {
    for (const [i, p] of targets.entries()) {
      try {
        const hit = await findImage(p, seen, new Set(rejected.urls));
        if (hit) { await store(p, hit); ok++; }
        console.log(`[${i + 1}/${targets.length}] ${hit ? 'OK ' : '-- '}${p.name}${hit ? ' <- ' + hit.title : ''}`);
      } catch (err) {
        if (err.message.startsWith('STOP')) throw err;
        console.log(`[${i + 1}/${targets.length}] ERROR ${p.name}: ${err.message}`);
      }
      if ((i + 1) % 15 === 0) await flush();
      await new Promise((r) => setTimeout(r, 1200));
    }
  } finally { await flush(); }
  console.log(`Encontradas ${ok} de ${targets.length}`);
}

main().catch((err) => { console.error(err.message); process.exitCode = 1; });
