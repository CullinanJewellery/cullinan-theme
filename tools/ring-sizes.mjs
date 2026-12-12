#!/usr/bin/env node
// Changes the ring sizes of a product (owner, 2026-12-12: men's rings "70 they can start with 55").
// Adds the missing sizes (new variants copy each metal's photo, SKU, "sell when out of stock", not tracked) and
// removes sizes outside the range. Prices: run tools/prices/update-prices.mjs --apply afterwards.
//
//   node tools/ring-sizes.mjs <handle> <from> <to>            shows what would change
//   node tools/ring-sizes.mjs <handle> <from> <to> --apply
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const STORE = '2fp38p-az.myshopify.com';
const TMP = mkdtempSync(join(tmpdir(), 'cj-rs-'));
const [handle, from, to] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const APPLY = process.argv.includes('--apply');

function gql(query, variables = {}) {
  const q = join(TMP, 'q.graphql'), v = join(TMP, 'v.json');
  writeFileSync(q, query); writeFileSync(v, JSON.stringify(variables));
  const args = ['store', 'execute', '--store', STORE, '--query-file', q, '--variable-file', v, '--json', '--no-input'];
  if (/^\s*mutation/.test(query)) args.push('--allow-mutations');
  const out = execFileSync('shopify', args.map((a) => (/\s/.test(a) ? `"${a}"` : a)), { encoding: 'utf8', shell: true, maxBuffer: 64 << 20 });
  const json = JSON.parse(out.slice(out.indexOf('{')));
  if (json.errors || json.error) throw new Error(JSON.stringify(json.errors || json.error));
  return json.data ?? json;
}

const P = `query($q:String!){products(first:1,query:$q){nodes{id title options{id name optionValues{id name}}
  variants(first:250){nodes{id sku media(first:1){nodes{id}} selectedOptions{name value}}}}}}`;
const p = gql(P, { q: `handle:${handle}` }).products.nodes[0];
if (!p) throw new Error('no product ' + handle);
const opt = p.options.find((o) => o.name === 'Ring size');
const want = []; for (let s = +from; s <= +to; s++) want.push(String(s));
const have = opt.optionValues.map((v) => v.name);
const add = want.filter((s) => !have.includes(s));
const del = opt.optionValues.filter((v) => !want.includes(v.name));
console.log(`${p.title}: sizes ${have.join(',')} → ${want[0]}–${want.at(-1)}; add ${add.join(',') || '-'}; remove ${del.map((v) => v.name).join(',') || '-'}`);
if (!APPLY) process.exit(0);

const metalOf = (v) => v.selectedOptions.find((o) => o.name === 'Jewelry material')?.value;
const ref = {};
for (const v of p.variants.nodes) if (!ref[metalOf(v)] && v.media.nodes[0]) ref[metalOf(v)] = { media: v.media.nodes[0].id, sku: v.sku };

const u = gql(`mutation($p:ID!,$o:OptionUpdateInput!,$a:[OptionValueCreateInput!],$d:[ID!]){productOptionUpdate(productId:$p,option:$o,optionValuesToAdd:$a,optionValuesToDelete:$d,variantStrategy:MANAGE){userErrors{field message}}}`,
  { p: p.id, o: { id: opt.id }, a: add.map((name) => ({ name })), d: del.map((v) => v.id) }).productOptionUpdate;
if (u.userErrors.length) throw new Error(JSON.stringify(u.userErrors));

// Shopify sorts new values last; put the sizes back in numeric order.
const now = gql(P, { q: `handle:${handle}` }).products.nodes[0];
const o2 = now.options.find((o) => o.name === 'Ring size');
const r = gql(`mutation($p:ID!,$o:[OptionReorderInput!]!){productOptionsReorder(productId:$p,options:$o){userErrors{message}}}`,
  { p: p.id, o: now.options.map((o) => ({ id: o.id, values: (o.id === o2.id ? [...o.optionValues].sort((a, b) => +a.name - +b.name) : o.optionValues).map((v) => ({ id: v.id })) })) }).productOptionsReorder;
if (r.userErrors.length) throw new Error(JSON.stringify(r.userErrors));

const fresh = now.variants.nodes.filter((v) => add.includes(v.selectedOptions.find((o) => o.name === 'Ring size').value));
const upd = fresh.map((v) => ({ id: v.id, mediaId: ref[metalOf(v)].media, inventoryPolicy: 'CONTINUE',
  inventoryItem: { sku: ref[metalOf(v)].sku || undefined, tracked: false, requiresShipping: true } }));
if (upd.length) {
  const b = gql(`mutation($p:ID!,$v:[ProductVariantsBulkInput!]!){productVariantsBulkUpdate(productId:$p,variants:$v){userErrors{field message}}}`, { p: p.id, v: upd }).productVariantsBulkUpdate;
  if (b.userErrors.length) throw new Error(JSON.stringify(b.userErrors));
}
console.log(`  done: ${fresh.length} variants added, ${del.length} sizes removed`);
