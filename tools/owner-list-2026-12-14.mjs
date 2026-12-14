#!/usr/bin/env node
// The owner's list of 2026-12-14, evening (changelog, same day). Each step is safe to run again.
//   node tools/owner-list-2026-12-14.mjs <silvers|golds> [--apply]
//   silvers: the three silvers on the pieces already made in silver that missed one (Дантела, Акант, Вилица)
//   golds:   collections Жълто / Бяло / Розово злато and Розови / Черни камъни
// Way back: delete the added variants, or the five collections, in admin.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const APPLY = process.argv.includes('--apply'), STEP = process.argv[2], TMP = mkdtempSync(join(tmpdir(), 'cj-ol14-'));
function gql(query, variables = {}) {
  const q = join(TMP, 'q.graphql'), v = join(TMP, 'v.json'); writeFileSync(q, query); writeFileSync(v, JSON.stringify(variables));
  const args = ['store', 'execute', '--store', '2fp38p-az.myshopify.com', '--query-file', q, '--variable-file', v, '--json', '--no-input'];
  if (/^\s*mutation/.test(query)) args.push('--allow-mutations');
  let out; try { out = execFileSync('shopify', args.map((a) => (/\s/.test(a) ? `"${a}"` : a)), { encoding: 'utf8', shell: true, maxBuffer: 256 << 20, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { throw new Error((e.stdout || '') + (e.stderr || '').slice(0, 900)); }
  const j = JSON.parse(out.slice(out.indexOf('{'))); if (j.errors) throw new Error(JSON.stringify(j.errors)); const d = j.data ?? j;
  for (const r of Object.values(d)) if (r?.userErrors?.length) throw new Error(JSON.stringify(r.userErrors));
  return d;
}
const SILVERS = ['925 сребро', '925 сребро с родий', '925 сребро с патина'];

if (STEP === 'silvers') {
  // Prices: tools/prices (14K weight × silver rate, rhodium +2,2 €/g, sale −10%). Photos as on every other silver piece:
  // with rhodium the white gold photo, with patina the plain silver one.
  const ADD = [
    { h: 'dantela-grivna', extra: { Големина: 'Голяма' }, add: { '925 сребро с родий': ['224', '248'], '925 сребро с патина': ['189.99', '210'] } },
    { h: 'akant', extra: {}, add: { '925 сребро с родий': ['224', '248'] } },
    { h: 'vilitsa', extra: {}, add: { '925 сребро с патина': ['101', '112'] } },
  ];
  for (const a of ADD) {
    const get = () => gql(`query($h:String!){productByHandle(handle:$h){id title options{id name optionValues{id name}} variants(first:60){nodes{id title sku taxable inventoryPolicy media(first:1){nodes{id}} selectedOptions{name value}}}}}`, { h: a.h }).productByHandle;
    let p = get(); const mat = p.options[0];
    const has = mat.optionValues.map((o) => o.name), plain = p.variants.nodes.find((v) => v.title.startsWith('925 сребро /')), white = p.variants.nodes.find((v) => /бяло злато/.test(v.title));
    const list = Object.entries(a.add).filter(([n]) => !has.includes(n)).map(([n, [price, compareAtPrice]]) => ({
      price, compareAtPrice, taxable: plain.taxable, inventoryPolicy: plain.inventoryPolicy, inventoryItem: { sku: plain.sku, tracked: false },
      mediaId: (n.includes('родий') ? white : plain).media.nodes[0].id,
      optionValues: plain.selectedOptions.map((o) => ({ optionName: o.name, name: o.name === mat.name ? n : o.value })),
    }));
    console.log(p.title, list.map((v) => v.optionValues.map((o) => o.name).join(' / ') + ' €' + v.price));
    if (!APPLY) continue;
    if (list.length) gql(`mutation($p:ID!,$v:[ProductVariantsBulkInput!]!){productVariantsBulkCreate(productId:$p,variants:$v){productVariants{id} userErrors{field message}}}`, { p: p.id, v: list });
    p = get(); const names = p.options[0].optionValues.map((o) => o.name);
    const want = [...SILVERS.filter((s) => names.includes(s)), ...names.filter((n) => !SILVERS.includes(n))];
    gql(`mutation($p:ID!,$o:[OptionReorderInput!]!){productOptionsReorder(productId:$p,options:$o){userErrors{field message}}}`, { p: p.id, o: p.options.map((o, i) => ({ name: o.name, values: (i ? o.optionValues.map((v) => v.name) : want).map((name) => ({ name })) })) });
    console.log(get().variants.nodes.map((v) => v.title).join(' | '));
  }
}

if (STEP === 'golds') {
  const C = [
    { title: 'Жълто злато', handle: 'жълто-злато', has: 'жълто злато', html: '<p>Жълтото злато е <strong>класиката, която носи топлина</strong>. Цветът му стои естествено на кожата, подхожда на всеки повод и остава красив с годините. Изберете го, ако обичате бижута с увереност и традиция.</p><ul><li>Топлина</li><li>Увереност</li><li>Традиция</li></ul>', seo: 'Бижута от жълто злато, изработени на ръка: пръстени, обеци, висулки, гривни и комплекти.' },
    { title: 'Бяло злато', handle: 'бяло-злато', has: 'бяло злато', html: '<p>Бялото злато е <strong>светъл блясък и сдържана елегантност</strong>. Родиевото покритие му придава чист бял цвят, на който камъните изпъкват. Изберете го, ако харесвате изчистения стил, който подхожда и на работа, и на празник.</p><ul><li>Елегантност</li><li>Яснота</li><li>Спокойствие</li></ul>', seo: 'Бижута от бяло злато, изработени на ръка: пръстени, обеци, висулки, гривни и комплекти.' },
    { title: 'Розово злато', handle: 'розово-злато', has: 'розово злато', html: '<p>Розовото злато е <strong>цветът на нежността</strong>. Мекият му оттенък стои близо до тона на кожата и прави бижуто лично и романтично. Изберете го за себе си или за подарък, който казва колко държите на някого.</p><ul><li>Нежност</li><li>Романтика</li><li>Женственост</li></ul>', seo: 'Бижута от розово злато, изработени на ръка: пръстени, обеци, висулки, гривни и комплекти.' },
    { title: 'Розови камъни', handle: 'розови-камъни', has: 'розов цирконий', html: '<p>Розовият камък е <strong>знак за нежност и внимание</strong>. Носи се лесно всеки ден и е подарък, с който показвате обич. Бижутата тук са с розов цирконий.</p><ul><li>Нежност</li><li>Обич</li><li>Радост</li></ul>', seo: 'Златни бижута с розов цирконий, изработени на ръка.' },
    { title: 'Черни камъни', handle: 'черни-камъни', has: 'черен цирконий', html: '<p>Черният камък е <strong>знак за сила и характер</strong>. Стои изразително до златото и подхожда на всяко облекло. Бижутата тук са с черен цирконий.</p><ul><li>Сила</li><li>Характер</li><li>Стил</li></ul>', seo: 'Златни бижута с черен цирконий, изработени на ръка.' },
  ];
  for (const c of C) {
    const q = () => gql(`query($q:String!){collections(first:5,query:$q){nodes{id handle title productsCount{count}}}}`, { q: `title:"${c.title}"` }).collections.nodes.find((x) => x.handle === c.handle);
    const old = q(); console.log(c.title, old ? `exists, ${old.productsCount.count} pieces` : 'new');
    if (!APPLY) continue;
    const i = { title: c.title, handle: c.handle, descriptionHtml: c.html, sortOrder: 'CREATED_DESC', seo: { title: `${c.title} | Cullinan Jewellery`, description: c.seo }, ruleSet: { appliedDisjunctively: false, rules: [{ column: 'VARIANT_TITLE', relation: 'CONTAINS', condition: c.has }] } };
    if (old) gql(`mutation($i:CollectionInput!){collectionUpdate(input:$i){collection{id} userErrors{field message}}}`, { i: { ...i, id: old.id } });
    else gql(`mutation($i:CollectionInput!){collectionCreate(input:$i){collection{id} userErrors{field message}}}`, { i });
  }
}
