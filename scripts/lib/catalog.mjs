import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import ts from 'typescript';
import sharp from 'sharp';

export const SOURCE = path.resolve('src/data/catalogSourceEntries.ts');
export const IMG_DIR = path.resolve('public/images/catalog');
const MANIFEST = path.resolve('scripts/image-manifest.json');
const REJECTED = path.resolve('scripts/image-rejected.json');

// Usa el AST de TypeScript: solo se reemplaza el valor de `image`, el resto queda intacto.
export async function loadCatalog() {
  const text = await fs.readFile(SOURCE, 'utf8');
  const sf = ts.createSourceFile(SOURCE, text, ts.ScriptTarget.Latest, true);
  const entries = [];
  const visit = (node) => {
    if (ts.isObjectLiteralExpression(node)) {
      const props = {};
      for (const p of node.properties)
        if (ts.isPropertyAssignment(p)) props[p.name.text] = p.initializer;
      if (props.id && props.image) {
        const str = (k) => props[k]?.text ?? '';
        entries.push({
          id: str('id'), name: str('name'), model: str('model'), category: str('category'),
          image: ts.isStringLiteralLike(props.image) ? props.image.text : null,
          start: props.image.getStart(sf), end: props.image.end,
        });
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  if (!entries.length) throw new Error('No encontré objetos con id e image en ' + SOURCE);
  return { text, entries };
}

let backedUp = false;
export async function saveImages(changes) {
  if (!changes.size) return;
  let { text, entries } = await loadCatalog();
  if (!backedUp) { await fs.writeFile(SOURCE + '.bak', text); backedUp = true; }
  for (const e of entries.filter((e) => changes.has(e.id)).sort((a, b) => b.start - a.start)) {
    const value = changes.get(e.id);
    text = text.slice(0, e.start) + (value === null ? 'null' : JSON.stringify(value)) + text.slice(e.end);
  }
  await fs.writeFile(SOURCE + '.tmp', text);
  await fs.rename(SOURCE + '.tmp', SOURCE);
}

const readJson = async (file, fallback) => {
  try { return JSON.parse(await fs.readFile(file, 'utf8')); }
  catch (e) { if (e.code === 'ENOENT') return fallback; throw e; }
};
const writeJson = (file, data) => fs.writeFile(file, JSON.stringify(data, null, 2));
export const loadManifest = () => readJson(MANIFEST, {});
export const saveManifest = (m) => writeJson(MANIFEST, m);
export const loadRejected = () => readJson(REJECTED, { hashes: [], urls: [] });
export const saveRejected = (r) => writeJson(REJECTED, r);

export const imageFile = (image) => path.join(IMG_DIR, path.basename(image));

// sha1 = archivo idéntico; dhash (256 bits) = misma foto recomprimida o reescalada.
export async function fingerprint(buffer) {
  const sha1 = crypto.createHash('sha1').update(buffer).digest('hex');
  const px = await sharp(buffer).flatten({ background: '#fff' }).grayscale()
    .resize(17, 16, { fit: 'fill' }).raw().toBuffer();
  let dhash = '';
  for (let y = 0; y < 16; y++)
    for (let x = 0; x < 16; x++) dhash += px[y * 17 + x] > px[y * 17 + x + 1] ? '1' : '0';
  return { sha1, dhash };
}

export function similar(a, b) {
  if (a.sha1 === b.sha1) return true;
  let diff = 0;
  for (let i = 0; i < a.dhash.length; i++) if (a.dhash[i] !== b.dhash[i] && ++diff > 8) return false;
  return true;
}
