# Piece 32 — „Сребърен комплект ветрило“ (working name; catalogue number to come)

Folder: `pictures for the website/32 Сребърен комплект ветрило - номер предстои/{Обеци, Висулка, Пръстен}`.
Raw photos (owner, 2026-11-27): earrings 55, 56, 57, 60; pendant 58, 59 (two duplicates moved to
`Висулка/чернови/повторени снимки`); ring 63, 64, 65, 67 (on the owner's hand), 68.

## The piece

- A set of three (owner, 2026-11-27: "yes they are set"): fan earrings, round "sunburst" pendant, round "flower" ring.
- Texture shared by all three: many narrow, hammered rays fanning out, each ending in a small ball; the rays are
  darkened (patina) in the raw photos, the raised parts bright.
- Earrings: half-circle fans, a cluster of beads at the top, English-lock clasp (60). Counts to make before a prompt.
- Pendant: round, open centre ringed by 11 beads (raw 58), large plain bail.
- Ring: round flower head on a plain polished band; open centre ringed by beads (about 8, count before a prompt).
  The empty centre is on purpose (owner, 2026-11-27). Made to size.
- Metals (owner, 2026-11-27): can be made in every metal, and with or without patina.
- Stones: none.

## Questions and answers

- 2026-11-27: ring centre empty on purpose; made to size; one set; every metal; with or without patina.
- 2026-11-27 (second round): **main photo B, silver with patina**; gold without patina is slightly matte (not
  mirror-polished); earrings sold as a pair, one on request by message; a chain can be added to the pendant (never
  say one is included).
- Worn photos: a feminine model hand (never the owner's), see `../prompts/03-yellow-hand.md` and the 2026-11-27 rule.

## Status

- 2026-11-27: raw photos filed; no credits spent.
- 2026-11-29/30: main 01 in silver with patina (B) for the ring (job 59164755, raw 65), pendant (a3153e51, raw 58) and
  earrings (50bd8561, raw 55): 9 credits; finished locally (background, frame c; the earrings' patina lightened toward
  raw 55). Saved in each piece's `сребро с патина`. The pendant has **11** balls round the centre (raw 58). Waiting for
  the owner's OK.
- 2026-11-30: ring worn photo (job 69a0ea8c, 3 credits): middle finger like raw 67, burgundy nails, oatmeal wool. Saved `Пръстен/сребро с патина/03 на ръка - сребро с патина.png`.
- 2026-12-01: gold versions (owner: "add the gold versions of the colors"), 0 credits: `photography/silver-to-gold.py` (BiRefNet outline, each pixel keeps its brightness and takes the gold colour) on the finished silver photo, then `gold-standard.cjs --metal yellow|rose --keep-sat` so the colour is F / the shop rose (check-photo colour passes; its "moved" note compares against the silver source and is not real: outside the outline every byte is kept). White gold = the bright silver photo (CLAUDE.md: silver is a copy of white). Made from the patina photo without the black patina (`--lift 0.6`; owner 2026-11-27: in gold slightly matte); white gold the same way. Saved in `жълто злато`, `розово злато`, `бяло злато`.
- 2026-12-01: owner: the ring's band "to bright not polished so it looks fake". Local, 0 credits: the band only (BiRefNet outline under the fan) got a mirror-polish S-curve on the silver patina photo (strength 7, mid 0.6, floor 70); the golds and white rebuilt in the band from that light pattern with the shop's gold/rose/white colours (lift 0.75), not by darkening (darkened yellow went olive). The fan is untouched. Old files in `Пръстен/чернови/преди полиране на халката 2026-12-01`. The checker's background-band note is old (the cut shadow at the left edge, same before the edit).
- 2026-12-01: owner: the ring "to big, i want it to look like the other": all four main photos scaled to 82% round the centre (piece now about 0.63 × 0.59 of the frame, like ring 28's 0.65 wide); the margin filled from the edge and softened. Old files in `Пръстен/чернови/преди уменшаване 2026-12-01`.
- 2026-12-01: owner: "edit the earrings and the pendant in this set too": pendant scaled to 82% (now 0.53 × 0.63 of the frame, like the ring), earrings to 85% (pair 0.63 wide), all four metals, margin filled from the edge and softened. The pendant's bail already reads polished, so no tone change. Old files in each piece's `чернови/преди уменшаване 2026-12-01`.

2026-12-01, pendant and earrings yellow/rose again (owner: polish wrong, patina still showing, spots, balls not polished enough):
the local gold-from-silver kept the patina's dark pattern. Two Nano Banana 2.1 4k edits from the pre-shrink silver-with-patina
photos (pendant job a57562da, earrings job 815c7a4e; 6 credits; set 32 now at its 18-credit cap): polished gold, no patina,
spots removed, balls mirror-polished; design checked zoomed (pendant 11 centre balls, earrings 3 balls each, strands unchanged).
Then gold-standard.cjs --metal yellow / rose on the AI file, bg-soft.cjs, 2048, shrunk as before (pendant 0.82, earrings 0.85);
check-photo pass (yellow 218,184,127 / rose 220,163,131). White left as it was (not asked; gold-standard white read washed out).
Old files in each piece's чернови/преди полиране 2026-12-01; AI originals in чернови.

2026-12-01, spots and bail (owner: spots still seen, the bail not polished; "I want it perfect"; then "do whatever you think is best"):
earrings: Nano Banana 2.1 4k edit eae632ae from the gold AI file: dark dots on the centre balls and dark specks gone, texture kept.
Pendant: edit fec461db rejected (it smoothed away the hammered relief, a design change); local despeckle/blur rejected (soft, blotchy);
edit 6ef03df7 with the silver photo as texture reference kept every hammer mark, removed the sandy grain, polished the bail;
locally only the darkest reflection specks on the 11 centre balls lifted (below 105, x0.55, ring round the hole). Then gold-standard
yellow/rose, bg-soft, 2048, shrink 0.82 / 0.85; check-photo pass. 9 credits; set 32 now at 27 (over the 18 cap, owner's go-ahead).
Old files in чернови/преди почистване на петна 2026-12-01. White not changed.

2026-12-01, holes cut out (owner: "spots everywhere ... there should be holes ... outline and cut ... every time"): gold-standard.cjs
had painted the cream paper seen through the openings gold, so the pieces read as solid plates. New photography/cutout-holes.py
(tiled BiRefNet outline of the AI 4k file; metal from gold-standard, every opening back to neutral paper with its own soft shading,
outer shadow kept): pendant 102 openings, earrings 95. Then bg-soft, shrink, far background evened; check-photo pass. No credits.
Old files in чернови/преди изрязване на дупките 2026-12-01. White not changed yet.

2026-12-01, owner approved the yellow/rose pendant and earrings ("now they are good"); white done the same way ("do it"):
metals-from-yellow.cjs from the approved cut-out yellow, then the metal (yellow's coloured pixels) given gamma 1.6 so it reads as
polished white metal on white paper like the ring's white (gold-standard --metal white alone came out pale and ghostly).
check-photo pass (168,163,164 / 164,160,160). Openings stay cut. Old files in чернови/преди новото бяло злато 2026-12-01. No credits.
- 2026-12-02: worn photos in the other metals (owner: "add the worn photos ... edit the colors"), 0 credits: ring 03 on the hand in yellow, rose, white (`worn-metals/worn-silver-to-gold.py plain`, box .32,.16,.68,.64). On Shopify.
