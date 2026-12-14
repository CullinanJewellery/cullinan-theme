#!/usr/bin/env node
// The owner's list of 2026-12-13 (changelog, same day): photos, silver first, Листопад's main photo, the earrings of
// Лазур and Зора in one product, silver for Лъвско сърце, descriptions. Each step is safe to run again.
//   NODE_PATH=<node_modules with sharp> node tools/owner-list-2026-12-13.mjs <step> [--apply]
//   steps: photos lotos silver-first listopad listopad-stones merge lion lion-silvers descriptions
// Way back: tools/out/products-before-silver-first-2026-12-13.json; deleted photos are kept in tools/out/owner-list/old.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdtempSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const HERE = dirname(fileURLToPath(import.meta.url));
const APPLY = process.argv.includes('--apply');
const STEP = process.argv[2];
const B = 'C:/Users/Nitro V/Pictures/PicturesForWebFaceInstagram/pictures for the website/';
const TMP = mkdtempSync(join(tmpdir(), 'cj-ol-'));
const OUT = join(HERE, 'out', 'owner-list'); mkdirSync(join(OUT, 'old'), { recursive: true });
const DONE = join(OUT, 'done.json');
const done = existsSync(DONE) ? JSON.parse(readFileSync(DONE, 'utf8')) : {};
const mark = (k, v = true) => { done[k] = v; writeFileSync(DONE, JSON.stringify(done, null, 1)); };

export function gql(query, variables = {}) {
  const q = join(TMP, 'q.graphql'), v = join(TMP, 'v.json');
  writeFileSync(q, query); writeFileSync(v, JSON.stringify(variables));
  const args = ['store', 'execute', '--store', '2fp38p-az.myshopify.com', '--query-file', q, '--variable-file', v, '--json', '--no-input'];
  if (/^\s*mutation/.test(query)) args.push('--allow-mutations');
  for (let t = 0; ; t++) {
    try {
      const out = execFileSync('shopify', args.map((a) => (/\s/.test(a) ? `"${a}"` : a)), { encoding: 'utf8', shell: true, maxBuffer: 256 << 20, stdio: ['ignore', 'pipe', 'pipe'] });
      const j = JSON.parse(out.slice(out.indexOf('{')));
      if (j.errors || j.error) throw new Error(JSON.stringify(j.errors || j.error));
      const d = j.data ?? j;
      for (const r of Object.values(d)) for (const k of ['userErrors', 'mediaUserErrors']) if (r?.[k]?.length) throw new Error(JSON.stringify(r[k]));
      return d;
    } catch (e) {
      if (t >= 3 || !/THROTTLED|ETIMEDOUT|ECONNRESET|50[23]|fetch failed/i.test(String(e) + (e.stdout || '') + (e.stderr || ''))) throw new Error(String(e).slice(0, 500) + (e.stdout || '').slice(0, 900));
    }
  }
}
export function product(handle) {
  let after = null, p = null; const vs = [];
  do {
    const d = gql(`query($h:String!,$a:String){productByHandle(handle:$h){id title handle tags status options{id name position optionValues{id name}}
      media(first:250){nodes{id alt status ... on MediaImage{image{url}}}}
      variants(first:250,after:$a){pageInfo{hasNextPage endCursor} nodes{id title sku price compareAtPrice media(first:1){nodes{id}} selectedOptions{name value}}}}}`, { h: handle, a: after }).productByHandle;
    if (!d) return null;
    p ??= d; vs.push(...d.variants.nodes);
    after = d.variants.pageInfo.hasNextPage ? d.variants.pageInfo.endCursor : null;
  } while (after);
  p.variants = vs; return p;
}
const fileOf = (m) => (m.image ? basename(new URL(m.image.url).pathname).replace(/\.[a-z]+$/i, '').replace(/_[0-9a-f-]{36}$/i, '') : '');
const opt = (v, re) => v.selectedOptions.find((o) => re.test(o.name))?.value || '';
const metal = (v) => opt(v, /material|материал/i);
const stone = (v) => opt(v, /^камък|^камъни/i);

async function staged(src, name) {
  const sharp = require('sharp');
  const buf = await sharp(src).rotate().resize(2048, 2048, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fbfbfd' })
    .jpeg({ quality: 92, chromaSubsampling: '4:4:4', mozjpeg: true }).withMetadata({ icc: 'srgb' }).toBuffer();
  const t = gql(`mutation($i:[StagedUploadInput!]!){stagedUploadsCreate(input:$i){stagedTargets{url resourceUrl parameters{name value}} userErrors{message}}}`,
    { i: [{ resource: 'IMAGE', filename: name, mimeType: 'image/jpeg', httpMethod: 'POST' }] }).stagedUploadsCreate.stagedTargets[0];
  const form = new FormData();
  for (const { name: k, value } of t.parameters) form.append(k, value);
  form.append('file', new Blob([buf], { type: 'image/jpeg' }), name);
  const r = await fetch(t.url, { method: 'POST', body: form });
  if (!r.ok) throw new Error(`upload ${name}: ${r.status}`);
  return t.resourceUrl;
}
async function addMedia(pid, url, alt) {
  const id = gql(`mutation($p:ID!,$m:[CreateMediaInput!]!){productCreateMedia(productId:$p,media:$m){media{id} mediaUserErrors{field message}}}`,
    { p: pid, m: [{ originalSource: url, alt, mediaContentType: 'IMAGE' }] }).productCreateMedia.media[0].id;
  for (let i = 0; ; i++) {
    const st = gql(`query($i:ID!){node(id:$i){... on MediaImage{status}}}`, { i: id }).node?.status;
    if (st === 'READY') return id;
    if (st === 'FAILED' || i > 25) throw new Error('photo not ready: ' + st);
    await new Promise((r) => setTimeout(r, 1500));
  }
}
const setVariants = (pid, list) => { for (let i = 0; i < list.length; i += 200) gql(`mutation($p:ID!,$v:[ProductVariantsBulkInput!]!){productVariantsBulkUpdate(productId:$p,variants:$v){userErrors{field message}}}`, { p: pid, v: list.slice(i, i + 200) }); };
function order(p, ids) { // ids = the whole wanted order
  const moves = ids.map((id, i) => ({ id, newPosition: String(i) }));
  for (let i = 0; i < moves.length; i += 250) gql(`mutation($p:ID!,$m:[MoveInput!]!){productReorderMedia(id:$p,moves:$m){job{id} mediaUserErrors{message}}}`, { p: p.id, m: moves.slice(i, i + 250) });
}
async function removeMedia(p, m) {
  const r = await fetch(m.image.url); if (!r.ok) throw new Error('cannot save old photo');
  writeFileSync(join(OUT, 'old', basename(new URL(m.image.url).pathname)), Buffer.from(await r.arrayBuffer()));
  gql(`mutation($p:ID!,$m:[ID!]!){productDeleteMedia(productId:$p,mediaIds:$m){deletedMediaIds mediaUserErrors{message}}}`, { p: p.id, m: [m.id] });
}
async function replacePhoto(handle, stem, src) {
  const key = `${handle}/${stem}`; if (done[key]) return;
  if (!existsSync(src)) throw new Error('no file ' + src);
  const p = product(handle); const at = p.media.nodes.findIndex((m) => fileOf(m) === stem);
  if (at < 0) throw new Error('no photo ' + key);
  const old = p.media.nodes[at]; console.log('  replace', key, `(${p.variants.filter((v) => v.media.nodes[0]?.id === old.id).length} variants)`);
  if (!APPLY) return;
  const id = await addMedia(p.id, await staged(src, stem + '.jpg'), old.alt);
  setVariants(p.id, p.variants.filter((v) => v.media.nodes[0]?.id === old.id).map((v) => ({ id: v.id, mediaId: id })));
  gql(`mutation($p:ID!,$m:[MoveInput!]!){productReorderMedia(id:$p,moves:$m){mediaUserErrors{message}}}`, { p: p.id, m: [{ id, newPosition: String(at) }] });
  if (product(handle).variants.some((v) => v.media.nodes[0]?.id === old.id)) throw new Error('variants still on the old photo');
  await removeMedia(p, old); mark(key, id);
}
async function newPhoto(handle, stem, src, alt, at, pick) {
  const key = `${handle}/${stem}`; if (done[key]) return;
  if (!existsSync(src)) throw new Error('no file ' + src);
  const p = product(handle); const vs = pick ? p.variants.filter(pick) : [];
  console.log('  new', key, `alt ${alt}, place ${at + 1}, ${vs.length} variants`);
  if (!APPLY) return;
  const id = await addMedia(p.id, await staged(src, stem + '.jpg'), alt);
  if (vs.length) setVariants(p.id, vs.map((v) => ({ id: v.id, mediaId: id })));
  gql(`mutation($p:ID!,$m:[MoveInput!]!){productReorderMedia(id:$p,moves:$m){mediaUserErrors{message}}}`, { p: p.id, m: [{ id, newPosition: String(at) }] });
  mark(key, id);
}
const M = [['жълто', 'zhalto'], ['бяло', 'byalo'], ['розово', 'rozovo']];
const S = [['червен', 'cherven'], ['зелен', 'zelen'], ['син', 'sin'], ['розов', 'rozov'], ['черен', 'cheren']];

const steps = {
  async photos() {
    let d = B + '50 Пръстен две халки - номер предстои/';
    for (const [i, [m, l]] of M.entries()) await newPhoto('blizost', `50-prasten-dve-halki-${l}-01`, `${d}${m} злато/01 основна снимка - ${m} злато.png`, `14К ${m} злато`, i, (v) => stone(v) === 'Бял цирконий' && metal(v) === `14К ${m} злато`);
    for (const [s, sl] of S) for (const [m, l] of M) await replacePhoto('blizost', `50-prasten-dve-halki-${sl}-tsirkoniy-${l}-01`, `${d}${m} злато/01 основна снимка - ${s} цирконий - ${m} злато.png`);
    d = B + '21 Комплект с кръгове - номер предстои/Обеци/';
    const two = (m) => (m === 'бяло' ? 'бяло злато' : `${m} и бяло злато`);
    for (const [m, l] of M) await replacePhoto('orbita-obetsi', `21-komplekt-s-kragove-obetsi-${m === 'бяло' ? 'byalo' : l + '-byalo'}-01`, `${d}${two(m)}/01 основна снимка - ${two(m)}.png`);
    for (const [s, sl] of S) for (const [m, l] of M) await replacePhoto('orbita-obetsi', `21-komplekt-s-kragove-obetsi-${sl}-tsirkoniy-${l}-01`, `${d}${two(m)}/01 основна снимка - ${s} цирконий - ${two(m)}.png`);
    await replacePhoto('eho', '45-prasten-s-kragove-zhalto-03-noseno', B + '45 Пръстен с кръгове - номер предстои/жълто злато/03 на ръка - жълто злато.png');
    for (const [h, f, n] of [['eho', '45 Пръстен с кръгове', '45-prasten-s-kragove'], ['gratsiya', '47 Пръстен с овален камък', '47-prasten-s-ovalen-kamak'], ['morska-zvezda', '48 Пръстен морска звезда', '48-prasten-morska-zvezda']])
      for (const [i, [m, l]] of M.slice(1).entries()) await newPhoto(h, `${n}-${l}-03-noseno`, `${B}${f} - номер предстои/${m} злато/03 на ръка - ${m} злато.png`, `14К ${m} злато`, 4 + i);
    d = B + '20 Ажурна гривна - номер предстои/';
    await newPhoto('dantela-grivna', '20-azhurna-grivna-srebro-01', d + 'сребро/01 основна снимка - сребро.png', '925 сребро', 0, (v) => metal(v) === '925 сребро');
    await newPhoto('dantela-grivna', '20-azhurna-grivna-srebro-02', d + 'сребро/02 отгоре - сребро.png', '925 сребро', 1);
    await newPhoto('dantela-grivna', '20-azhurna-grivna-srebro-03-noseno', d + 'сребро/03 на китката - сребро.png', '925 сребро', 2);
    for (const [m, l] of M.slice(1)) await newPhoto('dantela-grivna', `20-azhurna-grivna-${l}-03-noseno`, `${d}${m} злато/03 на китката - ${m} злато.png`, `14К ${m} злато`, 99);
  },
  // 2026-12-14: Лотос had only its worn photo and the coloured stones; its white gold photos lost a pale yellow spot.
  async lotos() {
    const d = B + '49 Пръстен цвете с два камъка - номер предстои/';
    for (const [i, [m, l]] of M.entries()) await newPhoto('lotos', `49-prasten-tsvete-s-dva-kamaka-${l}-01`, `${d}${m} злато/01 основна снимка - ${m} злато.png`, `14К ${m} злато`, i, (v) => stone(v) === 'Бял цирконий' && metal(v) === `14К ${m} злато`);
    for (const [s, sl] of S) await replacePhoto('lotos', `49-prasten-tsvete-s-dva-kamaka-${sl}-tsirkoniy-byalo-01`, `${d}бяло злато/01 основна снимка - ${s} цирконий - бяло злато.png`);
  },
  async 'silver-first'() {
    for (const [h, first] of [['akant', '925 сребро'], ['vetrilo-visulka', '925 сребро с патина'], ['vetrilo-prasten', '925 сребро с патина'], ['vetrilo-obetsi', '925 сребро с патина'], ['valna', '925 сребро с патина'], ['dantela-grivna', '925 сребро'], ['lavsko-sartse', '925 сребро']]) {
      let p = product(h); const mo = p.options.find((o) => /material/i.test(o.name));
      if (!mo.optionValues.some((v) => v.name === first)) { console.log(h, 'has no', first); continue; }
      const rank = (n) => (n === first ? 0 : /сребро/.test(n) ? 1 : 2);
      const sorted = (vals) => [...vals].map((v, i) => [v, i]).sort((a, b) => rank(a[0].name) - rank(b[0].name) || a[1] - b[1]).map(([v]) => ({ name: v.name }));
      const opts = p.options.map((o) => (/material/i.test(o.name) || o.name === 'Color' ? { name: o.name, values: sorted(o.optionValues) } : { name: o.name }));
      console.log(h, opts.filter((o) => o.values).map((o) => o.values.map((v) => v.name).join(', ')).join(' | '));
      const silver = (m) => (m.alt === first ? 0 : /сребро/i.test(m.alt || '') ? 1 : 2);
      const ids = p.media.nodes.map((m, i) => [m, i]).sort((a, b) => silver(a[0]) - silver(b[0]) || a[1] - b[1]).map(([m]) => m.id);
      if (!APPLY) continue;
      gql(`mutation($p:ID!,$o:[OptionReorderInput!]!){productOptionsReorder(productId:$p,options:$o){userErrors{field message}}}`, { p: p.id, o: opts });
      order(p, ids);
      await new Promise((r) => setTimeout(r, 2500));
      p = product(h); console.log('   first now:', p.variants[0].title, p.variants[0].price, '| photo', fileOf(p.media.nodes[0]), '| variant photo', p.variants[0].media.nodes[0] ? fileOf(p.media.nodes.find((m) => m.id === p.variants[0].media.nodes[0].id)) : 'none');
    }
  },
  async listopad() {
    const p = product('listopad-prasten'); const by = (s) => p.media.nodes.find((m) => fileOf(m) === s);
    const list = [], front = [];
    for (const [m, l] of M) { const st = by(`16-komplekt-s-lista-prasten-${l}-02`); front.push(st.id); for (const v of p.variants) if (stone(v) === 'Бял цирконий' && metal(v) === `14К ${m} злато`) list.push({ id: v.id, mediaId: st.id }); }
    console.log('standing first;', list.length, 'variants');
    if (!APPLY) return;
    setVariants(p.id, list); order(p, [...front, ...p.media.nodes.map((m) => m.id).filter((i) => !front.includes(i))]);
  },
  // 2026-12-14 (owner: "Yes, upload them"): the standing photo in five stone colours takes the coloured variants. The yellow
  // and rose lying ones stay as a second view, marked „metal, stone“ (cj-metal-photo.liquid); white gold's are removed (the
  // left leaf's stone sits too far right), copies in out/owner-list/old. Before: out/listopad-prasten-before-2026-12-14.json.
  async 'listopad-stones'() {
    const h = 'listopad-prasten', d = B + '16 Комплект с листа - номер предстои/Пръстен/', bak = join(HERE, 'out', 'listopad-prasten-before-2026-12-14.json');
    if (!existsSync(bak)) writeFileSync(bak, JSON.stringify(product(h), null, 1));
    for (const [s, sl] of S) for (const [m, l] of M) {
      const lying = `16-komplekt-s-lista-prasten-${sl}-tsirkoniy-${l}-01`, st = `16-komplekt-s-lista-prasten-${sl}-tsirkoniy-${l}-02`, mt = `14К ${m} злато`;
      const at = product(h).media.nodes.findIndex((x) => fileOf(x) === lying);
      await newPhoto(h, st, `${d}${m} злато/02 отгоре - ${s} цирконий - ${m} злато.png`, mt, at, (v) => stone(v).toLowerCase() === `${s} цирконий` && metal(v) === mt);
      if (!APPLY || at < 0) continue;
      const p = product(h), o = p.media.nodes.find((x) => fileOf(x) === lying);
      if (p.variants.some((v) => v.media.nodes[0]?.id === o.id)) throw new Error('variants still on ' + lying);
      if (m === 'бяло') await removeMedia(p, o);
      else gql(`mutation($p:ID!,$m:[UpdateMediaInput!]!){productUpdateMedia(productId:$p,media:$m){media{id alt} mediaUserErrors{field message}}}`, { p: p.id, m: [{ id: o.id, alt: `${mt}, ${s} цирконий` }] });
    }
    const p = product(h); p.media.nodes.forEach((m, i) => console.log(i, fileOf(m), '|', m.alt, '|', [...new Set(p.variants.filter((v) => v.media.nodes[0]?.id === m.id).map((v) => stone(v) + ' ' + metal(v)))].join(';'), p.variants.filter((v) => v.media.nodes[0]?.id === m.id).length));
  },
  // 2026-12-14 (owner: "a bug ... one with the chosen stone and one with the white zircons"): the lying photos with white
  // stones were marked with the metal only, so they stood beside every stone colour. Way back: alt „14К … злато“.
  'listopad-white'() {
    const p = product('listopad-prasten');
    for (const [m, l] of M) {
      const o = p.media.nodes.find((x) => fileOf(x) === `16-komplekt-s-lista-prasten-${l}-01`), alt = `14К ${m} злато, бял цирконий`;
      if (!o) throw new Error('no lying photo ' + l);
      if (p.variants.some((v) => v.media.nodes[0]?.id === o.id)) throw new Error('variants on it ' + l);
      console.log(fileOf(o), '|', o.alt, '->', alt);
      if (APPLY && o.alt !== alt) gql(`mutation($p:ID!,$m:[UpdateMediaInput!]!){productUpdateMedia(productId:$p,media:$m){media{id alt} mediaUserErrors{field message}}}`, { p: p.id, m: [{ id: o.id, alt }] });
    }
  },
  // The earrings of Лазур and Зора are one model (owner). Зора's product stays (it has the review), takes Лазур's name,
  // photos, address and collections; Лазур's old product becomes a draft.
  async merge() {
    const old = product('lazur-obetsi'); let z = product('zora-obetsi');
    if (!z) { console.log('already merged'); return; }
    const meta = gql(`query($a:ID!,$b:ID!){a:product(id:$a){tags collections(first:60){nodes{id title ruleSet{appliedDisjunctively}}}} b:product(id:$b){tags collections(first:60){nodes{id title}}}}`, { a: old.id, b: z.id });
    const inB = new Set(meta.b.collections.nodes.map((c) => c.id));
    const join_ = meta.a.collections.nodes.filter((c) => !c.ruleSet && !inB.has(c.id));
    const tags = [...new Set([...meta.a.tags, ...meta.b.tags, 'Комплект Зора'])];
    console.log('join', join_.map((c) => c.title).join(', '), '| tags', tags.join(', '));
    if (!APPLY) return;
    if (!z.options.some((o) => o.name === 'Камък')) {
      gql(`mutation($p:ID!,$o:[OptionCreateInput!]!){productOptionsCreate(productId:$p,options:$o,variantStrategy:CREATE){userErrors{field message code}}}`, { p: z.id, o: [{ name: 'Камък', position: 1, values: [{ name: 'Розова капка' }, { name: 'Синя капка' }] }] });
      gql(`mutation($p:ID!,$o:[OptionReorderInput!]!){productOptionsReorder(productId:$p,options:$o){userErrors{field message}}}`, { p: z.id, o: [{ name: 'Камък', values: [{ name: 'Синя капка' }, { name: 'Розова капка' }] }, { name: 'Jewelry material' }, { name: 'Color' }] });
    }
    z = product('zora-obetsi');
    const ids = [];
    for (const m of old.media.nodes) {
      const stem = fileOf(m), key = 'merge/' + stem;
      if (!done[key]) mark(key, await addMedia(z.id, m.image.url.replace(/\?.*/, ''), m.alt));
      ids.push(done[key]); console.log('  ', stem);
    }
    z = product('zora-obetsi');
    const main = Object.fromEntries(old.media.nodes.slice(0, 3).map((m, i) => [m.alt, ids[i]]));
    const pink = z.variants.filter((v) => stone(v) === 'Розова капка')[0];
    setVariants(z.id, z.variants.filter((v) => stone(v) === 'Синя капка').map((v) => ({ id: v.id, mediaId: main[metal(v)], price: pink.price, compareAtPrice: pink.compareAtPrice, inventoryPolicy: 'CONTINUE', inventoryItem: { tracked: false, requiresShipping: true, sku: pink.sku } })));
    order(z, [...ids, ...z.media.nodes.map((m) => m.id).filter((i) => !ids.includes(i))]);
    gql(`mutation($p:ProductUpdateInput!){productUpdate(product:$p){userErrors{field message}}}`, { p: { id: old.id, handle: 'lazur-obetsi-stara', status: 'DRAFT', title: 'Лазур – обеци (стара, събрана в новата)' } });
    gql(`mutation($p:ProductUpdateInput!){productUpdate(product:$p){userErrors{field message}}}`, { p: { id: z.id, handle: 'lazur-obetsi', title: 'Лазур – обеци', tags, collectionsToJoin: join_.map((c) => c.id),
      metafields: [{ namespace: 'custom', key: 'komplekt', value: 'gid://shopify/Collection/739349954900' }, { namespace: 'custom', key: 'stone_colours', value: '["Цветен цирконий","Син цирконий","Розов цирконий"]' }],
      descriptionHtml: '<p>Капка и десет малки цветни камъка на всяка обеца, събрани като букет. Изберете синя капка, за комплекта с пръстена Лазур, или розова – за пръстена Зора.</p>\n<p><strong>Детайли</strong></p>\n<ul>\n<li>Злато 14К (585), с проба</li>\n<li>Камъни: по 11 циркония на обеца – синя или розова капка и цветни камъни</li>\n<li>Закопчаване: щифт с пеперуда</li>\n<li>Изработени на ръка в нашето ателие</li>\n<li>Пристига в кутия, с индивидуален сертификат</li>\n</ul>' } });
    gql(`mutation($c:CollectionInput!){collectionUpdate(input:$c){userErrors{field message}}}`, { c: { id: 'gid://shopify/Collection/739350053204', ruleSet: { appliedDisjunctively: true, rules: [{ column: 'TITLE', relation: 'CONTAINS', condition: 'Зора –' }, { column: 'TAG', relation: 'EQUALS', condition: 'Комплект Зора' }] } } });
  },
  // Silver for Лъвско сърце. Shopify holds 2048 variants in a product; the gold has 1728, so the silver has all 16
  // sizes in 20 of the 36 stone pairs (the rest by request).
  async lion() {
    const h = 'lavsko-sartse'; let p = product(h); const so = p.options.find((o) => /камъни/i.test(o.name)), ro = p.options.find((o) => /size/i.test(o.name)), mo = p.options.find((o) => /material/i.test(o.name));
    const E = ['червени', 'бели', 'зелени', 'сини', 'розови', 'черни'], K = { червени: 'червен', бели: 'бял', зелени: 'зелен', сини: 'син', розови: 'розов', черни: 'черен' };
    const pairs = new Set();
    for (const e of E) { pairs.add(`Очи ${e}, камък бял`); pairs.add(`Очи ${e}, камък черен`); pairs.add(`Очи ${e}, камък ${K[e]}`); pairs.add(`Очи бели, камък ${K[e]}`); }
    const want = so.optionValues.map((v) => v.name).filter((n) => pairs.has(n));
    const full = Math.ceil(9 * 12.1), sale = 99.99;
    const have = new Set(p.variants.filter((v) => metal(v) === '925 сребро').map((v) => opt(v, /size/i) + '|' + stone(v)));
    const photo = {}; let sku = '';
    for (const v of p.variants) if (metal(v) === '14К бяло злато') { photo[stone(v)] ??= v.media.nodes[0]?.id; sku ||= v.sku; }
    const list = []; for (const r of ro.optionValues) for (const s of want) if (!have.has(r.name + '|' + s)) list.push({ optionValues: [{ optionId: ro.id, name: r.name }, { optionId: so.id, name: s }, { optionId: mo.id, name: '925 сребро' }], price: String(sale), compareAtPrice: String(full), mediaId: photo[s], inventoryPolicy: 'CONTINUE', inventoryItem: { tracked: false, requiresShipping: true, sku } });
    console.log(want.length, 'pairs', want.join(' · ')); console.log(list.length, 'new variants, sku', sku, '; total', p.variants.length + list.length);
    if (!APPLY) return;
    for (let i = 0; i < list.length; i += 100) { gql(`mutation($p:ID!,$v:[ProductVariantsBulkInput!]!){productVariantsBulkCreate(productId:$p,variants:$v,strategy:DEFAULT){userErrors{field message}}}`, { p: p.id, v: list.slice(i, i + 100) }); console.log('  ', i + 100); }
    const d = B + '46 Пръстен лъв - номер предстои/бяло злато/';
    const def = so.optionValues[0].name;
    await newPhoto(h, '46-prasten-lav-srebro-01', d + '01 основна снимка - бяло злато.png', '925 сребро', 0, (v) => metal(v) === '925 сребро' && stone(v) === def);
    await newPhoto(h, '46-prasten-lav-srebro-03-noseno', d + '03 на ръка - бяло злато.png', '925 сребро', 1);
  },
  // 2026-12-14 (owner: the silver with rhodium and with patina too). The size leaves the variants (product metafield
  // custom.ring_sizes, snippets/cj-order-sizes.liquid), so all 36 stone pairs fit in all six metals: 216 variants.
  async 'lion-silvers'() {
    const h = 'lavsko-sartse'; let p = product(h); const ro = p.options.find((o) => /size/i.test(o.name));
    const back = join(OUT, 'lavsko-sartse-before-2026-12-14.json');
    if (ro) {
      if (!existsSync(back)) writeFileSync(back, JSON.stringify(p));
      const sizes = ro.optionValues.map((v) => v.name); console.log('sizes to the metafield:', sizes.join(' '), '; option', ro.name, 'removed from', p.variants.length, 'variants');
      if (APPLY) {
        gql(`mutation($m:[MetafieldsSetInput!]!){metafieldsSet(metafields:$m){userErrors{field message}}}`, { m: [{ ownerId: p.id, namespace: 'custom', key: 'ring_sizes', type: 'list.single_line_text_field', value: JSON.stringify(sizes) }] });
        gql(`mutation($p:ID!,$o:[ID!]!){productOptionsDelete(productId:$p,options:$o,strategy:POSITION){deletedOptionsIds userErrors{field message}}}`, { p: p.id, o: [ro.id] });
        p = product(h); console.log('variants now', p.variants.length);
      }
    }
    const so = p.options.find((o) => /камъни/i.test(o.name)), mo = p.options.find((o) => /material/i.test(o.name));
    const KIND = { '925 сребро': 12.1, '925 сребро с родий': 14.3, '925 сребро с патина': 12.1 };
    const price = (rate) => { const full = Math.ceil(9 * rate), s = Math.ceil(Math.round(full * 90) / 100); return { compareAtPrice: String(full), price: s % 10 >= 8 ? (s - (s % 10) + 9.99).toFixed(2) : String(s) }; };
    const photo = {}; let sku = '';
    for (const v of p.variants) if (metal(v) === '14К бяло злато') { photo[stone(v)] ??= v.media.nodes[0]?.id; sku ||= v.sku; }
    const plain = p.media.nodes.find((m) => fileOf(m) === '46-prasten-lav-srebro-01'); photo[so.optionValues[0].name] = plain.id;
    const have = new Set(p.variants.map((v) => metal(v) + '|' + stone(v))), list = [];
    for (const k of Object.keys(KIND)) for (const s of so.optionValues) if (!have.has(k + '|' + s.name)) list.push({ optionValues: [{ optionId: so.id, name: s.name }, { optionId: mo.id, name: k }], ...price(KIND[k]), mediaId: photo[s.name], inventoryPolicy: 'CONTINUE', inventoryItem: { tracked: false, requiresShipping: true, sku } });
    console.log(list.length, 'new variants', Object.keys(KIND).map((k) => k + ' ' + JSON.stringify(price(KIND[k]))).join(' | '), '; without photo', list.filter((v) => !v.mediaId).length);
    if (!APPLY) return;
    for (let i = 0; i < list.length; i += 100) gql(`mutation($p:ID!,$v:[ProductVariantsBulkInput!]!){productVariantsBulkCreate(productId:$p,variants:$v,strategy:DEFAULT){userErrors{field message}}}`, { p: p.id, v: list.slice(i, i + 100) });
    gql(`mutation($p:ID!,$o:[OptionReorderInput!]!){productOptionsReorder(productId:$p,options:$o){userErrors{field message}}}`, { p: p.id, o: [{ name: so.name }, { name: mo.name, values: [...Object.keys(KIND), '14К жълто злато', '14К бяло злато', '14К розово злато'].map((name) => ({ name })) }] });
  },
  async descriptions() {
    const st = (l, words) => `<p>${l}<br>• ${words.join('<br>• ')}</p>`;
    const saph = 'Моделите тук са със сини цирконии, а с истински сапфир ги изработваме по поръчка, с цена по запитване.';
    const one = (l) => `<p>${l}</p>`;
    const T = {
      'frontpage': one('Подбрани <strong>златни бижута, изработени на ръка</strong> в нашето ателие.'),
      'оникс': st('Ониксът е <strong>камъкът на силата и спокойствието</strong>. Дълбокото му черно стои еднакво добре със злато и сребро, на жена и на мъж.', ['Сила', 'Спокойствие', 'Увереност']),
      'опал': st('Опалът е <strong>камъкът, в който цветовете се сменят</strong> с всяко движение. Затова няма два еднакви.', ['Нежност', 'Въображение', 'Надежда']),
      'топаз': st('Топазът е <strong>камък на топлината и приятелството</strong>. Чист и ярък, той е красив подарък за човек, на когото държите.', ['Приятелство', 'Топлина', 'Радост']),
      'цитрин': st('Цитринът е <strong>камъкът на слънцето</strong>. Медено жълтото му е най-топло, когато е в злато.', ['Радост', 'Светлина', 'Успех']),
      'пръстени-с-оникс': st('Пръстенът с оникс е <strong>изчистен и силен</strong>. Черният камък в злато или сребро подхожда и на жена, и на мъж.', ['Сила', 'Спокойствие', 'Увереност']),
      'пръстени-със-сапфири': st(`Пръстенът със сапфир е <strong>обещание за вярност</strong> – за годеж, годишнина или важен личен успех. ${saph}`, ['Мъдрост', 'Вярност', 'Спокойствие']),
      'пръстени-с-опал': st('Пръстенът с опал <strong>променя цвета си със светлината</strong>. За жена, която обича бижута, различни от всички останали.', ['Нежност', 'Въображение', 'Надежда']),
      'пръстени-с-топаз': st('Пръстенът с топаз е <strong>свеж и светъл</strong>. Подарък за рожден ден, който ще се носи всеки ден.', ['Приятелство', 'Топлина', 'Радост']),
      'пръстени-с-цитрин': st('Пръстенът с цитрин носи <strong>цвета на меда и на късното слънце</strong>. Топъл камък, който обича златото.', ['Радост', 'Светлина', 'Успех']),
      'обеци-с-диаманти': st('Обеците с диаманти са <strong>светлина до лицето</strong>. За сватба, годишнина или подарък, който остава за цял живот.', ['Вечна любов', 'Вярност', 'Сила']),
      'обеци-със-сапфири': st(`Обеците със сапфир носят <strong>дълбоко синьо до лицето</strong>. Красиви вечер, спокойни през деня. ${saph}`, ['Мъдрост', 'Вярност', 'Спокойствие']),
      'обеци-с-опал': st('Обеците с опал <strong>играят с всяко завъртане на главата</strong>. Нежни, светли и всеки път различни.', ['Нежност', 'Въображение', 'Надежда']),
      'висулки-с-диаманти': st('Висулката с диамант е <strong>малка светлина до сърцето</strong>. Подарък за раждане на дете, годишнина или голям личен ден.', ['Вечна любов', 'Вярност', 'Сила']),
      'висулки-със-сапфири': st(`Висулката със сапфир е <strong>синьото, което носите до сърцето</strong>. Подарък за човек, на когото вярвате. ${saph}`, ['Мъдрост', 'Вярност', 'Спокойствие']),
      'висулки-с-оникс': st('Висулката с оникс е <strong>черен акцент за всеки ден</strong>. Изчистена, силна и лесна за носене с всичко.', ['Сила', 'Спокойствие', 'Увереност']),
      'висулки-с-опал': st('Висулката с опал <strong>сменя цветовете си с всяка крачка</strong>. Нежно бижу, което се забелязва отблизо.', ['Нежност', 'Въображение', 'Надежда']),
      'комплекти-с-опал': st('Комплектът с опал е <strong>нежен и неповторим</strong>. Бижута в един дизайн, в които светлината все е различна.', ['Нежност', 'Въображение', 'Надежда']),
      'комплекти-със-сапфири': st(`Комплектът със сапфир е <strong>синьо за големите поводи</strong> – сватба, бал или годишнина. ${saph}`, ['Мъдрост', 'Вярност', 'Спокойствие']),
      'комплекти-с-диаманти': st('Комплектът с диаманти е <strong>за деня, който се помни</strong> – сватба, годишнина или раждане на дете.', ['Вечна любов', 'Вярност', 'Сила']),
      'сини-камъни': one('Синият камък дава на бижуто дълбочина и цвят. Тук са бижутата със син цирконий – камък в цвят сапфир.'),
      'най-продавани': one('Бижутата, които <strong>нашите клиенти избират най-често</strong>. Изработени на ръка в нашето ателие.'),
      'комплект-лазур': one('Комплектът Лазур е <strong>пръстен и обеци със синя капка</strong> сред малки цветни камъни. Носете ги заедно за завършен вид или поотделно всеки ден.'),
      'комплект-зора': one('Комплектът Зора е <strong>пръстен и обеци с розова капка</strong> сред камъни в цветовете на утрото. Носете ги заедно за завършен вид или поотделно всеки ден.'),
      'комплект-ветрило': one('Комплектът Ветрило е <strong>пръстен, обеци и висулка от фини лъчи</strong>, завършени с малки топчета. В сребро с патина или в злато, заедно или поотделно.'),
    };
    let c = null; const all = [];
    do { const d = gql(`query($c:String){collections(first:100,after:$c){pageInfo{hasNextPage endCursor} nodes{id handle descriptionHtml}}}`, { c }).collections; all.push(...d.nodes); c = d.pageInfo.hasNextPage ? d.pageInfo.endCursor : null; } while (c);
    for (const x of all.filter((y) => !y.descriptionHtml.trim())) {
      if (!T[x.handle]) { console.log('NO TEXT for', x.handle); continue; }
      console.log(x.handle); if (APPLY) gql(`mutation($c:CollectionInput!){collectionUpdate(input:$c){userErrors{field message}}}`, { c: { id: x.id, descriptionHtml: T[x.handle] } });
    }
    for (const h of ['akant', 'valna', 'vetrilo-visulka', 'vetrilo-obetsi', 'vetrilo-prasten', 'dantela-grivna', 'lavsko-sartse']) {
      const d = gql(`query($h:String!){productByHandle(handle:$h){id descriptionHtml}}`, { h }).productByHandle;
      let t = d.descriptionHtml.replace('<li>Злато 14К (585), с проба</li>', '<li>Сребро 925 или злато 14К (585), с проба</li>');
      if (h === 'dantela-grivna') t = t.replace('Ажурна златна гривна', 'Ажурна гривна');
      if (t !== d.descriptionHtml) { console.log(h, 'details: silver or gold'); if (APPLY) gql(`mutation($p:ProductUpdateInput!){productUpdate(product:$p){userErrors{field message}}}`, { p: { id: d.id, descriptionHtml: t } }); }
    }
    const k = gql(`query{productByHandle(handle:"kurshum-visulka"){id tags}}`).productByHandle;
    if (!k.tags.includes('Сребро по запитване')) { console.log('Куршум: silver on request'); if (APPLY) gql(`mutation($p:ProductUpdateInput!){productUpdate(product:$p){userErrors{field message}}}`, { p: { id: k.id, tags: [...k.tags, 'Сребро по запитване'] } }); }
  },
};
if (!steps[STEP]) throw new Error('step? ' + Object.keys(steps).join(' '));
await steps[STEP](); console.log(APPLY ? 'done' : 'plan only');
