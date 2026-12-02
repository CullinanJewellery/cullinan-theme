#!/usr/bin/env node
// Adds the worn photos (…-03-noseno / …-04-noseno upload copies) that pieces 28–33 lacked on Shopify (2026-12-02,
// owner: "you didn't add the worn photos for the new products ... if you didn't edit the colors do it"). The products
// were made by tools/new-products-28-33.mjs with the worn photo of one metal only; the other metals' worn photos were
// made locally afterwards (yellow → white / rose with photography/metal-swap.cjs; silver → gold by luminance stops).
// Each photo's alt text is the material value, as on every product (the theme switches photos by it). A photo whose
// file name is already on the product is skipped, so the script can be run again.
//
//   node tools/add-worn-28-33.mjs            shows what would be added
//   node tools/add-worn-28-33.mjs --apply    uploads and attaches them (appended after the existing photos)
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, basename } from 'node:path';

const STORE = '2fp38p-az.myshopify.com';
const APPLY = process.argv.includes('--apply');
const TMP = mkdtempSync(join(tmpdir(), 'cj-worn-'));
const UP = 'C:/Users/Nitro V/Pictures/PicturesForWebFaceInstagram/pictures for the website/_за качване';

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

const MAT = { y: ['14К жълто злато', 'жълто злато', 'zhalto'], w: ['14К бяло злато', 'бяло злато', 'byalo'],
  r: ['14К розово злато', 'розово злато', 'rozovo'], s: ['925 сребро', 'сребро', 'srebro'],
  sp: ['925 сребро с патина', 'сребро с патина', 'srebro-patina'] };
const P = [
  { handle: 'lazur-prasten', dir: '28 Комплект със син камък - номер предстои/Пръстен', stem: '28-komplekt-sas-sin-kamak-prasten' },
  { handle: 'lazur-obetsi', dir: '28 Комплект със син камък - номер предстои/Обеци', stem: '28-komplekt-sas-sin-kamak-obetsi' },
  { handle: 'vetrilo-prasten', dir: '32 Сребърен комплект ветрило - номер предстои/Пръстен', stem: '32-srebaren-komplekt-vetrilo-prasten' },
  { handle: 'valna', dir: '33 Сребърен пръстен с вълни - номер предстои', stem: '33-srebaren-prasten-s-valni' },
  { handle: 'akant', dir: '31 Ажурна сребърна гривна - номер предстои', stem: '31-azhurna-srebarna-grivna' },
];

async function upload(path) {
  const name = basename(path);
  const d = gql(`mutation($i:[StagedUploadInput!]!){stagedUploadsCreate(input:$i){stagedTargets{url resourceUrl parameters{name value}} userErrors{message}}}`,
    { i: [{ resource: 'IMAGE', filename: name, mimeType: 'image/jpeg', httpMethod: 'POST' }] });
  const t = d.stagedUploadsCreate.stagedTargets[0];
  const form = new FormData();
  for (const { name: k, value } of t.parameters) form.append(k, value);
  form.append('file', new Blob([readFileSync(path)], { type: 'image/jpeg' }), name);
  const r = await fetch(t.url, { method: 'POST', body: form });
  if (!r.ok) throw new Error(`upload ${name}: ${r.status} ${await r.text()}`);
  return t.resourceUrl;
}

for (const p of P) {
  const prod = gql(`query($q:String!){products(first:1,query:$q){nodes{id options{name optionValues{name}} media(first:100){nodes{alt ... on MediaImage{image{url}}}}}}}`,
    { q: `handle:${p.handle}` }).products.nodes[0];
  if (!prod) { console.log(p.handle, 'not found'); continue; }
  const mats = prod.options.find((o) => o.name === 'Jewelry material').optionValues.map((v) => v.name);
  const have = new Set(prod.media.nodes.map((m) => (m.image?.url || '').split('/').pop().split('?')[0].replace(/_[0-9a-f-]{36}(?=\.)/, '')));
  const add = [];
  for (const m of Object.keys(MAT)) {
    if (!mats.includes(MAT[m][0])) continue;
    for (const k of ['03-noseno', '04-noseno']) {
      const f = join(UP, p.dir, MAT[m][1], `${p.stem}-${MAT[m][2]}-${k}.jpg`);
      if (!existsSync(f)) continue;
      const name = basename(f);
      if ([...have].some((h) => h.startsWith(name.replace(/\.jpg$/, '')))) continue;
      add.push({ path: f, alt: MAT[m][0] });
    }
  }
  console.log(`${p.handle}: ${prod.media.nodes.length} photos now; add ${add.length}: ${add.map((a) => a.alt + ' ' + basename(a.path)).join(', ')}`);
  if (!APPLY || !add.length) continue;
  const media = [];
  for (const a of add) media.push({ originalSource: await upload(a.path), alt: a.alt, mediaContentType: 'IMAGE' });
  const d = gql(`mutation($p:ProductUpdateInput!,$m:[CreateMediaInput!]){productUpdate(product:$p,media:$m){product{id} userErrors{field message}}}`,
    { p: { id: prod.id }, m: media });
  console.log('  ', d.productUpdate.userErrors.length ? 'ERROR ' + JSON.stringify(d.productUpdate.userErrors) : 'added');
}
