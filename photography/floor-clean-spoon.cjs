// Ажурна лъжичка (piece 30, „Лъжичка с халка“), 2026-12-14, owner's OK: the grey dot and the faint squares on the floor
// removed in all four metals. The floor (light, neutral, reached from the picture's edges) is smoothed, its faintest
// tones become the paper (251, 251, 253), the dots are filled from round them; the spoon itself is not touched.
// node photography/floor-clean-spoon.cjs <in.png> <out.png> <yellow.png>   (the outline is read from the yellow photo:
// silver's bright metal cannot be told from the paper; all four photos have the same outline)
const sharp = require('sharp');
(async () => {
  const [, , src, out, yellow] = process.argv, P = [251, 251, 253];
  const { data: d, info: { width: W, height: H } } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const g = await sharp(yellow).removeAlpha().raw().toBuffer();
  const n = W * H, floor = new Uint8Array(n), q = [];
  const light = (i) => { const k = i * 3, a = Math.min(g[k], g[k + 1], g[k + 2]), b = Math.max(g[k], g[k + 1], g[k + 2]); return a > 205 && b - a < 14; };
  const add = (i) => { if (!floor[i] && light(i)) { floor[i] = 1; q.push(i); } };
  for (let x = 0; x < W; x++) { add(x); add(n - 1 - x); } for (let y = 0; y < H; y++) { add(y * W); add(y * W + W - 1); }
  while (q.length) { const i = q.pop(), x = i % W; if (x) add(i - 1); if (x < W - 1) add(i + 1); if (i >= W) add(i - W); if (i < n - W) add(i + W); }
  // islands under 2500 px inside the floor are dots: floor too
  const seen = new Uint8Array(n); const dots = [];
  for (let s = 0; s < n; s++) if (!floor[s] && !seen[s]) { const isl = [s]; seen[s] = 1; for (let h = 0; h < isl.length; h++) { const i = isl[h], x = i % W; for (const j of [x ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < n && !floor[j] && !seen[j]) { seen[j] = 1; isl.push(j); } } if (isl.length < 2500) dots.push(...isl); }
  // the dot's own square (middle 975, 1282) and the mark at the top edge are paper
  const dirty = new Uint8Array(n); for (const i of dots) dirty[i] = 1;
  for (let y = 1250; y < 1314; y++) for (let x = 943; x < 1007; x++) dirty[y * W + x] = 1;
  for (let y = 0; y < 30; y++) for (let x = 940; x < 1030; x++) dirty[y * W + x] = 1;
  for (const i of dots) floor[i] = 1;
  // Bright metal can join the floor through a light edge: the spoon grown by 16 px and shrunk again closes those gaps,
  // and everything inside stays as it was.
  const ring = (from, r) => { const m = new Uint8Array(from); let cur = []; for (let i = 0; i < n; i++) if (m[i]) cur.push(i); for (let k = 0; k < r; k++) { const nx = []; for (const i of cur) for (const j of [i - 1, i + 1, i - W, i + W]) if (j >= 0 && j < n && !m[j]) { m[j] = 1; nx.push(j); } cur = nx; } return m; };
  { const grown = ring(floor.map((v) => 1 - v), 16), back = ring(grown.map((v) => 1 - v), 16); for (let i = 0; i < n; i++) if (!back[i]) floor[i] = 0; }
  const near = new Float32Array(n).fill(99); // distance to the spoon, up to 40 px
  { let cur = []; for (let i = 0; i < n; i++) if (!floor[i]) { near[i] = 0; cur.push(i); } for (let r = 1; r <= 40; r++) { const nx = []; for (const i of cur) for (const j of [i - 1, i + 1, i - W, i + W]) if (j >= 0 && j < n && near[j] === 99) { near[j] = r; nx.push(j); } cur = nx; } }
  const depth = new Float32Array(n); for (let i = 0; i < n; i++) if (floor[i] && !dirty[i]) depth[i] = Math.max(0, 251 - d[i * 3 + 1]);
  const w = new Float32Array(n); for (let i = 0; i < n; i++) w[i] = floor[i] && !dirty[i] ? 1 : 0;
  const blur = (a, r) => { for (let pass = 0; pass < 3; pass++) for (const [L, S, st, ls] of [[H, W, 1, W], [W, H, W, 1]]) for (let l = 0; l < L; l++) { let s = 0; const b = l * ls, t = new Float32Array(S); for (let k = -r; k < S; k++) { if (k + r < S) s += a[b + (k + r) * st]; if (k - r - 1 >= 0) s -= a[b + (k - r - 1) * st]; if (k >= 0) t[k] = s / (2 * r + 1); } for (let k = 0; k < S; k++) a[b + k * st] = t[k]; } return a; };
  const num = depth.slice(); blur(num, 9); const den = w.slice(); blur(den, 9);
  const o = Buffer.from(d);
  for (let i = 0; i < n; i++) if (floor[i]) {
    const sm = den[i] > 0.01 ? num[i] / den[i] : 0, t = Math.min(1, Math.max(0, (near[i] - 3) / 14));
    let v = dirty[i] ? sm : depth[i] * (1 - t) + sm * t;
    const c = Math.min(1, Math.max(0, (v - 3) / 9)); v = v * c * c * (3 - 2 * c);
    if (near[i] <= 2 && !dirty[i]) continue;
    for (let k = 0; k < 3; k++) o[i * 3 + k] = Math.round(P[k] - v);
  }
  await sharp(o, { raw: { width: W, height: H, channels: 3 } }).withMetadata({ icc: 'srgb' }).png().toFile(out);
})();
