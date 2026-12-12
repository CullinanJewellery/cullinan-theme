# Pieces 44–48 (owner's raw photos, 2026-12-08, sent without text)

Folders: `pictures for the website/44 Обеци цвете`, `45 Пръстен с кръгове`, `46 Пръстен лъв`,
`47 Пръстен с овален камък`, `48 Пръстен морска звезда` (all „номер предстои“; working names, not product names).
Raw photos copied to each folder's `сурови снимки`. Item numbers, weights, sizes, prices: to come.

## What the raw photos show (examined zoomed in)

- **44 flower earrings** (raws 1–5): four loop petals in yellow gold, each a wide polished outer loop with a brushed
  satin inner loop; in the centre a small four-petal flower of white rhodium-plated gold with a tiny ball, and four
  rhodium stamens between the petals. No stones. English-lock (omega) backs.
- **45 ring with three circles** (raws 6–8, worn): three concentric circles whose left halves are rhodium with a single
  row of white zircons each; the right side is ONE thick, domed, polished yellow half-ring; two brushed satin teardrop
  ends meet in the middle over the circles.
- **46 lion ring** (raws 9–12, worn): sculpted lion's head with an engraved mane; two red zircon eyes, one white zircon
  at the mouth (three stones). A heavy, men's-style ring.
- **47 ring with an oval stone** (raws 13–14, worn): slim bypass ring, one oval white zircon in four prongs, below it
  one open teardrop loop.
- **48 starfish ring** (raws 15–16, worn): matte sandblasted starfish with tiny gold granules and pavé white zircons,
  framed by about nine curling polished wave petals.

## Decisions (no questions, owner 2026-11-30)

- Main photo: earrings lying side by side (pair 34–43's children's 65% does not apply: adult pieces, frame `c`, 76%);
  rings lying, seen from the front a little above (stone-ring standard). No standing photo.
- Worn photos copy the owner's hand photo (pose, crop, finger, turn); every hand a different woman's hand and nail
  colour: 45 warm mauve rose, 46 deep cherry red, 47 milky nude pink, 48 deep navy. **46 is worn on a woman's hand**
  (rule: worn photos on women's hands) although the ring looks like a men's piece; a man's hand can be made if the
  owner prefers. No worn photo for the earrings (none of the earring sets has one).
- Worn photos are yellow only for now; white and rose worn photos can be made locally later (as for ring 33).

## Steps, 2026-12-08

- Main yellow, Nano Banana 2.1 4k, raws cropped + ring A d3489c52 as look reference (15 credits): 44 19f6f987,
  45 57d2ae6c (rejected: right side drawn as seven thin wires), 46 ab6def25, 47 e3ce1002, 48 3797e3f0.
- 45 edits: 8a0c99c7 (rejected: still five wires, 3 credits); 8d239596 with a close crop of raw 598b84d1 as the design
  reference: one thick domed polished half-ring, used (3 credits).
- Worn, Nano Banana 2.1 4k (12 credits): 45 93bbfb07, 46 e76b9b9f, 47 8e50810b, 48 61e0b462. Fingers checked against
  the raws (45 third finger from the top; 46 ring finger; 47 little finger, leftmost; 48 ring finger).
- Finish: the AI floor was warm/pink and `bg-soft` left blocky patches round the shadow, so first the floor was made
  neutral (light, low-saturation pixels to grey at their own brightness), then `gold-standard.cjs --keep-sat`
  (46 `--keep-red`), `bg-even.cjs`, `frame-photo.cjs c`. check-photo: 45–48 pass; 44 "gold too deep" (207,175,122):
  the large brushed satin areas pull the mean down, by eye it matches the others; kept.
- White: `metals-from-yellow.cjs` (46 `--red-stone`); rose: `gold-standard --metal rose --keep-sat` on the neutral AI
  original, bg-even, frame c. All ten pass check-photo.
- Zoom check: 48 has one tiny irregular stone fragment beside the centre stone (about 10 px at 2048); left, a fix would
  cost 3 credits.
- Credits: 33 (15 + 3 + 3 + 12). Balance before: 67, after: about 34.
- Review sheet: `pictures for the website/нови бижута 44-48 - 2026-12-08.jpg`.

## Owner, 2026-12-08 (later): rings stand; lion on a man's hand

- "Don't make them lay i want them standing ... The lion one is a man jewelry." The lying main photos of 45, 47, 48
  (and 49, 50 of the next set) are replaced by standing ones in the pose of the owner's box photos.
- 45 standing: Nano Banana 2.1 4k, refs: approved 8d239596 (design), crop of box raw 55a475bb (media a5cf1603, pose),
  ring A d3489c52 (look): job 20f157ab, used. Same finish (floor neutral, keep-sat, bg-even, frame c; rose, white).
  All three pass check-photo. Lying photos moved to `чернови` as „заменена - лежаща“.
- 46 worn: man's hand, refs raw 74c1a084 (media 6e3356e4) + main ab6def25: job ce2c298c, used (hand hangs down
  instead of lying sideways as in the raw; ring, eyes and mouth stone checked zoomed in). Old woman's-hand photo in
  `чернови`.
- Credits 6; balance 1. Still to redo standing: 47, 48, 49, 50 (12 credits) when credits refill.

## Owner, 2026-12-09: standing photos from close-up box photos

- Owner bought credits; asked again for rings standing as in his box photos, and later: "make them at the beginning
  with the raw photo don't use the made ones". Tries with my finished photos as design reference came out as the old
  front view or changed the design (49 petals, 50 as three bands); a pose reference of ring A standing on its band made
  the rings stand but still changed 47 and 50 (39 credits for these tries, none used).
- The owner then sent six close-ups from the box (saved in each `сурови снимки` as „изправен отблизо <id>.jpg“).
  Prompt: "turn the first image into a studio photo, keep the ring and the angle exactly, remove the box, the ring
  stands on the bottom of its band", ring A d3489c52 only for standing-on-band and look (18 credits). Owner: 45, 46,
  51 good; 47 wrong (round stone, curls; not redone, owner), 48 not redone (owner).
- 52 came out side-on; redone with the close-up as the only reference and "keep the camera angle exactly as in this
  photo" (job 9f658937, 3 credits): matches.
- Finish as usual (neutral, gold-standard --keep-sat, 46 --keep-red, bg-even, frame c; rose gold-standard --metal rose;
  white metals-from-yellow, 46 --red-stone). All pass check-photo. Saved as 01 in all three metals for 45, 46, 51, 52;
  old 45/46 mains in `чернови` („заменена 2026-12-09“). Jobs: 45 f413bdb5, 46 8c8059c9, 51 7f662ded, 52 9f658937.
- Lesson: for standing photos give the owner's close-up as the photo to edit (the model keeps the ring and the angle);
  a pose reference or a finished photo as design source makes it redraw the ring.
- 47: owner chose the box-pose round's photo (c47, standing, oval stone, one teardrop loop): "make the edit for him
  too". Finished the same way, all checks pass; saved as 01 in the three metals (old mains in `чернови`). No new credits.
- 2026-12-09, worn photos 46, 49, 50, 51, 52 (owner's new rule, lesson 88; owner: "good, finish all five"): Nano Banana
  4k from his raw hand photo + raw box photo (jobs 49 b9ae1398, 50 d6bd0417, 51 9ce1c70e, 52 10d5cac7, 46 b3d584a4;
  15 credits). Yellow: gold-standard --box --hue 24,29 --turn -6 (46 --keep-red). Rose and white: metal-swap --hand
  on the finished yellow, kept only inside a hand-drawn ring outline (49, 51) or GrabCut inside that outline (46, 50,
  52; their gold is the skin's hue 14–18°, so hue alone turned the skin grey). Saved as „03 на ръка“ in the three
  metals; 46's old yellow 03 in `чернови`. Thin gold lines may remain at a few band edges in rose/white of 46 and 50.
- Re-check (owner: "check again if anything needs fixing"): the rose and white worn photos of 46, 49, 50, 51, 52 are
  not good enough. Band ends in shadow stay gold, and widening the area turns skin grey: in these AI pictures the gold
  has the skin's hue (14–18°), so no local colour rule tells them apart. Moved to each `чернови` as „за поправка - 03
  на ръка - …“ so they are not uploaded; the yellow worn photos stay.
- Option 2 (owner): fixing by hand outline, ring by ring (outline in photography/log/worn-hand-outlines-2026-12-09.json; low-hue metal-swap 9,14 inside it). 52 done and saved; 46, 49, 50, 51 done and saved 2026-12-10 (0 credits). 49 and 51 are openwork: the holes are drawn as `exc`; 51 uses the standard-hue swap scaled by how far it moved each pixel, plus `inc` strips for the solid rim and `skin` areas kept as they are. On a hand, rose is made with `metal-swap.cjs --relative` (without it the shaded metal turns orange-brown). The old „за поправка“ drafts stay in `чернови`.

## Item numbers and weights (owner, 2026-12-10)

44 Обеци цвете 1835, 6,30 g · 45 Пръстен с кръгове 2266, 6,90 g · 46 Пръстен лъв 1363, 9 g · 47 Пръстен с овален камък 2426, 2,70 g · 48 Пръстен морска звезда 2880, 5,50 g · 49 Пръстен цвете с два камъка 2530, 2,35 g · 50 Пръстен две халки 2791, 3,18 g · 51 Пръстен ажурен широк 2837, 5,45 g · 52 Мъжки пръстен с квадратен камък 2498, 4,90 g · 53 Обеци с овален камък 2428, 3,82 g (14K; item number goes in the SKU field).

## 50 Близост main photo (owner, 2026-12-12)

- Owner chose the lying photo 68f2a59a (first set) with one change: "the band at center becomes one", shown on a crop:
  the back of the ring, drawn as a yellow and a white hoop side by side, is one white band (as in his box photos).
- Edit d989f66b (3 credits) joined the white band at the V instead: not used (owner: "not that band the ring band").
- Edit 7ffcb0eb (3 credits, refs 68f2a59a + raw e25dd9be): back of the ring one white band; the model warmed every
  colour, so only the shank and the hole (hand polygon) were taken from it, gain-matched, into 68f2a59a.
- Finish: gold-standard --keep-sat (yellow, rose, white from the same composite), bg-soft, frame c (rose and white
  --like the yellow), low-saturation warm specks made neutral (not within 6 px of gold). check-photo: all pass
  (yellow 217,183,128; white 173,173,174; rose 219,162,131). The white band stays white in the rose and yellow versions.
- Saved in `чернови` as „01 основна снимка - … (чака одобрение)“, waiting for the owner's OK before the metal folders.
  The photo lies (owner's choice), although ring main photos normally stand.
- Owner: the background "looks not clean or flat". The AI paper had a grainy, mottled texture, strongest inside the
  shadow (bg-soft keeps the AI shadow as it is). Fixed locally: piece outline from edges + saturation (closed, filled);
  outside it the paper is exactly 251,251,253 and the shadow depth is smoothed (normalised blur, 6 px near the ring for
  the contact shadow, 30 px further out), neutral grey; the ring keeps its bytes. One gold speck inside the white band
  neutralised. check-photo passes (background 250–252). Lesson: check the shadow for grain at 8× contrast before showing.
- Owner approved 2026-12-12 ("yes they are ready add them for uploading"): moved to the metal folders as „01 основна снимка - … злато.png“. Близост now has main + worn in all three metals. The product (made 2026-12-12 with worn photos only) still needs the main photos added.

## 49 Лотос: main photo (2026-12-12)
- Owner chose Higgsfield job 7d2eb239 (standing, in a bowl) as the main photo. No credits: gold-standard --keep-sat
  for yellow/rose/white on the AI original; the bowl's rim and the grainy paper replaced by flat 251,251,253 with the
  AI shadow smoothed (piece mask from edges + saturation; the white leaf beside the small stone added to the mask by
  hand after the first pass flattened it); frame c (76%, 50/50). check-photo passes: yellow 216,181,126, white
  167,163,164, rose 219,162,130, background 252. The small stone's rhodium leaf stays white in every metal.
  Saved in чернови „(чака одобрение)“, waiting for the owner's OK.
- Owner approved 2026-12-12 ("yes they are ready add them for uploading"): moved to the metal folders as „01 основна снимка - … злато.png“. Лотос now has main + worn in all three metals; the product still needs the main photos added (first).

## 47: new main photo (2026-12-12)
- Owner chose Higgsfield job dbb2f344 (standing, side view, oval stone, one teardrop loop, open round band) to replace
  the 2026-12-09 main photo. Same finish as Лотос, 0 credits: gold-standard --keep-sat ×3 metals, bg-soft, shadow
  smoothed (the left white panel of the AI backdrop gone), stone's bright facets added to the piece mask, frame c.
  check-photo passes: yellow 217,182,125, white 166,162,163, rose 220,163,131, background 252. In чернови
  „изправен 2026-12-12 (чака одобрение)“; the current 01 photos stay until the owner's OK.
- Owner approved 2026-12-12 ("yes they are ready ... the older one remove it"): new photos are now 01 in the three metals; the replaced 01s (and the older 2026-12-09 replacements) moved to _стари снимки (не за качване) as „47 - заменена …“. Still missing for 47: white and rose worn photos. The product (Грация) needs its main photos replaced.
- 2026-12-12 worn white and rose (owner: "yes make the white and rose on hand"), 0 credits: metal-swap --hand (box 0.16,0.51,0.32,0.645, --hue 0,1, stone box; rose --relative) kept only inside a ring mask from hue 23–60° & saturation >0.12 (on this photo gold and skin separate by hue; the low-hue rule alone greyed the whole finger), largest component, holes filled, grown 4 px into non-skin pixels and 1 px elsewhere. In чернови „(чака одобрение)“.
- 47 worn white and rose approved 2026-12-12 („they are ready for uploading“) and moved to the metal folders: 47 complete.

## 45: new worn photo (2026-12-12)
- Owner: the existing worn photo (93bbfb07) "is not the model we have": use the website's main photo for the design and
  his raw worn photo for how it sits. Nano Banana 2.1 4k (3 credits, job eb0e9b6a): refs the approved yellow 01 (design)
  + raw 02 598b84d1 (size only). Woman's hand, middle finger at the base, deep burgundy nails, sage green linen.
  Yellow: gold-standard --only ring mask (hue 22–60°, sat >0.10, grown into non-skin) --turn -6, 0 px changed outside.
  White/rose: metal-swap --hand (box 0.37,0.40,0.60,0.565, --hue 0,1; rose --relative) inside the mask plus a drawn
  strip for the shaded band behind the right curl; leftover orange rim specks on white neutralised by hand. In чернови
  „03 на ръка - … - 2026-12-12 (чака одобрение)“; the old yellow 03 stays until the owner's OK.
- Owner approved 2026-12-12 ("yes they are ready add them for uploading"): new 03 in the three metals; old yellow 03 (93bbfb07) moved to _стари снимки. 45 complete; the product (Ехо) needs the worn photos updated.
