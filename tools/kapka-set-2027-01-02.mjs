#!/usr/bin/env node
// Owner, 2027-01-02: Комплект Капка is the earrings and the pendant; the ring is a piece of its own.
//   node tools/kapka-set-2027-01-02.mjs [--apply]
// Safe to run again. State before: tools/out/kapka/before-2027-01-02.json (owner's computer). Way back: changelog, same day.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const APPLY = process.argv.includes('--apply'), TMP = mkdtempSync(join(tmpdir(), 'cj-kapka-'));
function gql(query, variables = {}) {
  const q = join(TMP, 'q.graphql'), v = join(TMP, 'v.json'); writeFileSync(q, query); writeFileSync(v, JSON.stringify(variables));
  const args = ['store', 'execute', '--store', '2fp38p-az.myshopify.com', '--query-file', q, '--variable-file', v, '--json', '--no-input'];
  if (/^\s*mutation/.test(query)) args.push('--allow-mutations');
  let out; try { out = execFileSync('shopify', args.map((a) => (/\s/.test(a) ? `"${a}"` : a)), { encoding: 'utf8', shell: true, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { throw new Error((e.stdout || '') + (e.stderr || '').slice(0, 900)); }
  const j = JSON.parse(out.slice(out.indexOf('{'))); if (j.errors) throw new Error(JSON.stringify(j.errors)); const d = j.data ?? j;
  for (const r of Object.values(d)) if (r?.userErrors?.length) throw new Error(JSON.stringify(r.userErrors));
  return d;
}
const SET = 'gid://shopify/Collection/738009907540';
const read = () => gql(`{ ring: product(id:"gid://shopify/Product/16009457369428"){id title tags descriptionHtml metafield(namespace:"custom",key:"komplekt"){value} collections(first:50){nodes{id title ruleSet{appliedDisjunctively}}}}
  pendant: product(id:"gid://shopify/Product/16009456877908"){id title descriptionHtml}
  set: collection(id:"${SET}"){id title sortOrder descriptionHtml ruleSet{rules{column relation condition}} products(first:10){nodes{title}}} }`);
const swap = (html, from, to) => (html.includes(from) ? html.replace(from, to) : html);
const d = read(), manual = d.ring.collections.nodes.filter((c) => !c.ruleSet && /^Kомплекти|^Комплекти/.test(c.title));
const ringHtml = swap(d.ring.descriptionHtml, ' Част от комплекта Капка.', ''), pendantHtml = swap(d.pendant.descriptionHtml, 'с обеци и пръстен.', 'с обеци.');
const setHtml = swap(d.set.descriptionHtml, 'пръстен, обеци и висулка', 'обеци и висулка');
writeFileSync('tools/out/kapka/plan.json', JSON.stringify({ before: d, manual: manual.map((c) => c.title), ringHtml, pendantHtml, setHtml }, null, 1));
if (APPLY) {
  gql(`mutation($c:CollectionInput!){collectionUpdate(input:$c){userErrors{field message}}}`, { c: { id: SET, descriptionHtml: setHtml, ruleSet: { appliedDisjunctively: false, rules: [{ column: 'TITLE', relation: 'CONTAINS', condition: 'Капка –' }, { column: 'TYPE', relation: 'NOT_EQUALS', condition: 'Пръстен' }] } } });
  gql(`mutation($p:ProductUpdateInput!){productUpdate(product:$p){userErrors{field message}}}`, { p: { id: d.ring.id, descriptionHtml: ringHtml, tags: d.ring.tags.filter((t) => t !== 'Комплекти') } });
  gql(`mutation($p:ProductUpdateInput!){productUpdate(product:$p){userErrors{field message}}}`, { p: { id: d.pendant.id, descriptionHtml: pendantHtml } });
  if (d.ring.metafield) gql(`mutation($m:[MetafieldIdentifierInput!]!){metafieldsDelete(metafields:$m){userErrors{field message}}}`, { m: [{ ownerId: d.ring.id, namespace: 'custom', key: 'komplekt' }] });
  for (const c of manual) gql(`mutation($c:ID!,$p:[ID!]!){collectionRemoveProducts(id:$c,productIds:$p){userErrors{field message}}}`, { c: c.id, p: [d.ring.id] });
  await new Promise((r) => setTimeout(r, 4000));
  writeFileSync('tools/out/kapka/after-2027-01-02.json', JSON.stringify(read(), null, 1));
}
