#!/usr/bin/env node
// Pieces 54–58 (2026-12-14, owner: "there are new products to add"): ten products, made like new-products-44-52.mjs
// but with their stone colours from the start. Names are ours (docs/product-names.md); weights, item numbers and photos
// from photography/pieces/54-58-new-pieces.md; prices by tools/prices/update-prices.mjs after weights.csv has the names.
//   - options: „Ring size“ (rings), „Камък“ (own stone first, with the new „Жълт цирконий“), „Jewelry material“;
//   - with or without white rhodium (55, 56, 57, yellow and rose gold) is a value of the material, „14К жълто злато без
//     родий“, not a fourth option: size, stone and metal already take Shopify's three;
//   - gold only: created with the three silvers, removed the same day (owner: "i never told that they were made in
//     silver"; `… nosilver --apply`). Never add silver to a piece unless the owner says it is made in silver.
// Photos: the approved PNGs in each piece's metal folders, sent as 2048 px JPEG. Alt = the material value; a worn
// photo's alt also names the piece's own stone, so it shows only with that stone (snippets/cj-metal-photo.liquid).
//
//   NODE_PATH=<node_modules with sharp> node tools/new-products-54-58.mjs [handle …]            plan
//   … --apply                                                                                   create
//   … spoon [--apply]      Ажурна лъжичка: replaces its four photos with the cleaned ones
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdtempSync, mkdirSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('sharp');
const HERE = dirname(fileURLToPath(import.meta.url));
const ARGS = process.argv.slice(2), APPLY = ARGS.includes('--apply'), ONLY = ARGS.filter((a) => !a.startsWith('--'));
const ROOT = 'C:/Users/Nitro V/Pictures/PicturesForWebFaceInstagram/pictures for the website';
const TMP = mkdtempSync(join(tmpdir(), 'cj-np-')), OUT = join(HERE, 'out', 'np-54-58'); mkdirSync(OUT, { recursive: true });
const CACHE = join(OUT, 'uploads.json'), cache = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, 'utf8')) : {};
function gql(query, variables = {}) {
  const q = join(TMP, 'q.graphql'), v = join(TMP, 'v.json');
  writeFileSync(q, query); writeFileSync(v, JSON.stringify(variables));
  const args = ['store', 'execute', '--store', '2fp38p-az.myshopify.com', '--query-file', q, '--variable-file', v, '--json', '--no-input'];
  if (/^\s*mutation/.test(query)) args.push('--allow-mutations');
  const out = execFileSync('shopify', args.map((a) => (/\s/.test(a) ? `"${a}"` : a)), { encoding: 'utf8', shell: true, maxBuffer: 256 << 20, stdio: ['ignore', 'pipe', 'pipe'] });
  const j = JSON.parse(out.slice(out.indexOf('{')));
  if (j.errors || j.error) throw new Error(JSON.stringify(j.errors || j.error));
  const d = j.data ?? j;
  for (const r of Object.values(d)) for (const k of ['userErrors', 'mediaUserErrors']) if (r?.[k]?.length) throw new Error(JSON.stringify(r[k]));
  return d;
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function upload(src, name) {
  const key = src + '|' + name; if (cache[key]) return cache[key];
  const file = join(OUT, name);
  await sharp(src).rotate().resize(2048, 2048, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fbfbfd' })
    .jpeg({ quality: 92, chromaSubsampling: '4:4:4', mozjpeg: true }).withMetadata({ icc: 'srgb' }).toFile(file);
  const t = gql(`mutation($i:[StagedUploadInput!]!){stagedUploadsCreate(input:$i){stagedTargets{url resourceUrl parameters{name value}} userErrors{message}}}`,
    { i: [{ resource: 'IMAGE', filename: name, mimeType: 'image/jpeg', httpMethod: 'POST' }] }).stagedUploadsCreate.stagedTargets[0];
  const form = new FormData(); for (const p of t.parameters) form.append(p.name, p.value);
  form.append('file', new Blob([readFileSync(file)], { type: 'image/jpeg' }), name);
  const r = await fetch(t.url, { method: 'POST', body: form }); if (!r.ok) throw new Error(`upload ${name}: ${r.status}`);
  cache[key] = t.resourceUrl; writeFileSync(CACHE, JSON.stringify(cache, null, 1)); return t.resourceUrl;
}

// All of a piece's photos at once: one staged-upload request, six uploads at a time.
async function uploadMany(files) {
  const todo = files.filter((f) => !cache[f.s + '|' + f.name]); if (!todo.length) return;
  for (const f of todo) await sharp(f.s).resize(2048, 2048, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fbfbfd' })
    .jpeg({ quality: 92, chromaSubsampling: '4:4:4', mozjpeg: true }).withMetadata({ icc: 'srgb' }).toFile(join(OUT, f.name));
  const ts = gql(`mutation($i:[StagedUploadInput!]!){stagedUploadsCreate(input:$i){stagedTargets{url resourceUrl parameters{name value}} userErrors{message}}}`,
    { i: todo.map((f) => ({ resource: 'IMAGE', filename: f.name, mimeType: 'image/jpeg', httpMethod: 'POST' })) }).stagedUploadsCreate.stagedTargets;
  const jobs = todo.map((f, i) => [f, ts[i]]);
  await Promise.all([...Array(6)].map(async () => { for (let j; (j = jobs.shift());) { const [f, t] = j;
    const form = new FormData(); for (const p of t.parameters) form.append(p.name, p.value);
    form.append('file', new Blob([readFileSync(join(OUT, f.name))], { type: 'image/jpeg' }), f.name);
    const r = await fetch(t.url, { method: 'POST', body: form }); if (!r.ok) throw new Error(`upload ${f.name}: ${r.status}`);
    cache[f.s + '|' + f.name] = t.resourceUrl; } }));
  writeFileSync(CACHE, JSON.stringify(cache, null, 1));
}

if (ONLY.includes('nosilver')) {
  const d = gql(`{products(first:10,sortKey:CREATED_AT,reverse:true){nodes{id title descriptionHtml options{id name optionValues{id name}}}}}`).products.nodes;
  for (const p of d) {
    if (!/^(Крило|Плитка|Прегръдка|Вечност|Послание)/.test(p.title)) continue;
    const o = p.options.find((x) => x.name === 'Jewelry material'), del = o.optionValues.filter((v) => v.name.includes('сребро'));
    console.log(p.title, del.map((v) => v.name).join(', ')); if (!APPLY) continue;
    if (del.length) gql(`mutation($p:ID!,$o:OptionUpdateInput!,$d:[ID!]){productOptionUpdate(productId:$p,option:$o,optionValuesToDelete:$d,variantStrategy:MANAGE){userErrors{field message}}}`, { p: p.id, o: { id: o.id }, d: del.map((v) => v.id) });
    gql(`mutation($p:ProductUpdateInput!){productUpdate(product:$p){userErrors{field message}}}`, { p: { id: p.id, descriptionHtml: p.descriptionHtml.replace('Злато 14К (585) или сребро 925, с проба', 'Злато 14К (585), с проба') } });
  }
  process.exit();
}
if (ONLY.includes('spoon')) {
  const Q = `{productByHandle(handle:"azhurna-lazhichka"){id media(first:30){nodes{id alt status ... on MediaImage{image{url}}}} variants(first:50){nodes{id media(first:1){nodes{id}}}}}}`;
  const p = gql(Q).productByHandle, dir = join(ROOT, '30 Сребърни лъжички и вилица - номер предстои/Лъжичка с халка');
  const keep = join(HERE, 'out', 'owner-list', 'old'); mkdirSync(keep, { recursive: true });
  for (const old of p.media.nodes) {
    const metal = ['жълто злато', 'бяло злато', 'розово злато', 'сребро'].find((m) => old.alt.includes(m));
    const name = basename(new URL(old.image.url).pathname).replace(/(_[0-9a-f-]{36})?\.jpg$/, '');
    if (/-v2$/.test(name)) { console.log('already new', name); continue; }
    console.log(name, '←', metal); if (!APPLY) continue;
    writeFileSync(join(keep, name + '.jpg'), Buffer.from(await (await fetch(old.image.url)).arrayBuffer()));
    const url = await upload(join(dir, metal, `01 основна снимка - ${metal}.png`), `${name}-v2.jpg`);
    const id = gql(`mutation($p:ID!,$m:[CreateMediaInput!]!){productCreateMedia(productId:$p,media:$m){media{id} mediaUserErrors{message}}}`, { p: p.id, m: [{ originalSource: url, alt: old.alt, mediaContentType: 'IMAGE' }] }).productCreateMedia.media[0].id;
    for (let i = 0; ; i++) { const s = gql(Q).productByHandle.media.nodes.find((x) => x.id === id)?.status; if (s === 'READY') break; if (s === 'FAILED' || i > 20) throw new Error('photo not ready, old one kept'); await wait(2000); }
    const vs = p.variants.nodes.filter((v) => v.media.nodes[0]?.id === old.id);
    gql(`mutation($p:ID!,$v:[ProductVariantsBulkInput!]!){productVariantsBulkUpdate(productId:$p,variants:$v){userErrors{message}}}`, { p: p.id, v: vs.map((v) => ({ id: v.id, mediaId: id })) });
    gql(`mutation($p:ID!,$m:[MoveInput!]!){productReorderMedia(id:$p,moves:$m){mediaUserErrors{message}}}`, { p: p.id, m: [{ id, newPosition: String(p.media.nodes.indexOf(old)) }] });
    const now = gql(Q).productByHandle; if (now.variants.nodes.some((v) => v.media.nodes[0]?.id === old.id)) throw new Error('variants still on the old photo, old one kept');
    gql(`mutation($p:ID!,$m:[ID!]!){productDeleteMedia(productId:$p,mediaIds:$m){deletedMediaIds mediaUserErrors{message}}}`, { p: p.id, m: [old.id] });
    console.log('  replaced,', vs.length, 'variants');
  }
  process.exit();
}

const M = { y: ['14К жълто злато', 'жълто злато', 'zhalto'], yn: ['14К жълто злато без родий', 'жълто злато', 'zhalto', 1], w: ['14К бяло злато', 'бяло злато', 'byalo'],
  r: ['14К розово злато', 'розово злато', 'rozovo'], rn: ['14К розово злато без родий', 'розово злато', 'rozovo', 1],
  s: ['925 сребро'], sr: ['925 сребро с родий'], sp: ['925 сребро с патина'] };
const PLAIN = ['y', 'w', 'r'], RH = ['y', 'yn', 'w', 'r', 'rn']; // gold only (owner, 2026-12-14: silver only where the owner says so)
const SIZES = ['53', '54', '55', '56', '57', '58', '59', '60'];
const CAT = { Пръстен: 'aa-6-9', Обеци: 'aa-6-6', Висулка: 'aa-6-5' };
const COL = { бял: 'byal', червен: 'cherven', зелен: 'zelen', син: 'sin', розов: 'rozov', черен: 'cheren', жълт: 'zhalt' };
const WHITE = ['бял', 'червен', 'зелен', 'син', 'розов', 'черен', 'жълт'], RED = ['червен', 'бял', 'зелен', 'син', 'розов', 'черен', 'жълт'];
const METAL = 'Злато 14К (585), с проба', BOX = 'Пристига в кутия, с индивидуален сертификат';
const RHO = 'Редицата с камъни е с бял родий; жълтото и розовото злато може да изберете и без родий';
const made = { Пръстен: 'Изработен на ръка в нашето ателие', Обеци: 'Изработени на ръка в нашето ателие', Висулка: 'Изработена на ръка в нашето ателие' };
const D54 = '54 Комплект с камък маркиз - номер предстои', D57 = '57 Комплект безкрайност - номер предстои', D58 = '58 Висулка плочка - номер предстои';
const zr = ['Цирконий', 'Камъни'], red = ['Рубин'];
const P = [
  { handle: 'krilo-visulka', title: 'Крило – висулка', type: 'Висулка', dir: D54 + '/Висулка', stem: '54-krilo-visulka', sku: '2759', stones: RED, own: 'Червен цирконий', set: 'Крило',
    text: 'Издължен червен камък, прегърнат от полирано крило, и малко бяло камъче до него. Част от комплекта Крило – с пръстен и обеци.',
    details: [METAL, 'Камъни: един издължен червен цирконий и едно бяло камъче', 'Продава се без верижка'], cols: ['Висулки', 'Висулки с цирконий', 'Висулки с рубини'] },
  { handle: 'krilo-obetsi', title: 'Крило – обеци', type: 'Обеци', dir: D54 + '/Обеци', stem: '54-krilo-obetsi', sku: '2760', stones: RED, own: 'Червен цирконий', set: 'Крило',
    text: 'Две полирани крила, които държат издължен червен камък, с малко бяло камъче до всеки. Част от комплекта Крило – с пръстен и висулка.',
    details: [METAL, 'Камъни: по един издължен червен цирконий и едно бяло камъче на всяка обеца', 'Закопчаване: английско'], cols: ['Обеци', 'Обеци с цирконий', 'Обеци с рубини'] },
  { handle: 'krilo-prasten', title: 'Крило – пръстен', type: 'Пръстен', dir: D54 + '/Пръстен', stem: '54-krilo-prasten', sku: '2758', stones: RED, own: 'Червен цирконий', set: 'Крило',
    text: 'Тънка халка, която се отваря като крило около издължен червен камък. Малко бяло камъче блести до него. Част от комплекта Крило – с висулка и обеци.',
    details: [METAL, 'Камъни: един издължен червен цирконий и едно бяло камъче'], cols: ['Дамски Пръстени', 'Пръстени с цирконий', 'Пръстени с рубини'] },
  { handle: 'plitka', title: 'Плитка', type: 'Пръстен', dir: '55 Пръстен с четири преплетени халки - номер предстои', stem: '55-plitka', sku: '3200', stones: WHITE, own: 'Бял цирконий', rh: 1,
    text: 'Четири заоблени халки, които се пресичат като плитка. Едната носи редица малки бели камъни.',
    details: [METAL, 'Камъни: редица бели циркони', RHO], cols: ['Дамски Пръстени', 'Пръстени с цирконий'] },
  { handle: 'pregradka', title: 'Прегръдка', type: 'Пръстен', dir: '56 Пръстен широк с преплетена халка - номер предстои', stem: '56-pregradka', sku: '3201', stones: WHITE, own: 'Бял цирконий', rh: 1,
    text: 'Широка полирана халка, прегърната от по-тънка и от редица малки бели камъни, която минава отгоре.',
    details: [METAL, 'Камъни: редица бели циркони', RHO], cols: ['Дамски Пръстени', 'Пръстени с цирконий'] },
  { handle: 'vechnost-visulka', title: 'Вечност – висулка', type: 'Висулка', dir: D57 + '/Висулка', stem: '57-vechnost-visulka', sku: '2566v', stones: WHITE, own: 'Бял цирконий', rh: 1, set: 'Вечност',
    text: 'Знакът на безкрайността, изправен: две гладки линии, които се пресичат, и две дъги с малки бели камъни. Част от комплекта Вечност – с пръстен и обеци.',
    details: [METAL, 'Камъни: десет малки бели циркония', RHO, 'Продава се без верижка'], cols: ['Висулки', 'Висулки с цирконий'] },
  { handle: 'vechnost-obetsi', title: 'Вечност – обеци', type: 'Обеци', dir: D57 + '/Обеци', stem: '57-vechnost-obetsi', sku: '2567', stones: WHITE, own: 'Бял цирконий', rh: 1, set: 'Вечност',
    text: 'Знакът на безкрайността на всяка обеца: гладки линии, които се пресичат, и дъги с малки бели камъни. Част от комплекта Вечност – с пръстен и висулка.',
    details: [METAL, 'Камъни: бели циркони', RHO, 'Закопчаване: английско'], cols: ['Обеци', 'Обеци с цирконий'] },
  { handle: 'vechnost-prasten', title: 'Вечност – пръстен', type: 'Пръстен', dir: D57 + '/Пръстен', stem: '57-vechnost-prasten', sku: '2565', stones: WHITE, own: 'Бял цирконий', rh: 1, set: 'Вечност',
    text: 'Знакът на безкрайността върху тънка халка: две гладки линии, които се пресичат, и две дъги с малки бели камъни. Част от комплекта Вечност – с висулка и обеци.',
    details: [METAL, 'Камъни: бели циркони', RHO], cols: ['Дамски Пръстени', 'Пръстени с цирконий'] },
  { handle: 'poslanie-golyama', title: 'Послание – голяма плочка', type: 'Висулка', dir: D58 + '/Голяма', stem: '58-poslanie-golyama', cols: ['Висулки', 'Подаръци за него'],
    text: 'Гладка плочка със заоблени ъгли, полирана до блясък. По желание гравираме име, дата или послание.', details: [METAL, 'Гравиране по желание', 'Продава се без верижка'] },
  { handle: 'poslanie-malka', title: 'Послание – малка плочка', type: 'Висулка', dir: D58 + '/Малка', stem: '58-poslanie-malka', cols: ['Висулки', 'Подаръци за него'],
    text: 'Малка гладка плочка с прави линии, полирана до блясък. По желание гравираме име, дата или послание.', details: [METAL, 'Гравиране по желание', 'Продава се без верижка'] },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const COLS = APPLY ? gql(`{collections(first:200){nodes{id title}}}`).collections.nodes : [];
// The two new sets: a smart collection each, like Комплект Ветрило (title contains „Крило –“).
const SETS = {
  Крило: ['komplekt-krilo', '<p>Комплектът Крило е <strong>пръстен, обеци и висулка с издължен камък</strong> в прегръдката на полирано крило. Носете ги заедно за завършен вид или поотделно всеки ден.</p>'],
  Вечност: ['komplekt-vechnost', '<p>Комплектът Вечност е <strong>пръстен, обеци и висулка със знака на безкрайността</strong> и редици малки камъни. Подарък за човека, с когото искате да сте винаги.</p>'],
};
const setId = {};
for (const p of P.filter((x) => !ONLY.length || ONLY.includes(x.handle))) {
  const mats = p.rh ? RH : PLAIN, dir = join(ROOT, p.dir), own = p.stones?.[0];
  const src = (m, c) => { const [, md, , no] = M[m]; return join(dir, md, `01 основна снимка - ${no ? 'без родий - ' : ''}${c && c !== own ? c + ' цирконий - ' : ''}${md}.png`); };
  const files = [], fileOf = {};
  for (const c of p.stones ?? [null]) for (const m of mats.filter((x) => M[x][1])) {
    const s = src(m, c); if (!existsSync(s)) throw new Error('missing ' + s);
    fileOf[`${c}|${m}`] = s; files.push({ s, name: `${p.stem}${c ? '-' + COL[c] : ''}${M[m][3] ? '-bez-rodiy' : ''}-${M[m][2]}-01.jpg`, alt: M[m][0] });
  }
  const worn = []; for (const m of ['y', 'w', 'r']) { const s = join(dir, M[m][1], `03 на ръка - ${M[m][1]}.png`); if (existsSync(s)) worn.push({ s, name: `${p.stem}-${M[m][2]}-03-noseno.jpg`, alt: M[m][0] + (own ? `, ${own} цирконий` : '') }); }
  files.push(...worn);
  const combos = []; for (const z of p.type === 'Пръстен' ? SIZES : [null]) for (const c of p.stones ?? [null]) for (const m of mats) combos.push({ z, c, m });
  console.log(`${p.title} (${p.handle}): ${files.length} photos (${worn.length} worn), ${combos.length} variants, ${p.cols.join(', ')}`);
  if (!APPLY) continue;
  if (gql(`query($h:String!){productByHandle(handle:$h){id}}`, { h: p.handle }).productByHandle) { console.log('  exists, skipped'); continue; }
  if (p.set && !setId[p.set]) {
    const title = 'Комплект ' + p.set;
    setId[p.set] = COLS.find((c) => c.title === title)?.id ?? gql(`mutation($i:CollectionInput!){collectionCreate(input:$i){collection{id} userErrors{message}}}`,
      { i: { title, handle: SETS[p.set][0], descriptionHtml: SETS[p.set][1], ruleSet: { appliedDisjunctively: false, rules: [{ column: 'TITLE', relation: 'CONTAINS', condition: p.set + ' –' }] } } }).collectionCreate.collection.id;
  }
  await uploadMany(files); const url = {}; for (const f of files) url[f.s] = cache[f.s + '|' + f.name];
  const opts = [];
  if (p.type === 'Пръстен') opts.push({ name: 'Ring size', values: SIZES.map((name) => ({ name })) });
  if (p.stones) opts.push({ name: 'Камък', values: p.stones.map((c) => ({ name: cap(c) + ' цирконий' })) });
  opts.push({ name: 'Jewelry material', values: mats.map((m) => ({ name: M[m][0] })) });
  const mf = (key, value, type = 'single_line_text_field') => ({ namespace: 'custom', key, value, type });
  const metafields = [mf('metal', 'Злато 14К'), mf('proba', '585')];
  if (p.stones) metafields.push(mf('stone', p.own), mf('stone_colours', JSON.stringify(p.stones.map((c) => cap(c) + ' цирконий')), 'list.single_line_text_field'));
  if (p.set) metafields.push(mf('komplekt', setId[p.set], 'collection_reference'));
  const tags = [...(p.stones ? ['С камъни', 'Цирконий'] : []), ...(p.stones === RED ? ['Червени камъни', 'Естествен рубин'] : []), ...(p.set ? ['Комплекти'] : []), ...(p.type === 'Обеци' ? ['Английско закопчаване'] : [])];
  const input = {
    title: p.title, handle: p.handle, productType: p.type, vendor: 'Cullinan Jewelry', status: 'ACTIVE', category: `gid://shopify/TaxonomyCategory/${CAT[p.type]}`,
    descriptionHtml: `<p>${esc(p.text)}</p>\n<p><strong>Детайли</strong></p>\n<ul>\n${[...p.details, made[p.type], BOX].map((d) => `<li>${esc(d)}</li>`).join('\n')}\n</ul>`,
    tags, productOptions: opts, metafields, files: files.map((f) => ({ originalSource: url[f.s], alt: f.alt, contentType: 'IMAGE' })),
    variants: combos.map(({ z, c, m }) => {
      const pm = M[m][1] ? m : 'w';
      return { optionValues: [...(z ? [{ optionName: 'Ring size', name: z }] : []), ...(c ? [{ optionName: 'Камък', name: cap(c) + ' цирконий' }] : []), { optionName: 'Jewelry material', name: M[m][0] }],
        price: '0.00', inventoryPolicy: 'CONTINUE', ...(p.sku ? { sku: p.sku } : {}), inventoryItem: { tracked: false, requiresShipping: true },
        file: { originalSource: url[fileOf[`${c}|${pm}`]], alt: M[pm][0], contentType: 'IMAGE' } };
    }),
  };
  const r = gql(`mutation($i:ProductSetInput!){productSet(input:$i,synchronous:false){productSetOperation{id status} userErrors{field message}}}`, { i: input }).productSet;
  let op; for (let i = 0; i < 90; i++) { await wait(4000); op = gql(`query($id:ID!){productOperation(id:$id){status product{id} ... on ProductSetOperation{userErrors{field message}}}}`, { id: r.productSetOperation.id }).productOperation; if (op.status === 'COMPLETE') break; }
  if (!op.product || op.status !== 'COMPLETE') throw new Error('not created: ' + p.handle + ' ' + JSON.stringify(op));
  console.log('  created', op.product.id);
  const cols = [...p.cols, ...(p.stones ? zr : []), ...(p.stones === RED ? red : []), ...(p.set ? ['Комплекти', 'Комплекти с цирконий', ...(p.stones === RED ? ['Комплекти с рубини'] : [])] : [])];
  for (const c of cols) { const col = COLS.find((x) => x.title === c); if (!col) { console.log('  no collection', c); continue; }
    gql(`mutation($id:ID!,$p:[ID!]!){collectionAddProducts(id:$id,productIds:$p){userErrors{message}}}`, { id: col.id, p: [op.product.id] }); }
  console.log('  in', cols.join(', '));
}
