#!/usr/bin/env node
// Creates the Shopify products for the children's earrings 34–43 (2026-12-08, owner: "there is new product add them
// they don't have names so make one they are earrings for kids so make a collection for kids earrings").
// Like tools/new-products-28-33.mjs: options „Камък“ (40, 43), „Обков“ (40), „Jewelry material“,
// hidden „Color“; photo alt = the material value; variants not tracked, sold when out of stock; price €0 here, then
// tools/prices/update-prices.mjs prices them from weights.csv. Tag „Детски“ puts them in „Детски обеци“.
//
//   node tools/new-products-34-43.mjs            shows what would be made
//   node tools/new-products-34-43.mjs --apply    uploads the photos and creates the products (existing handle skipped)
//   node tools/new-products-34-43.mjs --replace [34 …]   uploads the photos again and swaps them on the existing
//        products (owner, 2026-12-08: the upload copies were fixed); variants keep their photo, old photos are removed
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const STORE = '2fp38p-az.myshopify.com';
const HERE = dirname(fileURLToPath(import.meta.url));
const REPLACE = process.argv.includes('--replace');
const APPLY = REPLACE || process.argv.includes('--apply');
const TMP = mkdtempSync(join(tmpdir(), 'cj-np-'));
const UP = 'C:/Users/Nitro V/Pictures/PicturesForWebFaceInstagram/pictures for the website/_за качване';
const CACHE = join(HERE, 'out', REPLACE ? 'np-uploads-34-43-fixed.json' : 'np-uploads-34-43.json');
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


const MAT = {
  y: ['14К жълто злато', 'жълто злато', 'zhalto', 'жълто злато'],
  w: ['14К бяло злато', 'бяло злато', 'byalo', 'бяло злато'],
  r: ['14К розово злато', 'розово злато', 'rozovo', 'розово злато'],
};
const GOLD = ['y', 'w', 'r'];
const STONES = [
  ['Бял цирконий', null, null],
  ['Зелен цирконий', 'зелен цирконий', 'zelen-tsirkoniy'],
  ['Червен цирконий', 'червен цирконий', 'cherven-tsirkoniy'],
  ['Син цирконий', 'син цирконий', 'sin-tsirkoniy'],
  ['Розов цирконий', 'розов цирконий', 'rozov-tsirkoniy'],
  ['Черен цирконий', 'черен цирконий', 'cheren-tsirkoniy'],
];
const SET = ['Златен', 'С бял родий']; // pair 40: the claws in gold or in white rhodium (rhodium: yellow and rose only)
const BOX = 'Пристига в кутия, с индивидуален сертификат';
const GOLD_LINE = 'Злато 14К (585), с проба';
const KID = 'Детски модел';
const HAND = 'Изработени на ръка в нашето ателие';
const LEVER = 'Закопчаване: английско';

const P = [
  { no: '34', handle: 'bezkray-obetsi', title: 'Безкрай', sku: '2162', stem: '34-obetsi-bezkraynost', dir: '34 Обеци безкрайност - номер предстои',
    tags: ['С камъни', 'Цирконий', 'Английско закопчаване'], stone: 'Бял цирконий',
    text: 'Знакът безкрайност: едната половина е в бял родий с редица малки бели камъчета, другата е гладко полирана.',
    details: [GOLD_LINE, 'Камъни: бели циркони', LEVER, KID, HAND, BOX] },
  { no: '35', handle: 'sartse-obetsi', title: 'Сърчице', sku: '2050', stem: '35-obetsi-sartse-s-kamak', dir: '35 Обеци сърце с камък - номер предстои',
    tags: ['С камъни', 'Цирконий', 'Английско закопчаване'], stone: 'Бял цирконий',
    text: 'Отворено сърце с един бял камък в средата.',
    details: [GOLD_LINE, 'Камък: бял цирконий', LEVER, KID, HAND, BOX] },
  { no: '36', handle: 'venche-obetsi', title: 'Венче', sku: '2840', stem: '36-obetsi-halki-s-kamacheta', dir: '36 Обеци халки с камъчета - номер предстои',
    tags: ['С камъни', 'Цирконий'], stone: 'Бял цирконий',
    text: 'Малки халки с ажурна предна част и бели камъчета в бял родий между отворите.',
    details: [GOLD_LINE, 'Камъни: бели циркони', KID, HAND, BOX] },
  { no: '37', handle: 'listentse-obetsi', title: 'Листенце', sku: '2123', stem: '37-obetsi-valna-s-tri-kamaka', dir: '37 Обеци вълна с три камъка - номер предстои',
    tags: ['С камъни', 'Цирконий'], stone: 'Бял цирконий',
    text: 'Халки, чиято предна част се извива като вълна и завършва с гладко листенце, с три бели камъка в бял родий.',
    details: [GOLD_LINE, 'Камъни: по три бели циркония', KID, HAND, BOX] },
  { no: '38', handle: 'patechka-obetsi', title: 'Пътечка', sku: '3192', stem: '38-obetsi-dvoen-red-s-kamacheta', dir: '38 Обеци двоен ред с камъчета - номер предстои', extra: ['02'],
    tags: ['С камъни', 'Цирконий'], stone: 'Бял цирконий',
    text: 'Две тънки ленти една над друга: горната с редица бели камъчета в бял родий, долната гладко полирана.',
    details: [GOLD_LINE, 'Камъни: бели циркони', KID, HAND, BOX] },
  { no: '39', handle: 'lach-obetsi', title: 'Лъч', sku: '3148', stem: '39-obetsi-gladki-halki', dir: '39 Обеци гладки халки - номер предстои',
    tags: [],
    text: 'Гладки полирани халки с плоска лента.',
    details: [GOLD_LINE, KID, HAND, BOX] },
  { no: '40', handle: 'daga-obetsi', title: 'Дъга', sku: '2116', stem: '40-obetsi-halki-s-pet-kamaka', dir: '40 Обеци халки с пет камъка - номер предстои', stones: true, rhodium: true,
    tags: ['С камъни', 'Цирконий', 'Червени камъни', 'Зелени камъни'],
    text: 'Халки с пет камъка в редица. Камъните са по избор – бели или цветни, а обковът – златен или в бял родий.',
    details: [GOLD_LINE, 'Камъни: пет циркония на обеца – бели, зелени, червени, сини, розови или черни', KID, HAND, BOX] },
  { no: '41', handle: 'skrezh-obetsi', title: 'Скреж', sku: '2375', stem: '41-obetsi-halki-s-pet-kamaka-v-rodiy', dir: '41 Обеци халки с пет камъка в родий - номер предстои', extra: ['02'],
    tags: ['С камъни', 'Цирконий'], stone: 'Бял цирконий',
    text: 'Халки с пет малки бели камъка, вградени в лента от бял родий с фина текстура.',
    details: [GOLD_LINE, 'Камъни: по пет бели циркония', KID, HAND, BOX] },
  { no: '42', handle: 'iskritsi-obetsi', title: 'Искрици', sku: '3099', stem: '42-obetsi-halki-s-tri-kamaka', dir: '42 Обеци халки с три камъка - номер предстои',
    tags: ['С камъни', 'Цирконий'], stone: 'Бял цирконий',
    text: 'Тънки халки с три малки бели камъка отпред.',
    details: [GOLD_LINE, 'Камъни: по три бели циркония', KID, HAND, BOX] },
  { no: '43', handle: 'peperuda-obetsi', title: 'Пеперуда', sku: '3097', stem: '43-obetsi-halki-s-peperuda', dir: '43 Обеци халки с пеперуда - номер предстои', stones: true,
    tags: ['С камъни', 'Цирконий', 'Червени камъни', 'Зелени камъни'],
    text: 'Малки халки с три камъчета и гладка полирана пеперуда отпред. Камъните са по избор – бели или цветни.',
    details: [GOLD_LINE, 'Камъни: по три циркония – бели, зелени, червени, сини, розови или черни', KID, HAND, BOX] },
];

function file(p, m, stone, rh, n = '01') {
  const parts = [UP, p.dir];
  if (rh) parts.push('с родий');
  if (stone && stone[1]) parts.push(stone[1]);
  parts.push(MAT[m][3]);
  const tag = [rh ? 's-rodiy' : null, stone && stone[2]].filter(Boolean).join('-');
  const f = join(...parts, `${p.stem}${tag ? '-' + tag : ''}-${MAT[m][2]}-${n}.jpg`);
  return existsSync(f) ? f : null;
}

function plan(p) {
  const stones = p.stones ? STONES : [null];
  const sets = p.rhodium ? SET : [null];
  const variants = [];
  for (const st of stones) for (const s of sets) for (const m of GOLD) {
    const rh = s === SET[1];
    if (rh && m === 'w') continue; // white gold with rhodium looks the same as plain white
    const f = file(p, m, st, rh);
    if (!f) throw new Error(`no photo: ${p.title} ${m} ${st && st[0]} ${s}`);
    variants.push({ m, stone: st && st[0], set: s, file: f });
  }
  const files = [];
  const seen = new Set();
  for (const v of variants) if (!seen.has(v.file)) { seen.add(v.file); files.push({ path: v.file, alt: MAT[v.m][0] }); }
  for (const n of p.extra || []) for (const m of GOLD) { const f = file(p, m, null, false, n); if (f) files.splice(1, 0, { path: f, alt: MAT[m][0] }); }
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


// Swap the photos of an existing product: add the new ones in plan order, point every variant at its new photo,
// then remove the old photos (so the new ones keep the plan order).
async function replace(id, files, variants) {
  const cur = gql(`query($id:ID!){product(id:$id){media(first:100){nodes{id}} variants(first:100){nodes{id selectedOptions{name value}}}}}`, { id }).product;
  const oldIds = cur.media.nodes.map((n) => n.id);
  const src = {};
  for (const f of files) src[f.path] ??= await upload(f.path);
  const d = gql(`mutation($p:ID!,$m:[CreateMediaInput!]!){productCreateMedia(productId:$p,media:$m){media{id} mediaUserErrors{message}}}`,
    { p: id, m: files.map((f) => ({ originalSource: src[f.path], alt: f.alt, mediaContentType: 'IMAGE' })) }).productCreateMedia;
  if (d.mediaUserErrors.length) throw new Error(JSON.stringify(d.mediaUserErrors));
  const byPath = Object.fromEntries(files.map((f, i) => [f.path, d.media[i].id]));
  for (let t = 0; t < 40; t++) {
    const st = gql(`query($id:ID!){product(id:$id){media(first:100){nodes{id status}}}}`, { id }).product.media.nodes;
    const mine = st.filter((n) => Object.values(byPath).includes(n.id));
    if (mine.some((n) => n.status === 'FAILED')) throw new Error('media FAILED ' + id);
    if (mine.every((n) => n.status === 'READY')) break;
    const end = Date.now() + 3000; while (Date.now() < end);
  }
  const key = (stone, set, mat) => [stone || '', set || '', mat].join('|');
  const want = Object.fromEntries(variants.map((v) => [key(v.stone, v.set, MAT[v.m][0]), byPath[v.file]]));
  const upd = cur.variants.nodes.map((v) => {
    const o = Object.fromEntries(v.selectedOptions.map((x) => [x.name, x.value]));
    const m = want[key(o['Камък'], o['Обков'], o['Jewelry material'])];
    if (!m) throw new Error('no photo for variant ' + v.id + ' ' + JSON.stringify(o));
    return { id: v.id, mediaId: m };
  });
  const u = gql(`mutation($p:ID!,$v:[ProductVariantsBulkInput!]!){productVariantsBulkUpdate(productId:$p,variants:$v){userErrors{field message}}}`, { p: id, v: upd }).productVariantsBulkUpdate;
  if (u.userErrors.length) throw new Error(JSON.stringify(u.userErrors));
  const del = gql(`mutation($p:ID!,$m:[ID!]!){productDeleteMedia(productId:$p,mediaIds:$m){deletedMediaIds mediaUserErrors{message}}}`, { p: id, m: oldIds }).productDeleteMedia;
  if (del.mediaUserErrors.length) throw new Error(JSON.stringify(del.mediaUserErrors));
  console.log(`  replaced: ${files.length} new photos, ${upd.length} variants, ${del.deletedMediaIds.length} old removed`);
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = (p) => `<p>${esc(p.text)}</p>\n<p><strong>Детайли</strong></p>\n<ul>\n${p.details.map((d) => `<li>${esc(d)}</li>`).join('\n')}\n</ul>`;

const ONLY = process.argv.slice(2).filter((a) => !a.startsWith('--'));
for (const p of P.filter((x) => !ONLY.length || ONLY.includes(x.no))) {
  const { files, variants } = plan(p);
  console.log(`${p.no} ${p.title} (${p.handle}): ${files.length} photos, ${variants.length} variants`);
  if (!APPLY) continue;
  const exists = gql(`query($q:String!){products(first:1,query:$q){nodes{id}}}`, { q: `handle:${p.handle}` }).products.nodes[0];
  if (REPLACE) { if (exists) await replace(exists.id, files, variants); else console.log('  not found'); continue; }
  if (exists) { console.log('  exists, skipped'); continue; }
  const src = {};
  for (const f of files) src[f.path] ??= await upload(f.path);
  const opts = [];
  if (p.stones) opts.push({ name: 'Камък', values: STONES.map((s) => ({ name: s[0] })) });
  if (p.rhodium) opts.push({ name: 'Обков', values: SET.map((name) => ({ name })) });
  opts.push({ name: 'Jewelry material', values: GOLD.map((m) => ({ name: MAT[m][0] })) });
  // Shopify allows three options here: pair 40 (stone, setting, material) goes without the hidden „Color“, like Корона.
  const color = opts.length < 2;
  if (color) opts.push({ name: 'Color', values: GOLD.map((m) => ({ name: MAT[m][1] })) });
  const metafields = [
    { namespace: 'custom', key: 'metal', type: 'single_line_text_field', value: 'Злато 14К' },
    { namespace: 'custom', key: 'proba', type: 'single_line_text_field', value: '585' },
  ];
  if (p.stone) metafields.push({ namespace: 'custom', key: 'stone', type: 'single_line_text_field', value: p.stone });
  const input = {
    title: p.title, handle: p.handle, productType: 'Обеци', vendor: 'Cullinan Jewelry', status: 'ACTIVE',
    descriptionHtml: html(p), tags: ['Детски', ...p.tags], productOptions: opts, metafields,
    category: 'gid://shopify/TaxonomyCategory/aa-6-6',
    files: files.map((f) => ({ originalSource: src[f.path], alt: f.alt, contentType: 'IMAGE' })),
    variants: variants.map((v) => ({
      optionValues: [
        ...(v.stone ? [{ optionName: 'Камък', name: v.stone }] : []),
        ...(v.set ? [{ optionName: 'Обков', name: v.set }] : []),
        { optionName: 'Jewelry material', name: MAT[v.m][0] },
        ...(color ? [{ optionName: 'Color', name: MAT[v.m][1] }] : []),
      ],
      price: '0.00', inventoryPolicy: 'CONTINUE', sku: p.sku,
      inventoryItem: { tracked: false, requiresShipping: true },
      file: { originalSource: src[v.file], alt: MAT[v.m][0], contentType: 'IMAGE' },
    })),
  };
  const d = gql(`mutation($i:ProductSetInput!){productSet(input:$i,synchronous:true){product{id handle} userErrors{field message}}}`, { i: input });
  if (d.productSet.userErrors.length) { console.log('  ERROR', JSON.stringify(d.productSet.userErrors)); continue; }
  console.log('  created', d.productSet.product.id);
}
