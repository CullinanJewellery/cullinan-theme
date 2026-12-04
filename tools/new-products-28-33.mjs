#!/usr/bin/env node
// Creates the Shopify products for pieces 28–33 (2026-12-02, owner: "upload the new products ... do them like the
// others; if they don't have weight try to find it in the old website").
// Same structure as the 87 products of 2026-11-22 (tools/products-csv.py): options „Ring size“ (rings), „Jewelry
// material“, hidden „Color“; photo alt text = the material value (the theme switches photos by it); variants not
// tracked, sold when out of stock; price €0 here, then tools/prices/update-prices.mjs prices them from weights.csv.
// Photos: the upload copies in `_за качване` (tools/upload-copies.cjs), uploaded through staged uploads.
// Products are created ACTIVE but must still be added to the Online Store channel in admin (the CLI login has no
// publications scope).
//
//   node tools/new-products-28-33.mjs            shows what would be made
//   node tools/new-products-28-33.mjs --apply    uploads photos (cached in tools/out/np-uploads.json) and creates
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
const CACHE = join(HERE, 'out', 'np-uploads.json');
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
const P = [
  {
    handle: 'lazur-prasten', title: 'Лазур – пръстен', type: 'Пръстен', mats: GOLD, sizes: true,
    dir: '28 Комплект със син камък - номер предстои/Пръстен', stem: '28-komplekt-sas-sin-kamak-prasten',
    tags: ['Комплекти', 'С камъни', 'Цирконий'], stone: 'Цветен цирконий', set: 'Лазур',
    text: 'Синя капка, заобиколена от цветни камъни, върху халка с фини релефни линии. Част от комплекта Лазур – с обеци.',
    details: [GOLD_LINE, 'Камъни: 7 циркония – синя капка, бял овал, жълт, лилав, розов, оранжев и коняк', 'Изработен на ръка в нашето ателие', BOX],
    cols: ['Комплекти', 'Цирконий', 'Камъни', 'Пръстени с цирконий', 'Комплекти с цирконий', 'Дамски Пръстени'],
  },
  {
    handle: 'lazur-obetsi', title: 'Лазур – обеци', type: 'Обеци', mats: GOLD,
    dir: '28 Комплект със син камък - номер предстои/Обеци', stem: '28-komplekt-sas-sin-kamak-obetsi',
    tags: ['Комплекти', 'С камъни', 'Цирконий'], stone: 'Цветен цирконий', set: 'Лазур',
    text: 'Синя капка и десет малки цветни камъка на всяка обеца, събрани като букет. Част от комплекта Лазур – с пръстен.',
    details: [GOLD_LINE, 'Камъни: по 11 циркония на обеца – синя капка и цветни камъни', 'Закопчаване: щифт с пеперуда', 'Изработени на ръка в нашето ателие', BOX],
    cols: ['Обеци', 'Комплекти', 'Цирконий', 'Камъни', 'Обеци с цирконий', 'Комплекти с цирконий'],
  },
  {
    handle: 'zora-prasten', title: 'Зора – пръстен', type: 'Пръстен', mats: GOLD, sizes: true,
    dir: '29 Комплект с розов камък - номер предстои/Пръстен', stem: '29-komplekt-s-rozov-kamak-prasten',
    tags: ['Комплекти', 'С камъни', 'Цирконий'], stone: 'Цветен цирконий', set: 'Зора',
    text: 'Розова капка сред нежни розови, коняк и зелени камъни върху гладка халка – цветовете на утрото. Част от комплекта Зора – с обеци.',
    details: [GOLD_LINE, 'Камъни: 10 циркония – розова капка, светлорозови, коняк, зелен и бели', 'Изработен на ръка в нашето ателие', BOX],
    cols: ['Комплекти', 'Цирконий', 'Камъни', 'Пръстени с цирконий', 'Комплекти с цирконий', 'Дамски Пръстени'],
  },
  {
    handle: 'zora-obetsi', title: 'Зора – обеци', type: 'Обеци', mats: GOLD,
    dir: '29 Комплект с розов камък - номер предстои/Обеци', stem: '29-komplekt-s-rozov-kamak-obetsi',
    tags: ['Комплекти', 'С камъни', 'Цирконий'], stone: 'Цветен цирконий', set: 'Зора',
    text: 'Розова капка и десет малки камъка в розово, коняк, зелено и бяло на всяка обеца. Част от комплекта Зора – с пръстен.',
    details: [GOLD_LINE, 'Камъни: по 11 циркония на обеца – розова капка и цветни камъни', 'Закопчаване: щифт с пеперуда', 'Изработени на ръка в нашето ателие', BOX],
    cols: ['Обеци', 'Комплекти', 'Цирконий', 'Камъни', 'Обеци с цирконий', 'Комплекти с цирконий'],
  },
  {
    handle: 'vetrilo-visulka', title: 'Ветрило – висулка', type: 'Висулка', mats: ALL, sku: 's953',
    dir: '32 Сребърен комплект ветрило - номер предстои/Висулка', stem: '32-srebaren-komplekt-vetrilo-visulka',
    tags: ['Комплекти'], set: 'Ветрило',
    text: 'Кръг от фини ковани лъчи, всеки завършен с малко топче, около отворен център. Част от комплекта Ветрило – с обеци и пръстен.',
    details: [GOLD_LINE, 'Изработена на ръка в нашето ателие', 'Продава се без верижка', BOX],
    cols: ['Висулки', 'Комплекти'],
  },
  {
    handle: 'vetrilo-obetsi', title: 'Ветрило – обеци', type: 'Обеци', mats: ALL, sku: 's954',
    dir: '32 Сребърен комплект ветрило - номер предстои/Обеци', stem: '32-srebaren-komplekt-vetrilo-obetsi',
    tags: ['Комплекти'], set: 'Ветрило',
    text: 'Полукръгли ветрила от ковани лъчи с малки топчета по края. Част от комплекта Ветрило – с висулка и пръстен.',
    details: [GOLD_LINE, 'Закопчаване: английско', 'Изработени на ръка в нашето ателие', BOX],
    cols: ['Обеци', 'Комплекти'],
  },
  {
    handle: 'vetrilo-prasten', title: 'Ветрило – пръстен', type: 'Пръстен', mats: ALL, sizes: true, sku: 's952',
    dir: '32 Сребърен комплект ветрило - номер предстои/Пръстен', stem: '32-srebaren-komplekt-vetrilo-prasten',
    tags: ['Комплекти'], set: 'Ветрило',
    text: 'Кръгла глава от ковани лъчи с отворен център върху гладка халка. Част от комплекта Ветрило – с висулка и обеци.',
    details: [GOLD_LINE, 'Изработен на ръка в нашето ателие', BOX],
    cols: ['Комплекти', 'Дамски Пръстени'],
  },
  {
    handle: 'valna', title: 'Вълна', type: 'Пръстен', mats: ALL, sizes: true, sku: 's633',
    dir: '33 Сребърен пръстен с вълни - номер предстои', stem: '33-srebaren-prasten-s-valni',
    tags: [],
    text: 'Широка халка с вълнообразен релеф между два гладки полирани ръба. За нея и за него.',
    details: [GOLD_LINE, 'Изработен на ръка в нашето ателие', BOX],
    cols: ['Дамски Пръстени', 'Мъжки пръстени', 'Подаръци за него'],
  },
  {
    handle: 'akant', title: 'Акант', type: 'Гривна', mats: ['y', 'w', 'r', 's', 'sp'], sku: '3070',
    dir: '31 Ажурна сребърна гривна - номер предстои', stem: '31-azhurna-srebarna-grivna',
    tags: [],
    text: 'Твърда ажурна гривна с гравирани листа и извивки, която се нахлузва през ръката.',
    details: [GOLD_LINE, 'Изработена на ръка в нашето ателие', BOX],
    cols: ['Гривни'],
  },
  {
    handle: 'lazhichka-s-relef', title: 'Лъжичка с релеф', type: 'Лъжичка', mats: ALL,
    dir: '30 Сребърни лъжички и вилица - номер предстои/Лъжичка с релеф', stem: '30-srebarni-lazhichki-i-vilitsa-lazhichka-s-relef',
    text: 'Лъжичка с богат релеф по дръжката.', details: ['Изработена на ръка в нашето ателие', BOX], cols: ['Аксесоари'],
  },
  {
    handle: 'lazhichka-s-kamak', title: 'Лъжичка с камък', type: 'Лъжичка', mats: ALL, n: '01', sku: 's1072',
    dir: '30 Сребърни лъжички и вилица - номер предстои/Дълга лъжичка', stem: '30-srebarni-lazhichki-i-vilitsa-dalga-lazhichka',
    stone: 'Червен цирконий',
    text: 'Дълга лъжичка с извита дръжка, завършена с червен камък в цвят рубин.',
    details: ['Камък: червен цирконий', 'Изработена на ръка в нашето ателие', BOX], cols: ['Аксесоари'],
  },
  {
    handle: 'dalga-lazhichka', title: 'Дълга лъжичка', type: 'Лъжичка', mats: ALL, n: '02',
    dir: '30 Сребърни лъжички и вилица - номер предстои/Дълга лъжичка', stem: '30-srebarni-lazhichki-i-vilitsa-dalga-lazhichka',
    text: 'Дълга лъжичка с тясна заострена чашка и дръжка, завършена с капка от метал.',
    details: ['Изработена на ръка в нашето ателие', BOX], cols: ['Аксесоари'],
  },
  {
    handle: 'lazhichka-talisman', title: 'Лъжичка талисман', type: 'Лъжичка', mats: ALL, sku: 's1261',
    dir: '30 Сребърни лъжички и вилица - номер предстои/Лъжичка висулка', stem: '30-srebarni-lazhichki-i-vilitsa-lazhichka-visulka',
    text: 'Малка лъжичка талисман със символи на парични знаци.',
    details: ['Изработена на ръка в нашето ателие', BOX], cols: ['Аксесоари'],
  },
  {
    handle: 'lazhichka-s-roza', title: 'Лъжичка с роза', type: 'Лъжичка', mats: ALL,
    dir: '30 Сребърни лъжички и вилица - номер предстои/Лъжичка с роза', stem: '30-srebarni-lazhichki-i-vilitsa-lazhichka-s-roza',
    text: 'Лъжичка с роза в края на дръжката.', details: ['Изработена на ръка в нашето ателие', BOX], cols: ['Аксесоари'],
  },
  {
    handle: 'lazhichka-s-halka', title: 'Лъжичка с халка', type: 'Лъжичка', mats: ALL, sku: 's1240',
    dir: '30 Сребърни лъжички и вилица - номер предстои/Лъжичка с халка', stem: '30-srebarni-lazhichki-i-vilitsa-lazhichka-s-halka',
    text: 'Лъжичка с дръжка, завършена с халка.', details: ['Изработена на ръка в нашето ателие', BOX], cols: ['Аксесоари'],
  },
  {
    handle: 'vilitsa', title: 'Вилица', type: 'Вилица', mats: ['y', 'w', 'r', 's', 'sr'],
    dir: '30 Сребърни лъжички и вилица - номер предстои/Вилица', stem: '30-srebarni-lazhichki-i-vilitsa-vilitsa',
    text: 'Малка вилица с три зъба.', details: ['Изработена на ръка в нашето ателие', BOX], cols: ['Аксесоари'],
  },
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
    for (const o of order) { const f = photo(p, o, n); if (f) return f; }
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
  console.log('  created', d.productSet.product.id);
}
