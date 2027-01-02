import { execFileSync } from 'node:child_process'; import { writeFileSync, mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
const TMP = mkdtempSync(join(tmpdir(), 'cj-six-'));
export function gql(query, variables = {}) {
  const q = join(TMP, 'q.graphql'), v = join(TMP, 'v.json'); writeFileSync(q, query); writeFileSync(v, JSON.stringify(variables));
  const a = ['store', 'execute', '--store', '2fp38p-az.myshopify.com', '--query-file', q, '--variable-file', v, '--json', '--no-input']; if (/^\s*mutation/.test(query)) a.push('--allow-mutations');
  const out = execFileSync('shopify', a.map((x) => (/\s/.test(x) ? `"${x}"` : x)), { encoding: 'utf8', shell: true, stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 27 });
  const j = JSON.parse(out.slice(out.indexOf('{'))); if (j.errors || j.error) throw new Error(JSON.stringify(j)); return j.data ?? j; }
export const ok = (r, k = '') => { const e = r.mediaUserErrors || r.userErrors; if (e.length) throw new Error(k + JSON.stringify(e)); return r; };
export const Q = 'query($h:String!){productByHandle(handle:$h){id media(first:60){nodes{id alt status ... on MediaImage{image{url}}}} variants(first:100){nodes{id title media(first:2){nodes{id}}}}}}';
export const get = (h) => gql(Q, { h }).productByHandle;
