#!/usr/bin/env node
// Prices by weight (owner, 2026-11-26).
//
// Every variant's price = weight in grams x the euro-per-gram rate for its metal and weight band, rounded UP to the
// whole euro (owner's choice of 2026-11-18). Rates live in tools/prices/rates.csv, weights in tools/prices/weights.csv;
// the owner edits either file (Excel opens them) and runs this script.
//
//   node tools/prices/update-prices.mjs           shows every change, writes tools/prices/preview.csv, changes nothing
//   node tools/prices/update-prices.mjs --apply   writes the new prices (and any missing weights) to Shopify, and each
//                                                 collection's lowest gold price (where the price filter starts)
//
// Weights: a weight already entered in Shopify (custom.weight_g on the variant, else on the product) is the 14K gold
// weight and is never changed (owner, 2026-11-26: "if i add the weight of the jewelry it is on gold and don't change
// that"). Missing weights come from weights.csv (old site studio-cullinan.com, item number) and, with --apply, are
// written to the variant's custom.weight_g so the product page shows them ("if it is missing add it").
// Silver variants are priced on the GOLD weight with the silver rates (owner, 2026-11-26: "i don't want for the silver
// the weight ... make the price through the weight of the gold"); no weight is written to a silver variant.
// A variant with no known weight keeps its price.
//
// Sale (owner, 2026-12-02: Christmas -10% on all jewellery until 6 January): tools/prices/sale.csv holds the percent.
// While it is above 0, every variant's full price goes to „compare at“ (shown crossed out, with „(-10%)“ and the sale
// badge) and the price becomes the full price less the percent, rounded to the whole euro. Variants with no weight (and
// 18K) keep their full price and get the same sale. Percent 0 ends the sale: the full price comes back and „compare at“
// is cleared.
//   node tools/prices/update-prices.mjs --raise-unweighted 10 --apply
//                     one-off: raises by 10% (rounded up) the full price of every variant this script cannot price
//                     from a weight (owner, 2026-12-02: all prices 10% higher; the weighed ones through rates.csv).
//                     Never run it twice for one raise.
//
// Needs Shopify CLI, signed in once with:
//   shopify store auth --store 2fp38p-az.myshopify.com --scopes read_products,write_products

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const STORE = '2fp38p-az.myshopify.com';
const HERE = dirname(fileURLToPath(import.meta.url));
const APPLY = process.argv.includes('--apply');
const RAISE_AT = process.argv.indexOf('--raise-unweighted');
const RAISE = RAISE_AT > 0 ? Number(process.argv[RAISE_AT + 1]) / 100 : 0;
if (RAISE_AT > 0 && !(RAISE > 0 && RAISE < 1)) throw new Error('--raise-unweighted needs a percent, e.g. 10');
const TMP = mkdtempSync(join(tmpdir(), 'cj-prices-'));

// ---------- CSV (semicolon or comma separated, BOM tolerated, decimal comma or point) ----------
function readCsv(file) {
  const text = readFileSync(file, 'utf8').replace(/^﻿/, '');
  const lines = text.split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith('#'));
  const sep = (lines[0].match(/;/g) || []).length >= (lines[0].match(/,/g) || []).length ? ';' : ',';
  const split = (l) => {
    const out = []; let cur = ''; let q = false;
    for (const ch of l) {
      if (ch === '"') q = !q;
      else if (ch === sep && !q) { out.push(cur.trim()); cur = ''; }
      else cur += ch;
    }
    out.push(cur.trim());
    return out;
  };
  const head = split(lines[0]);
  return lines.slice(1).map((l) => Object.fromEntries(split(l).map((v, i) => [head[i], v])));
}
const num = (v) => {
  if (v == null) return null;
  const n = parseFloat(String(v).replace(',', '.').replace(/[^\d.]/g, ''));
  return Number.isFinite(n) ? n : null;
};

// ---------- rates ----------
// rates.csv columns: метал;от (г);до (г);евро на грам   (both limits included; first matching row wins)
// A row whose metal names „родий“ is the rhodium surcharge: euro per gram added to silver's rate for „925 сребро с
// родий“ (owner, 2026-11-29: "for the silver with rhodium ... add two euro [per gram] because the rhodium costs a lot").
const metalKey = (m) => { m = (m || '').toLowerCase(); return m.includes('родий') ? 'rhodium' : m.includes('сребро') ? 'silver' : 'gold'; };
const rates = readCsv(join(HERE, 'rates.csv')).map((r) => ({
  metal: metalKey(r['метал']),
  from: num(r['от (г)']) ?? 0,
  to: num(r['до (г)']) ?? Infinity,
  perGram: num(r['евро на грам']),
}));
// sale.csv: one row, column „намаление (%)“ (0 = no sale); „до“ is a note for people, the script does not read it.
const SALE = (num(readCsv(join(HERE, 'sale.csv'))[0]?.['намаление (%)']) ?? 0) / 100;
// Sale price (owner, 2026-12-06): the full price less the percent, rounded UP to the whole euro (180,18 -> 181);
// when that whole euro ends in 8 or 9, it becomes ...9,99 (188,23 -> 189 -> 189,99; 188 -> 189,99). Never at or above
// the full price (then the whole euro, else the exact price with cents). The badge shows the real percent.
const saleOf = (full) => {
  if (!(SALE > 0 && full > 0)) return full;
  const exact = Math.round(full * (1 - SALE) * 100) / 100;
  const whole = Math.ceil(exact);
  const last = whole % 10;
  const charm = last === 8 || last === 9 ? Math.round((whole - last + 9.99) * 100) / 100 : whole;
  // 2026-12-13: not when ...9,99 leaves almost no discount (20 -> 18 -> 19,99 showed „-0%“): then the whole euro.
  if (charm <= full * 0.97) return charm;
  if (whole < full) return whole;
  return exact;
};
// The variant's full price now: „compare at“ while a sale runs, else the price.
const fullNow = (v) => {
  const pr = Math.round(parseFloat(v.price)); const ca = v.compareAtPrice ? Math.round(parseFloat(v.compareAtPrice)) : 0;
  return ca > pr ? ca : pr;
};
// What to write so the variant shows `full` (with the sale if one runs); null when nothing changes.
function target(v, full) {
  const price = saleOf(full);
  const compare = SALE > 0 && full > 0 ? full : null;
  const nowPrice = Math.round(parseFloat(v.price) * 100) / 100;
  const nowCompare = v.compareAtPrice && parseFloat(v.compareAtPrice) > 0 ? Math.round(parseFloat(v.compareAtPrice)) : null;
  if (nowPrice === price && nowCompare === compare) return null;
  return { price: String(price), compareAtPrice: compare == null ? null : String(compare) };
}

function priceFor(metal, grams, rhodium = false) {
  const w = Math.round(grams * 100) / 100;
  const rate = rates.find((r) => r.metal === metal && w >= r.from && w <= r.to);
  if (!rate || !rate.perGram) return null;
  const extra = rhodium ? (rates.find((r) => r.metal === 'rhodium' && w >= r.from && w <= r.to)?.perGram ?? 0) : 0;
  return Math.ceil(Math.round(w * (rate.perGram + extra) * 100) / 100);
}

// ---------- weights.csv ----------
// columns: бижу;вариант;артикул;злато 14K (г);откъде   (14K gold weights only; silver is priced on them)
const table = readCsv(join(HERE, 'weights.csv'));
const norm = (s) => String(s || '').toLowerCase().replace(/[‐-―-]/g, '-').replace(/\s+/g, ' ').trim();
function tableWeight(product, variant) {
  const col = 'злато 14K (г)';
  const values = variant.selectedOptions.map((o) => o.value.toLowerCase());
  const rows = table.filter((r) => norm(r['бижу']) === norm(product.title));
  const exact = rows.find((r) => r['вариант'] && values.includes(r['вариант'].toLowerCase()));
  const general = rows.find((r) => !r['вариант']);
  return num((exact && exact[col]) || (general && general[col]));
}

// ---------- Shopify ----------
function shopify(queryFile, variables, mutate) {
  const varFile = join(TMP, 'vars.json');
  writeFileSync(varFile, JSON.stringify(variables));
  const args = ['store', 'execute', '--store', STORE, '--query-file', join(HERE, queryFile), '--variable-file', varFile, '--json', '--no-input'];
  if (mutate) args.push('--allow-mutations');
  const win = process.platform === 'win32';
  const out = execFileSync('shopify', win ? args.map((a) => (/\s/.test(a) ? `"${a}"` : a)) : args, { encoding: 'utf8', shell: process.platform === 'win32', maxBuffer: 64 * 1024 * 1024 });
  const json = JSON.parse(out.slice(out.indexOf('{')));
  return json.data ?? json;
}

function metalOf(variant) {
  const text = variant.selectedOptions.map((o) => o.value).join(' ').toLowerCase();
  if (text.includes('18к') || text.includes('18k')) return null; // 18K is not sold online (owner, 2026-11-26)
  if (text.includes('сребро') || text.includes('silver')) return 'silver';
  if (text.includes('злато') || text.includes('gold')) return 'gold';
  return null;
}

const products = [];
let cursor = null;
do {
  const d = shopify('price-data.graphql', { cursor }, false);
  products.push(...d.products.nodes);
  cursor = d.products.pageInfo.hasNextPage ? d.products.pageInfo.endCursor : null;
} while (cursor);
// Stone pieces have 144 and more variants since 2026-12-13 (Лъвско сърце 1728): the rest of each long list.
for (const p of products) {
  let pg = p.variants.pageInfo;
  while (pg.hasNextPage) {
    const v = shopify('more-variants.graphql', { id: p.id, cursor: pg.endCursor }, false).product.variants;
    p.variants.nodes.push(...v.nodes);
    pg = v.pageInfo;
  }
}

// Before writing, keep every variant's price as it is now (way back: tools/prices/prices-before-<date>.csv).
if (APPLY) {
  let day = new Date().toISOString().slice(0, 10);
  if (existsSync(join(HERE, `prices-before-${day}.csv`))) day = new Date().toISOString().slice(0, 16).replace(':', '');
  const back = [['бижу', 'вариант', 'артикул', 'цена', 'зачеркната цена', 'variant id']];
  for (const p of products) for (const v of p.variants.nodes) {
    back.push([p.title, v.selectedOptions.map((o) => o.value).join(' / '), v.sku || '', v.price, v.compareAtPrice || '', v.id]);
  }
  writeFileSync(join(HERE, `prices-before-${day}.csv`), '﻿' + back.map((r) => r.join(';')).join('\r\n') + '\r\n', 'utf8');
}

const goldMin = new Map(); // product id -> its lowest gold price after this run
const rows = [['бижу', 'вариант', 'метал', 'тегло (г)', 'откъде е теглото', 'цена сега', 'нова цена', 'промяна', 'зачеркната цена']];
const missing = [];
const plan = [];
const single = (x) => (/^\s*\d+(?:[.,]\d+)?\s*(?:г|гр|g)?\.?\s*$/i.test(x || '') ? num(x) : null);
// The options that are not the metal (size, stone…), so a silver variant finds the gold variant of the same size.
const sizeKey = (v) => v.selectedOptions.map((o) => o.value.toLowerCase()).filter((x) => !/злато|сребро|gold|silver/.test(x)).join('|');
for (const p of products) {
  const updates = [];
  const goldBySize = new Map();
  const ordered = [...p.variants.nodes].sort((a, b) => (metalOf(a) === 'gold' ? 0 : 1) - (metalOf(b) === 'gold' ? 0 : 1));
  for (const v of ordered) {
    const metal = metalOf(v);
    const label = v.selectedOptions.map((o) => o.value).join(' / ');
    // A variant priced by hand (no metal this script knows, or no weight): its full price, raised once with
    // --raise-unweighted, with the sale if one runs.
    const byHand = () => {
      const was = fullNow(v);
      const full = RAISE && was > 0 ? Math.ceil(Math.round(was * (1 + RAISE) * 100) / 100) : was;
      const t = target(v, full);
      if (metal === 'gold' && full > 0) goldMin.set(p.id, Math.min(goldMin.get(p.id) ?? Infinity, Math.floor(saleOf(full))));
      if (t) { updates.push({ id: v.id, ...t }); rows.push([p.title, label, 'по ръка', '', '', Math.round(parseFloat(v.price)), t.price, 'да', t.compareAtPrice ?? '']); }
    };
    if (!metal) { byHand(); continue; }
    let grams = null; let source = '';
    if (metal === 'gold') {
      // Only a single number counts („0,85 / 1,05“ on a product with two sizes falls through to weights.csv).
      const own = single(v.weight?.value) ?? single(p.weight?.value);
      if (own) { grams = own; source = 'Shopify'; }
      if (grams == null) { grams = tableWeight(p, v, 'gold'); source = grams ? 'weights.csv' : ''; }
      if (grams != null && !goldBySize.has(sizeKey(v))) goldBySize.set(sizeKey(v), grams);
    } else {
      grams = goldBySize.get(sizeKey(v)) ?? tableWeight(p, v, 'gold') ?? [...goldBySize.values()][0] ?? null;
      source = grams ? 'тегло на златото' : '';
    }
    if (grams == null) { byHand(); missing.push(`${p.title} — ${label}`); continue; }
    const rhodium = metal === 'silver' && v.selectedOptions.some((o) => o.value.toLowerCase().includes('родий'));
    const price = priceFor(metal, grams, rhodium);
    if (price == null) { missing.push(`${p.title} — ${label} (no rate for ${grams} g)`); continue; }
    const now = Math.round(parseFloat(v.price));
    const t = target(v, price);
    const shown = t ? String(t.price).replace('.', ',') : now;
    if (metal === 'gold' && price > 0) goldMin.set(p.id, Math.min(goldMin.get(p.id) ?? Infinity, Math.floor(saleOf(price))));
    rows.push([p.title, label, metal === 'gold' ? '14K злато' : rhodium ? 'сребро с родий' : 'сребро', String(grams).replace('.', ','), source, now, shown, t ? 'да' : '', SALE > 0 && price > 0 ? price : '']);
    const u = { id: v.id };
    if (t) { u.price = t.price; u.compareAtPrice = t.compareAtPrice; }
    if (metal === 'gold' && !v.weight?.value && source === 'weights.csv') {
      u.metafields = [{ namespace: 'custom', key: 'weight_g', type: 'single_line_text_field', value: String(grams).replace('.', ',') }];
    }
    if (u.price || u.metafields) updates.push(u);
  }
  if (updates.length) plan.push({ productId: p.id, title: p.title, variants: updates });
}

const csv = rows.map((r) => r.map((c) => (/[;"\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c)).join(';')).join('\r\n');
writeFileSync(join(HERE, 'preview.csv'), '﻿' + csv);
const priceChanges = plan.reduce((a, p) => a + p.variants.filter((v) => v.price).length, 0);
const weightAdds = plan.reduce((a, p) => a + p.variants.filter((v) => v.metafields).length, 0);
console.log(`Sale: ${Math.round(SALE * 100)}%${RAISE ? `; raising hand-priced variants by ${Math.round(RAISE * 100)}%` : ''}.`);
console.log(`${products.length} products; ${priceChanges} prices to change, ${weightAdds} missing weights to add; ${missing.length} variants with no weight (full price kept, sale applied).`);
console.log('Every variant with its old and new price: tools/prices/preview.csv');
if (missing.length) console.log('No weight yet:\n  ' + [...new Set(missing.map((m) => m.split(' — ')[0]))].join('\n  '));
const unused = table.filter((r) => !products.some((p) => norm(p.title) === norm(r['бижу'])));
if (unused.length) console.log('Rows in weights.csv that match no product title (check the spelling):\n  ' + unused.map((r) => r['бижу']).join('\n  '));

if (!APPLY) {
  console.log('\nNothing changed. Run again with --apply to write these prices to Shopify.');
} else {
  let errors = 0;
  for (const p of plan) {
    const errs = [];
    for (let i = 0; i < p.variants.length; i += 200) {
      const d = shopify('set-prices.graphql', { productId: p.productId, variants: p.variants.slice(i, i + 200) }, true);
      errs.push(...(d.productVariantsBulkUpdate?.userErrors || []));
    }
    if (errs.length) { errors++; console.log(`  ${p.title}: ${errs.map((e) => e.message).join('; ')}`); }
  }
  console.log(errors ? `Done with errors on ${errors} products (see above).` : `Done: ${plan.length} products updated.`);

  // The price filter starts at the cheapest gold piece, not €0 (owner, 2026-11-27): the lowest gold price of each
  // collection goes to its custom.gold_price_min, and of the whole shop to the shop's (snippets/facets.liquid).
  const sets = [];
  let shopId = null; let c = null;
  do {
    const d = shopify('collections.graphql', { cursor: c }, false);
    shopId = d.shop.id;
    for (const col of d.collections.nodes) {
      const mins = col.products.nodes.map((n) => goldMin.get(n.id)).filter((x) => x != null);
      if (mins.length && String(Math.min(...mins)) !== col.goldMin?.value) {
        sets.push({ ownerId: col.id, namespace: 'custom', key: 'gold_price_min', type: 'number_integer', value: String(Math.min(...mins)) });
      }
    }
    c = d.collections.pageInfo.hasNextPage ? d.collections.pageInfo.endCursor : null;
  } while (c);
  if (goldMin.size) sets.push({ ownerId: shopId, namespace: 'custom', key: 'gold_price_min', type: 'number_integer', value: String(Math.min(...goldMin.values())) });
  for (let i = 0; i < sets.length; i += 25) {
    const d = shopify('set-gold-min.graphql', { metafields: sets.slice(i, i + 25) }, true);
    const errs = d.metafieldsSet?.userErrors || [];
    if (errs.length) console.log('  lowest gold price: ' + errs.map((e) => e.message).join('; '));
  }
  console.log(`Lowest gold price written for ${sets.length} collections and the shop (the price filter starts there).`);
}
