#!/usr/bin/env node
// How much each product photo is enlarged in its frame (2026-12-14, owner: the pictures „a little bit longer also
// zoomed, don't over do it, check who need that“). Measures how much of the square photo the piece fills and writes the
// product metafield custom.photo_zoom = {"d": first photo's zoom, "m": {"<media id>": zoom, where it differs}}.
// Read by snippets/card-product.liquid and snippets/product-thumbnail.liquid (CSS property „scale“, crown.css
// „Taller photo frames“). Run it again after uploading new photos.
//   NODE_PATH=<node_modules with sharp> node tools/photo-zoom.mjs [--apply]
// Way back: delete the metafield (the photo then just fills the frame, zoom 1.1).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdtempSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('sharp');
const HERE = dirname(fileURLToPath(import.meta.url)), APPLY = process.argv.includes('--apply');
const TMP = mkdtempSync(join(tmpdir(), 'cj-zoom-')), OUT = join(HERE, 'out', 'zoom'); mkdirSync(OUT, { recursive: true });
const CACHE = join(OUT, 'boxes-2.json'), cache = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, 'utf8')) : {};
// The frame is 10 wide, 11 tall. The piece may take 80% of the width and 80% of the height; never over 1.28.
const WIDTH = 0.8, HEIGHT = 0.88, MAX = 1.28;
function gql(query, variables = {}) {
  const q = join(TMP, 'q.graphql'), v = join(TMP, 'v.json');
  writeFileSync(q, query); writeFileSync(v, JSON.stringify(variables));
  const args = ['store', 'execute', '--store', '2fp38p-az.myshopify.com', '--query-file', q, '--variable-file', v, '--json', '--no-input'];
  if (/^\s*mutation/.test(query)) args.push('--allow-mutations');
  const out = execFileSync('shopify', args.map((a) => (/\s/.test(a) ? `"${a}"` : a)), { encoding: 'utf8', shell: true, maxBuffer: 256 << 20, stdio: ['ignore', 'pipe', 'pipe'] });
  const j = JSON.parse(out.slice(out.indexOf('{'))), d = j.data ?? j;
  for (const r of Object.values(d)) if (r?.userErrors?.length) throw new Error(JSON.stringify(r.userErrors));
  return d;
}
async function box(url) {
  const buf = Buffer.from(await (await fetch(url + (url.includes('?') ? '&' : '?') + 'width=400')).arrayBuffer());
  const { data: d, info: i } = await sharp(buf).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = i.width, H = i.height, cx = new Int32Array(W), cy = new Int32Array(H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const k = (y * W + x) * 3, mx = Math.max(d[k], d[k + 1], d[k + 2]), mn = Math.min(d[k], d[k + 1], d[k + 2]);
    // Coloured or dark, or a sharp edge (white metal on white); a soft shadow is none of these.
    const g = d[k + 1], gx = x ? Math.abs(g - d[k - 2]) : 0, gy = y ? Math.abs(g - d[k + 1 - W * 3]) : 0;
    if (mx - mn > 28 || mx < 165 || Math.max(gx, gy) > 16) { cx[x]++; cy[y]++; }
  }
  const span = (a, n) => { const lo = a.findIndex((v) => v >= 2); let hi = n - 1; while (hi > 0 && a[hi] < 2) hi--; return lo < 0 ? 0 : (hi + 1 - lo) / n; };
  let top = 255, bottom = 255;
  for (let x = 0; x < W; x++) { top = Math.min(top, d[x * 3 + 1]); bottom = Math.min(bottom, d[((H - 1) * W + x) * 3 + 1]); }
  return { r: +(W / H).toFixed(3), w: +span(cx, W).toFixed(3), h: +span(cy, H).toFixed(3), top, bottom };
}
const products = []; let after = null;
do {
  const p = gql(`query($a:String){products(first:40,after:$a,query:"status:active"){pageInfo{hasNextPage endCursor} nodes{id title media(first:120){nodes{id ... on MediaImage{image{url}}}} metafield(namespace:"custom",key:"photo_zoom"){value}}}}`, { a: after }).products;
  products.push(...p.nodes); after = p.pageInfo.hasNextPage ? p.pageInfo.endCursor : null;
} while (after);
const todo = products.flatMap((p) => p.media.nodes.filter((m) => m.image && !cache[m.id]));
console.log(products.length, 'products,', todo.length, 'photos to measure');
for (let i = 0; i < todo.length; i += 12) await Promise.all(todo.slice(i, i + 12).map(async (m) => { cache[m.id] = await box(m.image.url); }));
writeFileSync(CACHE, JSON.stringify(cache));
// A worn photo fills the whole square, and a shadow may run off the edge: then the photo fills the frame (1.1), no band.
const zoom = (b) => {
  if (b.h > 0.93) return 1.1;
  const z = Math.max(1, Math.min(WIDTH / b.w, HEIGHT / b.h, MAX));
  return +(Math.min(b.top, b.bottom) < 247 ? Math.max(z, 1.1) : z).toFixed(2);
};
const sets = [];
for (const p of products) {
  const sq = p.media.nodes.filter((m) => cache[m.id] && cache[m.id].r > 0.95 && cache[m.id].w > 0.05);
  if (!sq.length) { console.log('no square photo:', p.title); continue; }
  // The same view in another metal or stone (the number in the file name) gets one zoom, the smallest, so the photo does
  // not jump when the shopper changes the colour.
  const view = (x) => (x.image.url.split('/').pop().match(/-(0\d)(?=[-_.])/) || [, '01'])[1], least = {};
  for (const x of sq) least[view(x)] = Math.min(least[view(x)] ?? 9, zoom(cache[x.id]));
  const d = least[view(sq[0])], m = {};
  for (const x of sq) { const z = least[view(x)]; if (Math.abs(z - d) > 0.02) m[x.id.split('/').pop()] = z; }
  const value = JSON.stringify({ d, m });
  console.log(String(d).padEnd(5), p.title, Object.keys(m).length ? `(${Object.keys(m).length} of ${sq.length} differ: ${[...new Set(Object.values(m))].join(' ')})` : '', cache[sq[0].id].top < 247 || cache[sq[0].id].bottom < 247 ? `edge ${cache[sq[0].id].top}/${cache[sq[0].id].bottom}` : '');
  if (p.metafield?.value !== value) sets.push({ ownerId: p.id, namespace: 'custom', key: 'photo_zoom', type: 'json', value });
}
console.log(sets.length, 'to write');
if (APPLY) for (let i = 0; i < sets.length; i += 25) gql('mutation($m:[MetafieldsSetInput!]!){metafieldsSet(metafields:$m){userErrors{field message}}}', { m: sets.slice(i, i + 25) });
console.log(APPLY ? 'done' : 'plan only');
