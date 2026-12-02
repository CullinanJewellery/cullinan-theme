# Piece 31 — openwork silver bangle (name and catalogue number to come)

Not the same piece as `20-openwork-bangle.md` (gold, hand-engraved scrolls).
Folder: `pictures for the website/31 Ажурна сребърна гривна - номер предстои`; raw photos 49, 52, 53, 54 (owner,
2026-11-27). Examined on 2026-11-27. No credits spent.

## Owner's answers (2026-11-27)

- Sold in both versions shown (with patina and bright).
- **Slides over the hand** (no clasp). It has sizes; the owner will ask what they are (to come).
- Can be made in gold too.

## The piece (raw photos examined zoomed in, 2026-11-29)

- Kind: rigid round slip-on bangle, 925 silver, no stones; no hinge, clasp or opening in any photo.
- Profile: a gently domed band with a thin plain raised rim along the top and the bottom edge (a groove beside each
  rim). Width: about a fifth of the bangle's diameter in the photos (roughly 12–14 mm if the inner size is ~60 mm;
  ask the real figure).
- Face: pierced openwork of hand-engraved scrolls: C- and S-curls, acanthus leaves with engraved veins, long curving
  stems; background shows through the openings. Panels divided by plain smooth vertical blocks: one left of the
  centre and one at the right on the front (all four photos); the total round the bangle is not visible (ask).
- Inside: the far side shows the same pierced pattern from behind; a vertical joint line inside at the right (49, 54).
- Patina version (49, 54): black-grey in the engraved lines, the recesses and the grooves by the rims; raised scrolls,
  rims and plain blocks bright. Bright version (52, 53): silver all over, the openings only shaded; the raws have a
  cream cast from the light, not the metal.
- The construction looks very like piece 20 (gold): kept as a separate piece per the owner.
- All four raws are the same pose: lying on its side on a grey card, seen from the front a little above, the front
  panel facing the camera; this already matches `staging.md` (bangles lie tilted, decorated part to the camera).
  Best: **54** for the patina version (sharpest, clean contrast; 49 almost the same), **52** for the bright version
  (53 almost the same).

## Main photo (plan, no credits spent)

- Prompt draft: `../prompts/31-bangle-main.md` (an edit of raw 54, ring A for the look; lesson 54). 3 credits per
  version; the bright version a second photo only if the owner wants it.
- Silver is checked as white (`check-photo.cjs white`); light-tent wording (lesson 45) so the polished faces do not
  turn black, while the patina stays dark.

## Questions (owner, 2026-11-30: "don't ask me questions, do all of them": decided from the photos)

1. Which version is the main photo: with patina (like sets 32 and 33, B) or bright? And should the other version get
   its own photo (3 more credits), or is one photo enough?
2. Is the bright version plain silver or silver with rhodium (variants „925 сребро“ / „925 сребро с родий“)?
3. The sizes (inner diameter) and the band's width in mm.
4. How many plain blocks are there all round (two show on the front)?
5. Is a photo on the wrist wanted for this one now, or later?

## Status

- 2026-11-27: raw photos filed; questions answered; sizes to come.
- 2026-11-30: decided from the photos: both versions get a main photo (sold in both). Patina from raw 54 (job c15bf47a),
  bright plain silver („925 сребро“) from raw 52 (job 877e132a); 3 credits each. Finishing local: silver made neutral
  (the AI added a slight warm cast), a floating second shadow and background bands removed, bg-soft, frame c;
  check-photo white passes both; pattern checked against the raws zoomed in. Saved in `сребро с патина` and `сребро`;
  AI originals in `чернови`. Still to come from the owner: sizes and band width in mm; number of plain blocks.
- 2026-11-30: worn photo on the back of the wrist, patina version (job 3c9cf808, 3 credits); size as piece 20's wrist
  photo (owner: "use the one for the size that on the previous one"). Saved `сребро с патина/03 на китката - сребро с патина.png`.
- 2026-12-01: gold versions (owner: "add the gold versions of the colors"), 0 credits: `photography/silver-to-gold.py` (BiRefNet outline, each pixel keeps its brightness and takes the gold colour) on the finished silver photo, then `gold-standard.cjs --metal yellow|rose --keep-sat` so the colour is F / the shop rose (check-photo colour passes; its "moved" note compares against the silver source and is not real: outside the outline every byte is kept). White gold = the bright silver photo (CLAUDE.md: silver is a copy of white).
- 2026-12-02: worn photos in the other metals (owner: "add the worn photos ... edit the colors"), 0 credits: 03 on the wrist in yellow, rose, white (`worn-metals/worn-silver-to-gold.py grey`, sleeve dropped, box .30,.38,.60,.72) and plain silver = white. On Shopify.
