#!/usr/bin/env node
// Set 59 (2026-12-19, owner: "there are new products for uploading"): four gold chains, all called „Верижка“ (owner: no
// model names). Bought ready-made: no text may say handmade or from our atelier, so each has its own SEO description
// (the theme's fallback says it). Yellow 14K only. Weights on the variant (custom.weight_g; the four share one title, so
// weights.csv cannot tell them apart); prices by tools/prices/update-prices.mjs. Lengths not given yet.
//   node tools/new-products-59.mjs [--apply]
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const APPLY = process.argv.includes('--apply');
const ROOT = 'C:/Users/Nitro V/Pictures/PicturesForWebFaceInstagram/pictures for the website/_за качване/59 Верижки - номер предстои';
const TMP = mkdtempSync(join(tmpdir(), 'cj-59-'));
let n = 0;
function gql(query, variables = {}) {
  const q = join(TMP, `q${++n}.graphql`), v = join(TMP, `v${n}.json`);
  writeFileSync(q, query); writeFileSync(v, JSON.stringify(variables));
  const args = ['store', 'execute', '--store', '2fp38p-az.myshopify.com', '--query-file', q, '--variable-file', v, '--json', '--no-input'];
  if (/^\s*mutation/.test(query)) args.push('--allow-mutations');
  const out = execFileSync('shopify', args.map((a) => (/\s/.test(a) ? `"${a}"` : a)), { encoding: 'utf8', shell: true, maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'pipe'] });
  const j = JSON.parse(out.slice(out.indexOf('{')));
  if (j.errors || j.error) throw new Error(JSON.stringify(j.errors || j.error));
  const d = j.data ?? j;
  for (const r of Object.values(d)) if (r?.userErrors?.length) throw new Error(JSON.stringify(r.userErrors));
  return d;
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const METAL = '14К жълто злато';
const P = [
  { i: 1, w: '1,5', clasp: 'пружинен пръстен', text: 'Фина верижка от издължени брънки с гладки, блестящи страни. Подходяща за висулка или сама.' },
  { i: 2, w: '1,35', clasp: 'пружинен пръстен', text: 'Фина верижка от издължени правоъгълни брънки, които улавят светлината при всяко движение. Подходяща за висулка или сама.' },
  { i: 3, w: '5', clasp: 'карабинер', text: 'По-плътна верижка от преплетени брънки с гладки, полирани страни. Достатъчно изразителна, за да се носи сама.' },
  { i: 4, w: '1,5', clasp: 'пружинен пръстен', text: 'Фина верижка от малки квадратни брънки, наредени плътно една до друга. Подходяща за висулка или сама.' },
];
const todo = P.map((p) => {
  const dir = join(ROOT, `Верижка ${p.i}`, 'жълто злато');
  const files = ['01', '03-noseno'].map((k) => ({ name: `59-verizhki-verizhka-${p.i}-zhalto-${k}.jpg` })).map((f) => ({ ...f, src: join(dir, f.name) }));
  for (const f of files) if (!existsSync(f.src)) throw new Error('missing ' + f.src);
  console.log(`verizhka-${p.i}: ${files.length} photos, ${p.w} g`);
  return { ...p, handle: `verizhka-${p.i}`, files };
});
if (!APPLY) process.exit();

const have = gql('{products(first:20,query:"product_type:Верижка"){nodes{handle}} collections(first:200){nodes{title}}}');
if (!have.collections.nodes.some((c) => c.title === 'Верижки')) {
  gql('mutation($i:CollectionInput!){collectionCreate(input:$i){collection{id} userErrors{field message}}}', { i: { title: 'Верижки',
    descriptionHtml: '<p>Верижки от <strong>14К жълто злато</strong>, с проба 585. Носете ги сами или с любимата си висулка.</p>',
    seo: { title: 'Златни верижки', description: 'Верижки от 14К жълто злато (585), за висулка или за самостоятелно носене. Доставка с Еконт.' },
    ruleSet: { appliedDisjunctively: false, rules: [{ column: 'TYPE', relation: 'EQUALS', condition: 'Верижка' }] } } });
  console.log('collection Верижки created');
}
const fresh = todo.filter((p) => !have.products.nodes.some((x) => x.handle === p.handle));
const files = fresh.flatMap((p) => p.files);
if (files.length) {
  const ts = gql('mutation($i:[StagedUploadInput!]!){stagedUploadsCreate(input:$i){stagedTargets{url resourceUrl parameters{name value}} userErrors{message}}}',
    { i: files.map((f) => ({ resource: 'IMAGE', filename: f.name, mimeType: 'image/jpeg', httpMethod: 'POST' })) }).stagedUploadsCreate.stagedTargets;
  await Promise.all(files.map(async (f, i) => {
    const form = new FormData(); for (const p of ts[i].parameters) form.append(p.name, p.value);
    form.append('file', new Blob([readFileSync(f.src)], { type: 'image/jpeg' }), f.name);
    const r = await fetch(ts[i].url, { method: 'POST', body: form }); if (!r.ok) throw new Error(`upload ${f.name}: ${r.status}`);
    f.url = ts[i].resourceUrl;
  }));
}
for (const p of fresh) {
  const mf = (key, value) => ({ namespace: 'custom', key, value, type: 'single_line_text_field' });
  const media = p.files.map((f) => ({ originalSource: f.url, alt: METAL, contentType: 'IMAGE' }));
  const details = ['Злато 14К (585), с проба', `Закопчаване: ${p.clasp}`, 'Дължина: по запитване', 'Продава се без висулка', 'Пристига в кутия'];
  const r = gql('mutation($i:ProductSetInput!){productSet(input:$i,synchronous:true){product{id} userErrors{field message}}}', { i: {
    title: 'Верижка', handle: p.handle, productType: 'Верижка', vendor: 'Cullinan Jewelry', status: 'ACTIVE', category: 'gid://shopify/TaxonomyCategory/aa-6-8',
    descriptionHtml: `<p>${p.text}</p>\n<p><strong>Детайли</strong></p>\n<ul>\n${details.map((d) => `<li>${d}</li>`).join('\n')}\n</ul>`,
    seo: { title: 'Верижка от 14К жълто злато', description: `${p.text} Злато 14К (585), ${p.w} г. Доставка с Еконт.` },
    productOptions: [{ name: 'Jewelry material', values: [{ name: METAL }] }], metafields: [mf('metal', 'Злато 14К'), mf('proba', '585')], files: media,
    variants: [{ optionValues: [{ optionName: 'Jewelry material', name: METAL }], price: '0.00', inventoryPolicy: 'CONTINUE', inventoryItem: { tracked: false, requiresShipping: true }, file: media[0], metafields: [mf('weight_g', p.w)] }],
  } }).productSet;
  console.log('created', p.handle, r.product.id); await wait(300);
}
