#!/usr/bin/env node
// Creates the Shopify products for pieces 44–48, 51, 52 (2026-12-10, owner: "check and add the ready ones"); a copy of
// tools/new-products-28-33.mjs with these pieces, item numbers as SKU, and the manual collections added by the script.
// 49, 50 (no standing main photo yet) and 53 (no photos yet) come later.
// Same structure as the 87 products of 2026-11-22 (tools/products-csv.py): options „Ring size“ (rings), „Jewelry
// material“, hidden „Color“; photo alt text = the material value (the theme switches photos by it); variants not
// tracked, sold when out of stock; price €0 here, then tools/prices/update-prices.mjs prices them from weights.csv.
// Photos: the upload copies in `_за качване` (tools/upload-copies.cjs), uploaded through staged uploads.
// Products are created ACTIVE but must still be added to the Online Store channel in admin (the CLI login has no
// publications scope).
//
//   node tools/new-products-44-52.mjs            shows what would be made
//   node tools/new-products-44-52.mjs --apply    uploads photos (cached in tools/out/np-uploads-44-52.json) and creates
//                                                the products (an existing handle is skipped)
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const STORE = '2fp38p-az.myshopify.com';
const HERE = dirname(fileURLToPath(import.meta.url));
const APPLY = process.argv.includes('--apply');
const TMP = mkdtempSync(join(tmpdir(), 'cj-np-'));
const UP = 'C:/Users/Nitro V/Pictures/PicturesForWebFaceInstagram/pictures for the website/_за качване';
const CACHE = join(HERE, 'out', 'np-uploads-44-52.json');
const cache = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, 'utf8')) : {};

function gql(query, variables = {}) {
  const q = join(TMP, 'q.graphql'), v = join(TMP, 'v.json');
  writeFileSync(q, query); writeFileSync(v, JSON.stringify(variables));
  const args = ['store', 'execute', '--store', STORE, '--query-file', q, '--variable-file', v, '--json', '--no-input'];
  if (/^\s*mutation/.test(query)) args.push('--allow-mutations');
  const out = execFileSync('shopify', args.map((a) => (/\s/.test(a) ? `"${a}"` : a)), { encoding: 'utf8', shell: true, maxBuffer: 64 << 20 });
  const json = JSON.parse(out.slice(out.indexOf('{')));
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data ?? json;
}

// ---------- materials ----------
const MAT = {
  y: ['14К жълто злато', 'жълто злато', 'zhalto'],
  w: ['14К бяло злато', 'бяло злато', 'byalo'],
  r: ['14К розово злато', 'розово злато', 'rozovo'],
  s: ['925 сребро', 'сребро', 'srebro'],
  sr: ['925 сребро с родий', 'сребро', 'byalo'], // rhodium: the bright white photo, as on every piece
  sp: ['925 сребро с патина', 'сребро', 'srebro-patina'],
};
const GOLD = ['y', 'w', 'r'];
const ALL = ['y', 'w', 'r', 's', 'sr', 'sp'];
const SIZES = ['53', '54', '55', '56', '57', '58', '59', '60'];
const CAT = { Пръстен: 'aa-6-9', Обеци: 'aa-6-6', Висулка: 'aa-6-5', Гривна: 'aa-6-3' };
const BOX = 'Пристига в кутия, с индивидуален сертификат';
const GOLD_LINE = 'Злато 14К (585), с проба';

// dir: folder under _за качване; stem: file-name stem before the metal; n: photo number for the main photo
const HAND_M = 'Изработен на ръка в нашето ателие';
const P = [
  { handle: 'magnoliya-obetsi', title: 'Магнолия', type: 'Обеци', mats: GOLD, sku: '1835',
    dir: '44 Обеци цвете - номер предстои', stem: '44-obetsi-tsvete', tags: ['Английско закопчаване'],
    text: 'Четири извити листа от полирано злато с матова вътрешност и малко цвете в бял родий в средата.',
    details: [GOLD_LINE, 'Закопчаване: английско', 'Изработени на ръка в нашето ателие', BOX], cols: ['Обеци'] },
  { handle: 'eho', title: 'Ехо', type: 'Пръстен', mats: GOLD, sizes: true, sku: '2266',
    dir: '45 Пръстен с кръгове - номер предстои', stem: '45-prasten-s-kragove', tags: ['С камъни', 'Цирконий'], stone: 'Бял цирконий',
    text: 'Три кръга в бял родий с редица бели камъчета, обхванати от полирана златна дъга. Две матови капки се срещат в средата.',
    details: [GOLD_LINE, 'Камъни: бели циркони', HAND_M, BOX],
    cols: ['Цирконий', 'Камъни', 'Пръстени с цирконий', 'Дамски Пръстени'] },
  { handle: 'lavsko-sartse', title: 'Лъвско сърце', type: 'Пръстен', mats: GOLD, sizes: true, sku: '1363',
    dir: '46 Пръстен лъв - номер предстои', stem: '46-prasten-lav', tags: ['С камъни', 'Цирконий', 'Червени камъни'], stone: 'Червен и бял цирконий',
    text: 'Масивна глава на лъв с релефна грива, очи от червени камъни и бял камък в устата.',
    details: [GOLD_LINE, 'Камъни: два червени циркония (очите) и един бял цирконий', 'Мъжки модел', HAND_M, BOX],
    cols: ['Цирконий', 'Камъни', 'Пръстени с цирконий', 'Мъжки пръстени', 'Подаръци за него'] },
  { handle: 'gratsiya', title: 'Грация', type: 'Пръстен', mats: GOLD, sizes: true, sku: '2426',
    dir: '47 Пръстен с овален камък - номер предстои', stem: '47-prasten-s-ovalen-kamak', tags: ['С камъни', 'Цирконий'], stone: 'Бял цирконий',
    text: 'Тънка халка, която се извива в отворена капка, с овален бял камък на зъбчета.',
    details: [GOLD_LINE, 'Камък: овален бял цирконий', HAND_M, BOX],
    cols: ['Цирконий', 'Камъни', 'Пръстени с цирконий', 'Дамски Пръстени'] },
  { handle: 'morska-zvezda', title: 'Морска звезда', type: 'Пръстен', mats: GOLD, sizes: true, sku: '2880',
    dir: '48 Пръстен морска звезда - номер предстои', stem: '48-prasten-morska-zvezda', tags: ['С камъни', 'Цирконий'], stone: 'Бял цирконий',
    text: 'Матова морска звезда с фини златни гранули и бели камъчета, обградена от полирани вълнообразни листа.',
    details: [GOLD_LINE, 'Камъни: бели циркони', HAND_M, BOX],
    cols: ['Цирконий', 'Камъни', 'Пръстени с цирконий', 'Дамски Пръстени'] },
  { handle: 'arabeska', title: 'Арабеска', type: 'Пръстен', mats: GOLD, sizes: true, sku: '2837',
    dir: '51 Пръстен ажурен широк - номер предстои', stem: '51-prasten-azhuren-shirok', tags: ['С камъни', 'Цирконий'], stone: 'Бял цирконий',
    text: 'Широка ажурна халка с извити орнаменти, пресечена от линия бели камъчета в бял родий.',
    details: [GOLD_LINE, 'Камъни: бели циркони', HAND_M, BOX],
    cols: ['Цирконий', 'Камъни', 'Пръстени с цирконий', 'Дамски Пръстени'] },
  { handle: 'graf', title: 'Граф', type: 'Пръстен', mats: GOLD, sizes: true, sku: '2498',
    dir: '52 Мъжки пръстен с квадратен камък - номер предстои', stem: '52-mazhki-prasten-s-kvadraten-kamak', tags: ['С камъни', 'Цирконий'], stone: 'Бял цирконий',
    text: 'Мъжки пръстен с кръгъл бял камък в квадратна рамка и релефни диагонални линии отстрани.',
    details: [GOLD_LINE, 'Камък: бял цирконий', 'Мъжки модел', HAND_M, BOX],
    cols: ['Цирконий', 'Камъни', 'Пръстени с цирконий', 'Мъжки пръстени', 'Подаръци за него'] },
  { handle: 'lotos', title: 'Лотос', type: 'Пръстен', mats: GOLD, sizes: true, sku: '2530',
    dir: '49 Пръстен цвете с два камъка - номер предстои', stem: '49-prasten-tsvete-s-dva-kamaka', tags: ['С камъни', 'Цирконий'], stone: 'Бял цирконий',
    text: 'Цвете от отворени златни листа с два бели камъка в бял родий в средата.',
    details: [GOLD_LINE, 'Камъни: два бели циркония', HAND_M, BOX],
    cols: ['Цирконий', 'Камъни', 'Пръстени с цирконий', 'Дамски Пръстени'] },
  { handle: 'blizost', title: 'Близост', type: 'Пръстен', mats: GOLD, sizes: true, sku: '2791',
    dir: '50 Пръстен две халки - номер предстои', stem: '50-prasten-dve-halki', tags: ['С камъни', 'Цирконий'], stone: 'Бял цирконий',
    text: 'Две тънки халки, които се преплитат: едната гладко полирана, другата в бял родий с редица бели камъчета.',
    details: [GOLD_LINE, 'Камъни: бели циркони', HAND_M, BOX],
    cols: ['Цирконий', 'Камъни', 'Пръстени с цирконий', 'Дамски Пръстени'] },
];

const metalDir = { y: 'жълто злато', w: 'бяло злато', r: 'розово злато', s: 'сребро', sp: 'сребро с патина' };
function photo(p, m, kind = '01') {
  const f = join(UP, p.dir, metalDir[m], `${p.stem}-${MAT[m][2]}-${kind}.jpg`);
  return existsSync(f) ? f : null;
}

function plan(p) {
  const n = p.n || '01';
  const files = []; // {path, alt}
  for (const m of ['y', 'w', 'r', 's', 'sp']) {
    if (!p.mats.includes(m) && !(m === 's' && p.mats.includes('sr'))) continue;
    const f = photo(p, m, n);
    if (f) files.push({ path: f, alt: MAT[m === 's' && !p.mats.includes('s') ? 'sr' : m][0] });
  }
  if (!p.n) for (const m of ['y', 'w', 'r', 's', 'sp']) for (const k of ['03-noseno', '04-noseno']) {
    const f = photo(p, m, k); if (f && p.mats.includes(m)) files.push({ path: f, alt: MAT[m][0] });
  }
  const img = (m) => {
    const order = m === 'sr' ? ['w', 's'] : m === 'sp' ? ['sp', 's', 'w'] : m === 's' ? ['s', 'w'] : [m];
    for (const o of order) { const f = photo(p, o, n) || photo(p, o, '03-noseno'); if (f) return f; }
    throw new Error(`no photo for ${p.title} ${m}`);
  };
  const variants = [];
  for (const size of p.sizes ? SIZES : [null]) for (const m of p.mats) variants.push({ size, m, file: img(m) });
  return { files, variants };
}

async function upload(path) {
  if (cache[path]) return cache[path];
  const name = basename(path);
  const d = gql(`mutation($i:[StagedUploadInput!]!){stagedUploadsCreate(input:$i){stagedTargets{url resourceUrl parameters{name value}} userErrors{message}}}`,
    { i: [{ resource: 'IMAGE', filename: name, mimeType: 'image/jpeg', httpMethod: 'POST' }] });
  const t = d.stagedUploadsCreate.stagedTargets[0];
  const form = new FormData();
  for (const { name: k, value } of t.parameters) form.append(k, value);
  form.append('file', new Blob([readFileSync(path)], { type: 'image/jpeg' }), name);
  const r = await fetch(t.url, { method: 'POST', body: form });
  if (!r.ok) throw new Error(`upload ${name}: ${r.status} ${await r.text()}`);
  cache[path] = t.resourceUrl;
  writeFileSync(CACHE, JSON.stringify(cache, null, 1));
  return t.resourceUrl;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = (p) => `<p>${esc(p.text)}</p>\n<p><strong>Детайли</strong></p>\n<ul>\n${p.details.map((d) => `<li>${esc(d)}</li>`).join('\n')}\n</ul>`;

const COLS = APPLY ? gql(`{collections(first:200){nodes{id title}}}`).collections.nodes : [];
const ONLY = process.argv.slice(2).filter((a) => !a.startsWith("--"));
for (const p of P.filter((x) => !ONLY.length || ONLY.includes(x.handle))) {
  const { files, variants } = plan(p);
  console.log(`${p.title} (${p.handle}): ${files.length} photos, ${variants.length} variants; ${files.map((f) => f.alt + ' ' + basename(f.path)).join(', ')}`);
  if (!APPLY) continue;
  const exists = gql(`query($q:String!){products(first:1,query:$q){nodes{id}}}`, { q: `handle:${p.handle}` }).products.nodes[0];
  if (exists) { console.log('  exists, skipped'); continue; }
  const src = {};
  for (const f of [...files.map((x) => x.path), ...variants.map((v) => v.file)]) src[f] ??= await upload(f);
  const altOf = (path) => files.find((f) => f.path === path)?.alt;
  const opts = [];
  if (p.sizes) opts.push({ name: 'Ring size', values: SIZES.map((name) => ({ name })) });
  opts.push({ name: 'Jewelry material', values: p.mats.map((m) => ({ name: MAT[m][0] })) });
  opts.push({ name: 'Color', values: [...new Set(p.mats.map((m) => MAT[m][1]))].map((name) => ({ name })) });
  const metafields = [
    { namespace: 'custom', key: 'metal', type: 'single_line_text_field', value: p.mats.includes('y') ? 'Злато 14К' : 'Сребро 925' },
    { namespace: 'custom', key: 'proba', type: 'single_line_text_field', value: '585' },
  ];
  if (p.stone) metafields.push({ namespace: 'custom', key: 'stone', type: 'single_line_text_field', value: p.stone });
  const input = {
    title: p.title, handle: p.handle, productType: p.type, vendor: 'Cullinan Jewelry', status: 'ACTIVE',
    descriptionHtml: html(p), tags: p.tags || [], productOptions: opts, metafields,
    ...(CAT[p.type] ? { category: `gid://shopify/TaxonomyCategory/${CAT[p.type]}` } : {}),
    files: files.map((f) => ({ originalSource: src[f.path], alt: f.alt, contentType: 'IMAGE' })),
    variants: variants.map((v) => ({
      optionValues: [
        ...(v.size ? [{ optionName: 'Ring size', name: v.size }] : []),
        { optionName: 'Jewelry material', name: MAT[v.m][0] },
        { optionName: 'Color', name: MAT[v.m][1] },
      ],
      price: '0.00', inventoryPolicy: 'CONTINUE', ...(p.sku ? { sku: p.sku } : {}),
      inventoryItem: { tracked: false, requiresShipping: true },
      file: { originalSource: src[v.file], alt: altOf(v.file) || MAT[v.m][0], contentType: 'IMAGE' },
    })),
  };
  const d = gql(`mutation($i:ProductSetInput!){productSet(input:$i,synchronous:true){product{id handle} userErrors{field message}}}`, { i: input });
  if (d.productSet.userErrors.length) { console.log('  ERROR', JSON.stringify(d.productSet.userErrors)); continue; }
  const id = d.productSet.product.id;
  console.log('  created', id);
  for (const c of p.cols || []) {
    const col = COLS.find((x) => x.title === c);
    if (!col) { console.log('  no collection', c); continue; }
    const r = gql(`mutation($id:ID!,$p:[ID!]!){collectionAddProducts(id:$id,productIds:$p){userErrors{message}}}`, { id: col.id, p: [id] }).collectionAddProducts;
    console.log('  +', c, r.userErrors.length ? JSON.stringify(r.userErrors) : 'ok');
  }
}
