# Piece 33 — „Сребърен пръстен с вълни“ (working name; catalogue number to come)

Folder: `pictures for the website/33 Сребърен пръстен с вълни - номер предстои`.
Raw photos (owner, 2026-11-27): 66, 69, 70, 71, 74 (on paper; 70 and 74 show the hallmark inside), 72, 73 (on the
owner's hand).

## The piece

- Wide band: a smooth polished rim at the top and bottom; between them a strip of darkened, wavy, crumpled relief.
- The middle strip is fixed, it does not turn (owner, 2026-11-27). For women and men (owner: "both").
- Metals: like set 32, every metal, with or without patina (owner, 2026-11-27, said for the silver pieces).
- Stones: none.
- Owner, 2026-11-27 (second round): **main photo B, silver with patina**; in gold the wavy strip can stay matte.

## Status

- 2026-11-27: raw photos filed; no credits spent.
- 2026-11-29/30: main 01 in silver with patina (job 9aaf44fa, raw 66, 3 credits); finished locally (background, frame
  c, a seam on the band healed). Saved in `сребро с патина`. Waiting for the owner's OK.
- 2026-11-30: worn photo (job 2cd636d4, an edit fixing 0e9ce04d whose relief crossed the top rim; 6 credits): middle finger like raw 72, red nails, cream linen. Saved `сребро с патина/03 на ръка - сребро с патина.png`.
- 2026-11-30 (later): owner: "looks huge"; made smaller (job e1018cba, 3 credits), saved as 03; old one in `чернови`.
- 2026-12-01: owner: "the ring have holes and scratches make them dissapear but keep the model the same". Nano Banana
  edit of the finished 01 (job b4307304, 3 credits) used only on the bottom rim and two pitted spots of the upper
  relief (soft mask, `scratchpad r33comp.py` logic); the relief, inside and outline keep the original's pixels.
  check-photo white passes. Old 01 and the AI file in `чернови`. 15 credits on this piece in all.
- 2026-12-01: old site: s633, silver 8.7 g (weights.csv: 14K estimated ×1.28 = 11.14 g).
- 2026-12-01: gold versions (owner: "add the gold versions of the colors"), 0 credits: `photography/silver-to-gold.py` (BiRefNet outline, each pixel keeps its brightness and takes the gold colour) on the finished silver photo, then `gold-standard.cjs --metal yellow|rose --keep-sat` so the colour is F / the shop rose (check-photo colour passes; its "moved" note compares against the silver source and is not real: outside the outline every byte is kept). White gold = the bright silver photo (CLAUDE.md: silver is a copy of white). Made from the patina photo without the black patina (`--lift 0.6`; owner 2026-11-27: in gold slightly matte); white gold the same way. Saved in `жълто злато`, `розово злато`, `бяло злато`.
- 2026-12-02: worn photos in the other metals (owner: "add the worn photos ... edit the colors"), 0 credits: 03 on the hand in yellow, rose, white (`worn-metals/worn-silver-to-gold.py plain`, box .36,.38,.62,.60). On Shopify.
