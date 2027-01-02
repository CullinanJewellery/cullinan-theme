import { gql, ok, get } from './gql.mjs';
const G = (n) => 'gid://shopify/MediaImage/' + n, arr = async (h, want) => { const p = get(h), ids = p.media.nodes.map((m) => m.id), w = want.map(G);
  if (!w.every((x) => ids.includes(x))) throw new Error(h + ' ids'); const o = [...w, ...ids.filter((i) => !w.includes(i))];
  ok(gql('mutation($p:ID!,$m:[MoveInput!]!){productReorderMedia(id:$p,moves:$m){job{id} mediaUserErrors{message}}}', { p: p.id, m: o.map((id, i) => ({ id, newPosition: String(i) })) }).productReorderMedia); return p; };
await arr('zhar-visulka', [76098548891988, 75512964219220, 76098582741332, 76098614329684, 75512964186452, 76098653258068, 76098684682580, 75512964251988, 76098720792916]);
const L = [[76098341765460, 76098380235092, 75428869243220], [76098416935252, 76098449441108, 75428869275988], [76098483323220, 76098517369172, 75428869308756]];
const l = await arr('luna-visulka', L.flatMap(([a, b, c]) => [c, b, a]));
ok(gql('mutation($p:ID!,$v:[ProductVariantsBulkInput!]!){productVariantsBulkUpdate(productId:$p,variants:$v){userErrors{message}}}', { p: l.id, v: l.variants.nodes.map((v) => ({ id: v.id, mediaId: G(L.find((x) => G(x[0]) === v.media.nodes[0].id)[2]) })) }).productVariantsBulkUpdate);
const m = get('molitva-krast');
ok(gql('mutation($p:ID!,$m:[ID!]!){productDeleteMedia(productId:$p,mediaIds:$m){deletedMediaIds mediaUserErrors{message}}}', { p: m.id, m: [75428994285908, 75428980425044, 75428980523348].map(G) }).productDeleteMedia);
for (const h of ['zhar-visulka', 'luna-visulka', 'molitva-krast']) { const p = get(h); console.log(h); p.media.nodes.slice(0, 9).forEach((x) => console.log('  ', x.alt, x.image.url.split('/').pop().slice(0, 62), p.variants.nodes.filter((v) => v.media.nodes[0]?.id === x.id).length)); }
