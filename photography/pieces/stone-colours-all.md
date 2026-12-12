# Six stone colours on every zircon piece (2026-12-12)

Owner: "i want to have the same amount of colors for every product that is with stone"; all 6 (бял, зелен, червен,
син, розов, черен цирконий), all zircon pieces; not pearls (Луна), not the multicoloured Лазур and Зора. After the test on
Капка and Искрици (log in 18-bezel-set.md) the owner chose the AI way: "they did't change anything on the model is going
to be the same for the others" and "yes they are good do the others the same way".

## Done
- Капка (висулка) and Искрици: approved, moved from чернови into the metal folders (35 files).
- 41 more pieces, 199 Nano Banana 2.1 edits at 2k (2 credits each, 398 credits; balance 2890 → 2492), pasted into
  every metal: 706 files, all in each piece's `чернови` as „… - {цвят} цирконий - {метал} (чака одобрение).png“.
  Not yet in the metal folders: waiting for the owner's OK (sheets: `Claude outputs/stone-colours-1-rings.jpg`,
  `-2-sets.jpg`, `-3-earrings-other.jpg`).
- Pieces: rings 03 Роса, 04 Искра, 05 Вихър, 10 Заедно, 11 Съзвездие, 22 Корона (only син/розов/черен; бял, зелен,
  червен exist), 45 Ехо, 47 Грация, 48 Морска звезда, 49 Лотос, 50 Близост, 51 Арабеска, 52 Граф; sets 15 Жар (red
  stone: бял/зелен/син/розов/черен), 16 Листопад, 17 Цвят, 18 Капка обеци и пръстен, 21 Орбита (жълто и бяло, розово и
  бяло, бяло); 19 Червен конец кръст с камък и цвете с камък; 24 Панделка; 25 Коледна звезда (only син/розов/черен);
  26 Щипка; 27 Куршум; 30 Лъжичка с камък (red); earrings 34 Безкрай, 35 Сърчице, 36 Венче, 37 Листенце, 38 Пътечка, 41 Скреж.
- Skipped, to tell the owner: Лъвско сърце (red and white stones together), pearls, Лазур, Зора; Пеперуда and Дъга
  already have six.

## Method (scripts: photography/stone-colour-mask.py, stone-colour-paste.py; jobs: photography/log/stone-colours-2026-12-12-jobs.txt)
1. Upload the approved yellow (or bicolour) main photo; prompt: "Change ONLY the colour of the clear white [red] stones
   ...: they become {colour} zirconia, crisp sharp facets, pin-point sparkle. Keep everything else pixel-identical".
2. Stone mask by consensus: align each AI result (phase correlation), Lab chroma change (L change for black); a pixel is
   stone where the second-smallest change of all colour versions is above 18 (9 for red stones). Works for red stones
   and white rhodium, where the old "neutral pixel" mask could not. Near-convex single stones get their hull filled
   (edge sparkles).
3. Paste only AI pixels inside the mask that are not metal-coloured (hue 8–30): the AI turned Орбита's white prongs
   yellow; with this rule every prong and bezel stays ours. Same pixels into every metal file.
4. Red-stone pieces: the old ruby seen through the openwork basket and at the girdle (found on the white-gold photo,
   which has no hue of its own) takes the new stone's colour.
Every piece checked zoomed in, in yellow, white, rose and silver.

## 2026-12-13
- Owner: "everything else is good": the 706 photos moved from чернови into the metal folders (checked, 0 problems).
- Лъвско сърце (46), owner: "make the colors with the free edit i want to have different options". Free local edit (no
  credits): the two red eyes in бял, зелен, син, розов, черен; the white stone in the mouth stays white. Lightness-rank
  recolour as in recol2 (references: Пеперуда's AI stones; white from the lion's own mouth stone); eye mask = red
  pixels, opened to drop the gold crevices, plus the pink rim round the highlight; the old ruby's red glint in the
  gold next to the eyes goes back to the metal's own colour. 15 photos (3 metals) in 46/чернови „(чака одобрение)“;
  sheet `Claude outputs/stone-colours-46-lion.jpg`.

- Lion, owner: the mouth stone in different colours too, so the customer chooses both; both eyes always the same colour.
  Every combination, free edit: eyes (червен, бял, зелен, син, розов, черен) × mouth stone (бял, зелен, червен, син,
  розов, черен) = 36 per metal, 105 new photos, „01 основна снимка - очи {цвят}, камък {цвят} - {метал} (чака
  одобрение).png“ in 46/чернови; the eyes-only drafts went to чернови/очи само (заменени 2026-12-13). Mouth mask = the
  neutral stone pixels, opened and hole-filled. In Shopify this is two options: „Цвят на очите“ and „Камък в устата“.

## Still to do
Lion: approved and moved into the metal folders (105, 2026-12-13). Shopify work handed to another session: `Claude outputs/handoff-stone-colours-shopify.md`. Then the „Камък“ option with six colours on each product in Shopify (ask about prices).
