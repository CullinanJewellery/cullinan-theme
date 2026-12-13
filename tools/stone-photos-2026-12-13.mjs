#!/usr/bin/env node
// Stone colours for 33 products and 65 replacement photos (2026-12-13, owner: "1 okay … just for the rings, 2 okay,
// 3 okay"). Source: pictures for the website/_за Shopify 2026-12-13 (made by the photo session; ПРОЧЕТИ.txt there).
//
// 2 ДОБАВИ: for each product, a stone option is added with the colours in the folder:
//   - rings first lose the hidden „Color“ option (Shopify allows three options; owner: "just for the rings"); the
//     metal circles come from „Jewelry material“ (snippets/cj-metal-swatch.liquid), as on Корона;
//   - „Камък“ (Бял / Червен / Зелен / Син / Розов / Черен цирконий), the piece's own stone first; Корона and
//     Коледна звезда already have it and get the missing colours;
//   - Лъвско сърце: one option „Камъни“ („Очи червени, камък бял“ … 36 values: eyes and mouth stone), owner's OK;
//   - every new variant copies price, sale price, SKU, „sell when out of stock“, not tracked, from the variant with the
//     piece's own stone and the same size and metal, and gets its photo (alt = the metal, as every product photo).
//   Silver: „925 сребро“ and „с патина“ take the „сребро“ photo, „с родий“ the white gold photo (as before).
// 1 ЗАМЕНИ: each photo replaces the product photo whose file name it shares (tools/upload-copies.cjs naming), with
//   the same variants and position; the old file is then deleted (owner's OK).
//
//   NODE_PATH=<node_modules with sharp> node tools/stone-photos-2026-12-13.mjs            plan only
//   NODE_PATH=… node tools/stone-photos-2026-12-13.mjs --apply [handle …]                    do it
//   … --replace-only / --add-only
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdtempSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, basename, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const STORE = '2fp38p-az.myshopify.com';
const HERE = dirname(fileURLToPath(import.meta.url));
const ARGS = process.argv.slice(2);
const APPLY = ARGS.includes('--apply');
const ONLY = ARGS.filter((a) => !a.startsWith('--'));
const ROOT = 'C:/Users/Nitro V/Pictures/PicturesForWebFaceInstagram/pictures for the website/_за Shopify 2026-12-13';
const ADD = join(ROOT, '2 ДОБАВИ'), REP = join(ROOT, '1 ЗАМЕНИ');
const TMP = mkdtempSync(join(tmpdir(), 'cj-sp-'));
const JPG = join(HERE, 'out', 'stone-photos-2026-12-13');
const CACHE = join(HERE, 'out', 'stone-photos-2026-12-13.json');
const cache = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, 'utf8')) : {};
const save = () => writeFileSync(CACHE, JSON.stringify(cache, null, 1));

function gql(query, variables = {}) {
  const q = join(TMP, 'q.graphql'), v = join(TMP, 'v.json');
  writeFileSync(q, query); writeFileSync(v, JSON.stringify(variables));
  const args = ['store', 'execute', '--store', STORE, '--query-file', q, '--variable-file', v, '--json', '--no-input'];
  if (/^\s*mutation/.test(query)) args.push('--allow-mutations');
  for (let tries = 0; ; tries++) {
    try {
      const out = execFileSync('shopify', args.map((a) => (/\s/.test(a) ? `"${a}"` : a)), { encoding: 'utf8', shell: true, maxBuffer: 256 << 20 });
      const json = JSON.parse(out.slice(out.indexOf('{')));
      if (json.errors || json.error) throw new Error(JSON.stringify(json.errors || json.error));
      return json.data ?? json;
    } catch (e) {
      if (tries >= 2 || !/THROTTLED|ETIMEDOUT|ECONNRESET|503|502/i.test(String(e) + (e.stdout || ''))) throw e;
    }
  }
}

// Folder (relative to 2 ДОБАВИ / 1 ЗАМЕНИ, without metal) → product handle.
const MAP = {
  '03 Пръстен с камъчета - номер предстои': 'пръстен-с-топчета-и-камъни',
  '04 Пръстен с един камък - номер предстои': 'пръстен-с-камъче',
  '05 Пръстен спирала - номер предстои': 'спираловиден-пръстен',
  '10 Пръстен с две халки - номер предстои': 'двоен-пръстен',
  '11 Пръстен с камък в средата - номер предстои': 'sazvezdie-prasten',
  '14 Комплект с перла - номер предстои/Висулка': 'luna-visulka',
  '15 Комплект с червен камък - номер предстои/Висулка': 'zhar-visulka',
  '15 Комплект с червен камък - номер предстои/Обеци': 'zhar-obetsi',
  '15 Комплект с червен камък - номер предстои/Пръстен': 'zhar-prasten',
  '16 Комплект с листа - номер предстои/Висулка': 'listopad-visulka',
  '16 Комплект с листа - номер предстои/Обеци': 'listopad-obetsi',
  '16 Комплект с листа - номер предстои/Пръстен': 'listopad-prasten',
  '17 Комплект с венчелистче - номер предстои/Висулка': 'tsvyat-visulka',
  '17 Комплект с венчелистче - номер предстои/Обеци': 'tsvyat-obetsi',
  '17 Комплект с венчелистче - номер предстои/Пръстен': 'tsvyat-prasten',
  '18 Комплект с камък в обков - номер предстои/Висулка': 'kapka-visulka',
  '18 Комплект с камък в обков - номер предстои/Обеци': 'kapka-obetsi',
  '18 Комплект с камък в обков - номер предстои/Пръстен': 'kapka-prasten',
  '19 Гривни с червен конец - номер предстои/04 Кръст с камък': 'cherven-konets-krast-s-kamak',
  '19 Гривни с червен конец - номер предстои/13 Цвете с камък': 'cherven-konets-tsvete-s-kamak',
  '21 Комплект с кръгове - номер предстои/Висулка': 'orbita-visulka',
  '21 Комплект с кръгове - номер предстои/Обеци': 'orbita-obetsi',
  '21 Комплект с кръгове - номер предстои/Пръстен': 'orbita-prasten',
  '22 Пръстен с шест зъба - номер предстои': 'korona-prasten',
  '24 Брошки - номер предстои/Панделка с камък': 'pandelka-broshka',
  '25 Комплект цвете - номер предстои/Висулка - бял камък': 'koledna-zvezda-visulka',
  '25 Комплект цвете - номер предстои/Обеци - бял камък': 'koledna-zvezda-obetsi',
  '26 Игла за вратовръзка - номер предстои': 'shtipka-za-vratovrazka',
  '27 Висулка куршум - номер предстои': 'kurshum-visulka',
  '28 Комплект със син камък - номер предстои/Пръстен': 'lazur-prasten',
  '30 Сребърни лъжички и вилица - номер предстои/Дълга лъжичка': 'lazhichka-s-kamak',
  '34 Обеци безкрайност - номер предстои': 'bezkray-obetsi',
  '35 Обеци сърце с камък - номер предстои': 'sartse-obetsi',
  '36 Обеци халки с камъчета - номер предстои': 'venche-obetsi',
  '37 Обеци вълна с три камъка - номер предстои': 'listentse-obetsi',
  '38 Обеци двоен ред с камъчета - номер предстои': 'patechka-obetsi',
  '41 Обеци халки с пет камъка в родий - номер предстои': 'skrezh-obetsi',
  '42 Обеци халки с три камъка - номер предстои': 'iskritsi-obetsi',
  '43 Обеци халки с пеперуда - номер предстои': 'peperuda-obetsi',
  '45 Пръстен с кръгове - номер предстои': 'eho',
  '46 Пръстен лъв - номер предстои': 'lavsko-sartse',
  '47 Пръстен с овален камък - номер предстои': 'gratsiya',
  '48 Пръстен морска звезда - номер предстои': 'morska-zvezda',
  '49 Пръстен цвете с два камъка - номер предстои': 'lotos',
  '50 Пръстен две халки - номер предстои': 'blizost',
  '51 Пръстен ажурен широк - номер предстои': 'arabeska',
  '52 Мъжки пръстен с квадратен камък - номер предстои': 'graf',
};
const METAL_DIRS = ['жълто злато', 'бяло злато', 'розово злато', 'сребро'];
const METAL_LAT = { 'сребро с патина': 'srebro-patina', 'жълто злато': 'zhalto', 'бяло злато': 'byalo', 'розово злато': 'rozovo', 'сребро': 'srebro' };
const L = { а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sht',ъ:'a',ь:'y',ю:'yu',я:'ya' };
const lat = (s) => s.toLowerCase().replace(/ - номер предстои/g, '').split('').map((c) => L[c] ?? c).join('').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const COLOURS = ['бял', 'червен', 'зелен', 'син', 'розов', 'черен'];
const PLURAL = { бял: 'бели', червен: 'червени', зелен: 'зелени', син: 'сини', розов: 'розови', черен: 'черни' };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const stoneValue = (c) => `${cap(c)} цирконий`;
const lionValue = (eyes, mouth) => `Очи ${PLURAL[eyes]}, камък ${mouth}`;

// Photo for a material value: folder name of its metal.
function metalDirOf(material) {
  const m = material.toLowerCase();
  if (m.includes('жълто')) return 'жълто злато';
  if (m.includes('розово')) return 'розово злато';
  if (m.includes('бяло')) return 'бяло злато';
  if (m.includes('родий')) return 'бяло злато';
  if (m.includes('сребро')) return 'сребро';
  return null;
}

// Files of a folder: { stoneKey → { metalDir → path } }; stoneKey = colour, or „eyes|mouth“ for the lion.
function scan(dir) {
  const out = {};
  for (const md of METAL_DIRS) {
    // Орбита's folders are „жълто и бяло злато“ / „розово и бяло злато“ (two-tone)
    const d = [md, md.replace(' злато', ' и бяло злато')].map((x) => join(dir, x)).find((x) => existsSync(x));
    if (!d) continue;
    const files = readdirSync(d).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();
    for (const f of files) {
      let key = null;
      const lion = f.match(/очи (\S+), камък (\S+) -/);
      if (lion) key = `${lion[1]}|${lion[2]}`;
      else { const m = f.match(/ - (\S+) цирконий - /); if (m) key = m[1]; }
      if (!key) continue;
      out[key] ??= {};
      out[key][md] ??= join(d, f); // the lowest number = the main photo
    }
  }
  return out;
}

const PQ = `query($h:String!,$after:String){productByHandle(handle:$h){id title
  options{id name position optionValues{id name}}
  metafield(namespace:"custom",key:"stone"){value}
  media(first:250){nodes{id alt ... on MediaImage{image{url}}}}
  variants(first:250,after:$after){pageInfo{hasNextPage endCursor} nodes{id sku price compareAtPrice media(first:1){nodes{id}} selectedOptions{name value}}}}}`;
function product(handle) {
  let after = null, p = null;
  const variants = [];
  do {
    const d = gql(PQ, { h: handle, after }).productByHandle;
    if (!d) throw new Error('no product ' + handle);
    p ??= d;
    variants.push(...d.variants.nodes);
    after = d.variants.pageInfo.hasNextPage ? d.variants.pageInfo.endCursor : null;
  } while (after);
  p.variants = variants;
  return p;
}

async function jpeg(src, name) {
  const sharp = require('sharp');
  mkdirSync(JPG, { recursive: true });
  const out = join(JPG, name);
  if (!existsSync(out) || statSync(out).mtimeMs < statSync(src).mtimeMs) {
    await sharp(src).rotate().resize(2048, 2048, { fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#fbfbfd' }).jpeg({ quality: 92, chromaSubsampling: '4:4:4', mozjpeg: true }).withMetadata({ icc: 'srgb' }).toFile(out);
  }
  return out;
}

async function upload(src, name) {
  const key = src + '|' + name;
  if (cache[key]) return cache[key];
  const path = await jpeg(src, name);
  const d = gql(`mutation($i:[StagedUploadInput!]!){stagedUploadsCreate(input:$i){stagedTargets{url resourceUrl parameters{name value}} userErrors{message}}}`,
    { i: [{ resource: 'IMAGE', filename: name, mimeType: 'image/jpeg', httpMethod: 'POST' }] });
  const t = d.stagedUploadsCreate.stagedTargets[0];
  const form = new FormData();
  for (const { name: k, value } of t.parameters) form.append(k, value);
  form.append('file', new Blob([readFileSync(path)], { type: 'image/jpeg' }), name);
  const r = await fetch(t.url, { method: 'POST', body: form });
  if (!r.ok) throw new Error(`upload ${name}: ${r.status} ${await r.text()}`);
  cache[key] = t.resourceUrl; save();
  return t.resourceUrl;
}

const isSize = (n) => /size|размер/i.test(n);
const isMaterial = (n) => /material|материал/i.test(n);
const isStone = (n) => /^камък|^камъни/i.test(n);

async function addStones(rel, handle) {
  const files = scan(join(ADD, rel));
  const keys = Object.keys(files);
  let p = product(handle);
  const lion = handle === 'lavsko-sartse';
  const ring = p.options.some((o) => isSize(o.name));
  const matOpt = () => p.options.find((o) => isMaterial(o.name));
  let stoneOpt = p.options.find((o) => isStone(o.name));
  const own = stoneOpt ? null : lion ? lionValue('червен', 'бял')
    : stoneValue(/червен/i.test(p.metafield?.value || '') && !/бял/i.test(p.metafield?.value || '') ? 'червен' : 'бял');
  const valueOf = (k) => (lion ? lionValue(...k.split('|')) : stoneValue(k));
  const order = (a, b) => (lion ? 0 : COLOURS.indexOf(a) - COLOURS.indexOf(b));
  const newValues = keys.sort(order).map(valueOf).filter((v) => v !== own && !(stoneOpt && stoneOpt.optionValues.some((x) => x.name === v)));
  const metals = matOpt().optionValues.map((v) => v.name);
  const unused = keys.flatMap((k) => Object.keys(files[k]).filter((md) => !metals.some((m) => metalDirOf(m) === md)).map((md) => `${k}/${md}`));
  console.log(`${p.title} (${handle}): ${ring ? 'ring, ' : ''}${stoneOpt ? `adds to „${stoneOpt.name}“` : `new „${lion ? 'Камъни' : 'Камък'}“ (own: ${own})`}: ${newValues.length} values; ${p.variants.length} variants now${unused.length ? `; no variant for ${unused.length} photos (${[...new Set(unused.map((u) => u.split('/')[1]))].join(', ')})` : ''}`);
  if (!APPLY) return;

  if (ring && !stoneOpt) {
    const color = p.options.find((o) => o.name === 'Color');
    if (color) {
      const d = gql(`mutation($p:ID!,$o:[ID!]!){productOptionsDelete(productId:$p,options:$o,strategy:NON_DESTRUCTIVE){deletedOptionsIds userErrors{field message}}}`, { p: p.id, o: [color.id] }).productOptionsDelete;
      if (d.userErrors.length) throw new Error('delete Color: ' + JSON.stringify(d.userErrors));
      console.log('  Color removed');
    }
  }
  if (newValues.length) {
    if (stoneOpt) {
      const u = gql(`mutation($p:ID!,$o:OptionUpdateInput!,$a:[OptionValueCreateInput!]){productOptionUpdate(productId:$p,option:$o,optionValuesToAdd:$a,variantStrategy:MANAGE){userErrors{field message}}}`,
        { p: p.id, o: { id: stoneOpt.id }, a: newValues.map((name) => ({ name })) }).productOptionUpdate;
      if (u.userErrors.length) throw new Error('add values: ' + JSON.stringify(u.userErrors));
    } else {
      const c = gql(`mutation($p:ID!,$o:[OptionCreateInput!]!){productOptionsCreate(productId:$p,options:$o,variantStrategy:CREATE){userErrors{field message code}}}`,
        { p: p.id, o: [{ name: lion ? 'Камъни' : 'Камък', position: ring ? 2 : 1, values: [own, ...newValues].map((name) => ({ name })) }] }).productOptionsCreate;
      if (c.userErrors.length) throw new Error('create option: ' + JSON.stringify(c.userErrors));
    }
  }
  p = product(handle);
  stoneOpt = p.options.find((o) => isStone(o.name));
  const sOf = (v) => v.selectedOptions.find((o) => o.name === stoneOpt.name)?.value;
  const mOf = (v) => v.selectedOptions.find((o) => isMaterial(o.name))?.value;
  const rest = (v) => v.selectedOptions.filter((o) => o.name !== stoneOpt.name).map((o) => o.value).join('|');
  const ownValue = own || stoneOpt.optionValues[0].name;
  const base = {};
  for (const v of p.variants) if (sOf(v) === ownValue) base[rest(v)] = v;
  console.log(`  ${p.variants.length} variants; photos and prices…`);

  // A photo marked „925 сребро“ makes the theme hide the white gold worn photo on silver (cj-metal-photo.liquid), so a
  // piece with no silver photo of its own gets „925 сребро, зелен цирконий“, which hides nothing.
  const ownSilver = p.media.nodes.some((x) => /^925 сребро$/i.test((x.alt || '').trim()));
  const altFor = (m, value) => (/сребро/i.test(m) && !ownSilver ? `${m}, ${value.toLowerCase()}` : m);
  for (const k of keys) {
    const value = valueOf(k);
    const vs = p.variants.filter((v) => sOf(v) === value);
    if (!vs.length) { console.log('  no variants for', value); continue; }
    if (vs.every((v) => v.media.nodes.length)) { console.log(`  ${value}: already has its photos`); continue; } // safe to run again
    const media = [], upd = [];
    const urlFor = {};
    for (const m of new Set(vs.map(mOf))) {
      if (vs.filter((v) => mOf(v) === m).every((v) => v.media.nodes.length)) continue; // this metal has its photo
      const md = metalDirOf(m);
      const src = files[k][md] || (md === 'сребро' ? files[k]['бяло злато'] : null);
      if (!src) continue;
      const nn = basename(src).slice(0, 2);
      const name = `${lat(rel)}-${lat(lion ? `ochi ${k.replace('|', ' kamak ')}` : `${k} цирконий`)}-${METAL_LAT[md]}-${nn}.jpg`;
      const url = await upload(src, name);
      if (!media.some((x) => x.originalSource === url)) media.push({ originalSource: url, alt: altFor(m, value), mediaContentType: 'IMAGE' });
      urlFor[m] = url;
    }
    for (const v of vs) {
      const b = base[rest(v)];
      const input = { id: v.id, inventoryPolicy: 'CONTINUE', inventoryItem: { tracked: false, requiresShipping: true, ...(b?.sku ? { sku: b.sku } : {}) } };
      if (b) { input.price = b.price; input.compareAtPrice = b.compareAtPrice; }
      if (urlFor[mOf(v)]) input.mediaSrc = [urlFor[mOf(v)]];
      upd.push(input);
    }
    // alt must be the metal for every photo; one photo per metal, its variants all sizes.
    for (let i = 0; i < upd.length; i += 250) {
      const chunk = upd.slice(i, i + 250);
      const used = new Set(chunk.flatMap((x) => x.mediaSrc || []));
      const r = gql(`mutation($p:ID!,$m:[CreateMediaInput!],$v:[ProductVariantsBulkInput!]!){productVariantsBulkUpdate(productId:$p,media:$m,variants:$v){userErrors{field message}}}`,
        { p: p.id, m: media.filter((x) => used.has(x.originalSource) && !x.sent), v: chunk }).productVariantsBulkUpdate;
      if (r.userErrors.length) throw new Error(`${value}: ` + JSON.stringify(r.userErrors));
      for (const x of media) if (used.has(x.originalSource)) x.sent = true;
    }
    console.log(`  ${value}: ${vs.length} variants, ${media.length} photos`);
  }
}

// Replaces one product photo: new photo in, its variants moved, same position, checked, and only then the old one is
// deleted (a copy stays in out/stone-photos-2026-12-13/old). fileUpdate would need write_files, which the login lacks.
const MQ = `query($h:String!){productByHandle(handle:$h){media(first:250){nodes{id alt status ... on MediaImage{image{url}}}}
  variants(first:250){nodes{id media(first:5){nodes{id}}}}}}`;
async function swapMedia(handle, pid, old, url) {
  const keep = join(JPG, 'old'); mkdirSync(keep, { recursive: true });
  const img = await fetch(old.image.url);
  if (!img.ok) throw new Error('cannot save the old photo ' + old.image.url);
  writeFileSync(join(keep, basename(new URL(old.image.url).pathname)), Buffer.from(await img.arrayBuffer()));
  const before = gql(MQ, { h: handle }).productByHandle;
  const pos = before.media.nodes.findIndex((x) => x.id === old.id);
  const vs = before.variants.nodes.filter((v) => v.media.nodes.some((x) => x.id === old.id));
  const c = gql(`mutation($p:ID!,$m:[CreateMediaInput!]!){productCreateMedia(productId:$p,media:$m){media{id} mediaUserErrors{field message}}}`,
    { p: pid, m: [{ originalSource: url, alt: old.alt, mediaContentType: 'IMAGE' }] }).productCreateMedia;
  if (c.mediaUserErrors.length) throw new Error('new photo: ' + JSON.stringify(c.mediaUserErrors));
  const id = c.media[0].id;
  for (let i = 0; ; i++) {
    const st = gql(MQ, { h: handle }).productByHandle.media.nodes.find((x) => x.id === id)?.status;
    if (st === 'READY') break;
    if (st === 'FAILED' || i > 20) throw new Error(`new photo not ready (${st}), old one kept`);
    await new Promise((r) => setTimeout(r, 2000));
  }
  if (vs.length) {
    const r = gql(`mutation($p:ID!,$v:[ProductVariantsBulkInput!]!){productVariantsBulkUpdate(productId:$p,variants:$v){userErrors{field message}}}`,
      { p: pid, v: vs.map((v) => ({ id: v.id, mediaId: id })) }).productVariantsBulkUpdate;
    if (r.userErrors.length) throw new Error('variants: ' + JSON.stringify(r.userErrors));
  }
  const o = gql(`mutation($p:ID!,$m:[MoveInput!]!){productReorderMedia(id:$p,moves:$m){mediaUserErrors{message}}}`, { p: pid, m: [{ id, newPosition: String(pos) }] }).productReorderMedia;
  if (o.mediaUserErrors.length) throw new Error('order: ' + JSON.stringify(o.mediaUserErrors));
  const now = gql(MQ, { h: handle }).productByHandle.variants.nodes;
  if (now.some((v) => v.media.nodes.some((x) => x.id === old.id)) || vs.some((v) => !now.find((n) => n.id === v.id).media.nodes.some((x) => x.id === id))) throw new Error('variants still on the old photo, old one kept');
  const d = gql(`mutation($p:ID!,$m:[ID!]!){productDeleteMedia(productId:$p,mediaIds:$m){deletedMediaIds mediaUserErrors{message}}}`, { p: pid, m: [old.id] }).productDeleteMedia;
  if (d.mediaUserErrors.length) throw new Error('delete: ' + JSON.stringify(d.mediaUserErrors));
  cache['done|' + url] = id; save();
  console.log(`    replaced (${vs.length} variants, position ${pos + 1})`);
}

async function replace(rel, handle) {
  const p = product(handle);
  const dir = join(REP, rel);
  const fileName = (u) => basename(new URL(u).pathname).replace(/\.[a-z]+$/i, '').replace(/_[0-9a-f-]{36}$/i, '');
  const byName = {};
  for (const m of p.media.nodes) if (m.image) byName[fileName(m.image.url)] = m;
  for (const md of [...METAL_DIRS, 'сребро с патина']) {
    const d = join(dir, md);
    if (!existsSync(d)) continue;
    for (const f of readdirSync(d).filter((x) => /\.(png|jpe?g)$/i.test(x)).sort()) {
      const nn = f.slice(0, 2);
      const worn = /ръка|шията|китката|носен|ухото/.test(f);
      const colour = f.match(/ - (\S+ цирконий) - /)?.[1];
      const stem = `${lat(rel)}${colour ? '-' + lat(colour) : ''}-${METAL_LAT[md]}-${nn}${worn ? '-noseno' : ''}`;
      // 36–42: the old 01 / 02 were renamed „03 изправена и легнала“ / „04 изправени“ in the photo folders.
      const older = stem.replace(/-0([34])$/, (_, d) => `-0${d - 2}`);
      const m = byName[stem] || byName[older];
      if (!m) { console.log(`  ${handle}: no photo named ${stem} (${md}/${f}), skipped`); continue; }
      console.log(`  ${handle}: ${stem} ← ${md}/${f}`);
      if (!APPLY) continue;
      const url = await upload(join(d, f), `${stem}.jpg`);
      if (cache['done|' + url]) { console.log('    already replaced'); continue; }
      await swapMedia(handle, p.id, m, url);
    }
  }
}

const fail = (rel, e) => { console.log(`  FAILED ${rel}: ${String(e).slice(0, 300)} ${(e.stdout || '').slice(0, 600)}`); process.exitCode = 1; };
const jobs = (base) => Object.keys(MAP).filter((rel) => existsSync(join(base, rel)) && (!ONLY.length || ONLY.includes(MAP[rel])));
if (!ARGS.includes('--add-only')) {
  console.log('== 1 ЗАМЕНИ');
  for (const rel of jobs(REP)) await replace(rel, MAP[rel]).catch((e) => fail(rel, e));
}
if (!ARGS.includes('--replace-only')) {
  console.log('== 2 ДОБАВИ');
  for (const rel of jobs(ADD)) await addStones(rel, MAP[rel]).catch((e) => fail(rel, e));
}
