#!/usr/bin/env node
// Which chain each pendant and cross suggests on its page (2026-12-19, owner: "put one variant for chain supposed on
// the weight of the jewelry do reaserch"). Writes the product metafield custom.verizhka (a product reference), read by
// snippets/cj-set-picker.liquid. Rule (docs/changelog.md 2026-12-19): the chain weighs at least about as much as the
// pendant; a box chain is stronger than a cable one of the same weight; curb with a lobster clasp for the heavy ones.
//   up to 1.35 g  verizhka-2 (1.35 g long box)      1.36-1.5 g  verizhka-1 (1.5 g cable)
//   1.51-2.99 g   verizhka-4 (1.5 g box)            3-10 g      verizhka-3 (5 g curb)      over 10 g  none
// Weight: the heaviest of the gold variants' custom.weight_g, else of the piece's rows in tools/prices/weights.csv.
// A chain already chosen (by hand in admin too) is kept; --redo chooses all again.
//   node tools/assign-chains.mjs [--apply] [--redo]
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const APPLY = process.argv.includes('--apply'), REDO = process.argv.includes('--redo');
const HERE = dirname(fileURLToPath(import.meta.url));
const TMP = mkdtempSync(join(tmpdir(), 'cj-chains-'));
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
const num = (s) => Number(String(s).trim().replace(',', '.'));
const chainFor = (g) => (g <= 1.35 ? 'verizhka-2' : g <= 1.5 ? 'verizhka-1' : g < 3 ? 'verizhka-4' : g <= 10 ? 'verizhka-3' : null);

const table = {};
for (const line of readFileSync(join(HERE, 'prices/weights.csv'), 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).slice(1)) {
  const c = line.split(';');
  if (c[3]?.trim()) (table[c[0].trim()] ??= []).push(num(c[3]));
}
const d = gql(`{products(first:150,query:"product_type:Висулка OR product_type:Кръст OR product_type:Верижка"){nodes{id handle title productType
  chain:metafield(namespace:"custom",key:"verizhka"){value} variants(first:40){nodes{metafield(namespace:"custom",key:"weight_g"){value}}}}}
  metafieldDefinitions(first:1,ownerType:PRODUCT,namespace:"custom",key:"verizhka"){nodes{id}}}`);
const all = d.products.nodes;
const id = Object.fromEntries(all.filter((p) => p.productType === 'Верижка').map((p) => [p.handle, p.id]));
const name = Object.fromEntries(Object.entries(id).map(([h, i]) => [i, h]));
const sets = [];
const rows = all.filter((p) => p.productType !== 'Верижка').map((p) => {
  let w = p.variants.nodes.map((v) => num(v.metafield?.value ?? '')).filter((x) => x > 0);
  if (!w.length) w = table[p.title] ?? [];
  const g = w.length ? Math.max(...w) : null;
  const pick = g ? chainFor(g) : null;
  const kept = p.chain?.value && !REDO;
  if (pick && !kept) sets.push({ ownerId: p.id, namespace: 'custom', key: 'verizhka', type: 'product_reference', value: id[pick] });
  return { g, title: p.title, to: kept ? name[p.chain.value] + ' (kept)' : pick ?? (g ? 'none, too heavy' : 'none, no weight') };
});
rows.sort((a, b) => a.g - b.g).forEach((r) => console.log(`${r.g ?? '?'} g\t${r.title}\t${r.to}`));
console.log(`${sets.length} to write`);
if (!APPLY) process.exit();
if (!d.metafieldDefinitions.nodes.length) {
  gql('mutation($d:MetafieldDefinitionInput!){metafieldDefinitionCreate(definition:$d){createdDefinition{id} userErrors{message}}}', { d: {
    name: 'Подходяща верижка', namespace: 'custom', key: 'verizhka', ownerType: 'PRODUCT', type: 'product_reference', pin: true,
    description: 'Верижката, която страницата на висулката предлага. Празно: не се показва.' } });
}
for (let i = 0; i < sets.length; i += 25) gql('mutation($m:[MetafieldsSetInput!]!){metafieldsSet(metafields:$m){userErrors{message}}}', { m: sets.slice(i, i + 25) });
console.log('written');
