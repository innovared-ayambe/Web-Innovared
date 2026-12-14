// Uso (desde la raíz del proyecto): node scripts/review-images.mjs
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import * as lib from './lib/catalog.mjs';

const PORT = 4545;

async function listItems() {
  const { entries } = await lib.loadCatalog();
  const items = [];
  for (const { id, name, model, category, image } of entries) {
    if (!image) continue;
    let print = null;
    try { print = await lib.fingerprint(await fs.readFile(lib.imageFile(image))); } catch {}
    items.push({ id, name, model, category, image, print, group: null });
  }
  let g = 0;
  items.forEach((a, i) => {
    if (a.group !== null || !a.print) return;
    const same = items.slice(i + 1).filter((b) => b.group === null && b.print && lib.similar(a.print, b.print));
    if (same.length) { g++; [a, ...same].forEach((x) => (x.group = g)); }
  });
  return items.map(({ print, ...x }) => ({ ...x, broken: !print }));
}

async function remove(ids) {
  const wanted = new Set(ids);
  const { entries } = await lib.loadCatalog();
  const manifest = await lib.loadManifest();
  const rejected = await lib.loadRejected();
  const trash = path.resolve('.image-trash', String(Date.now()));
  await fs.mkdir(trash, { recursive: true });
  const changes = new Map();
  const files = new Set();
  for (const e of entries) {
    if (!wanted.has(e.id) || !e.image) continue;
    changes.set(e.id, null);
    files.add(lib.imageFile(e.image));
    if (manifest[e.id]) { rejected.urls.push(manifest[e.id].url); delete manifest[e.id]; }
  }
  const stillUsed = new Set(entries.filter((e) => e.image && !changes.has(e.id)).map((e) => lib.imageFile(e.image)));
  await lib.saveImages(changes);
  for (const file of files) {
    try {
      const print = await lib.fingerprint(await fs.readFile(file));
      rejected.hashes.push(print); // el descargador no volverá a aceptar esta foto
      if (!stillUsed.has(file)) await fs.rename(file, path.join(trash, path.basename(file)));
    } catch (err) { if (err.code !== 'ENOENT') console.warn(file, err.message); }
  }
  await lib.saveRejected(rejected);
  await lib.saveManifest(manifest);
  return changes.size;
}

const PAGE = `<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Revisar imágenes</title>
<style>
:root{color-scheme:light dark;--bg:#e9edf0;--card:#fff;--ink:#16252e;--bad:#c62f3b}
@media(prefers-color-scheme:dark){:root{--bg:#121a20;--card:#1d2931;--ink:#e6eef2;--bad:#ff6b73}}
body{margin:0;background:var(--bg);color:var(--ink);font:13px/1.35 system-ui}
header{position:sticky;top:0;background:var(--card);padding:10px 16px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;z-index:1}
input,select,button{font:inherit;padding:6px 10px}
#del{background:var(--bad);color:#fff;border:0;margin-left:auto}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px;padding:12px}
figure{margin:0;background:var(--card);border:3px solid transparent;padding:6px;cursor:pointer}
figure.on{border-color:var(--bad);background:color-mix(in srgb,var(--bad) 18%,var(--card))}
figure:focus-visible{outline:3px solid var(--ink)}
img{width:100%;height:150px;object-fit:contain;background:#fff}
b{color:var(--bad)}
</style>
<header>
<input id="q" type="search" placeholder="Buscar nombre, modelo o ID" size="28">
<select id="cat"><option value="">Todas las categorías</option></select>
<label><input id="dup" type="checkbox"> Solo repetidas o rotas</label>
<button id="all">Marcar visibles</button><button id="none">Desmarcar todo</button>
<span id="info"></span><button id="del">Eliminar marcadas</button>
</header><main></main>
<script>
const $=s=>document.querySelector(s), marked=new Set(); let items=[], shown=[], last=null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function paint(){
  document.querySelectorAll('figure').forEach(f=>f.classList.toggle('on',marked.has(f.dataset.id)));
  $('#info').textContent=shown.length+' visibles, '+marked.size+' marcadas';
}
function render(){
  const q=$('#q').value.toLowerCase(), c=$('#cat').value, d=$('#dup').checked;
  shown=items.filter(x=>(!c||x.category===c)&&(!d||x.group||x.broken)&&(x.id+' '+x.name+' '+x.model).toLowerCase().includes(q));
  if(d) shown.sort((a,b)=>a.group-b.group);
  $('main').innerHTML=shown.map(x=>'<figure tabindex="0" data-id="'+esc(x.id)+'"><img loading="lazy" alt="" src="'+esc(x.image)+'"><figcaption>'+esc(x.name)+'<br><small>'+esc(x.id)+'</small>'+(x.group?' <b>grupo '+x.group+'</b>':'')+(x.broken?' <b>archivo roto</b>':'')+'</figcaption></figure>').join('');
  last=null; paint();
}
function toggle(f,shift){
  const i=shown.findIndex(x=>x.id===f.dataset.id), on=!marked.has(shown[i].id);
  const [a,b]=shift&&last!==null?[Math.min(i,last),Math.max(i,last)]:[i,i];
  shown.slice(a,b+1).forEach(x=>on?marked.add(x.id):marked.delete(x.id));
  last=i; paint();
}
$('main').onclick=e=>{const f=e.target.closest('figure'); if(f) toggle(f,e.shiftKey)};
$('main').onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();toggle(e.target,e.shiftKey)}};
$('#q').oninput=$('#cat').onchange=$('#dup').onchange=render;
$('#all').onclick=()=>{shown.forEach(x=>marked.add(x.id));paint()};
$('#none').onclick=()=>{marked.clear();paint()};
let armed=false;
$('#del').onclick=async()=>{
  const btn=$('#del'); if(!marked.size) return;
  if(!armed){armed=true;btn.textContent='Confirmar: eliminar '+marked.size;setTimeout(()=>{armed=false;btn.textContent='Eliminar marcadas'},3000);return}
  btn.disabled=true;
  const r=await fetch('/api/delete',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify([...marked])});
  if(!r.ok){alert(await r.text());btn.disabled=false;return}
  location.reload();
};
fetch('/api/items').then(r=>r.json()).then(data=>{items=data;
  [...new Set(items.map(x=>x.category))].sort().forEach(c=>$('#cat').add(new Option(c,c)));render()});
</script></html>`;

http.createServer(async (req, res) => {
  const send = (code, type, body) => { res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store' }); res.end(body); };
  try {
    // Solo peticiones locales (evita que otra web abierta llame a la API).
    if (req.headers.host !== `localhost:${PORT}`) return send(403, 'text/plain', `Abre http://localhost:${PORT}`);
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/') return send(200, 'text/html; charset=utf-8', PAGE);
    if (url.pathname === '/api/items') return send(200, 'application/json', JSON.stringify(await listItems()));
    if (url.pathname === '/api/delete' && req.method === 'POST' && req.headers['content-type'] === 'application/json') {
      let body = '';
      for await (const chunk of req) body += chunk;
      return send(200, 'application/json', JSON.stringify({ removed: await remove(JSON.parse(body)) }));
    }
    if (url.pathname.startsWith('/images/catalog/'))
      return send(200, 'image/webp', await fs.readFile(lib.imageFile(decodeURIComponent(url.pathname))));
    send(404, 'text/plain', 'No encontrado');
  } catch (err) { send(500, 'text/plain', err.message); }
}).listen(PORT, '127.0.0.1', () => console.log(`Revisión en http://localhost:${PORT}`));
