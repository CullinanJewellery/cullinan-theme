# Pieces 34–42 — nine pairs of earrings (names and catalogue numbers to come)

Folders: `pictures for the website/NN … - номер предстои/{сурови снимки, жълто злато, чернови}`.
Raw photos from the owner, 2026-12-06/07 (in each `сурови снимки`); examined zoomed in on 2026-12-07.

## The pieces (from the raw photos)

| No. | Folder name | What it is |
|---|---|---|
| 34 | Обеци безкрайност | Figure-eight (infinity) earrings, lever-back clasp; one half a white rhodium strip with a row of small stones, the other half plain polished yellow. |
| 35 | Обеци сърце с камък | Open heart, one round stone in claws inside, on a plain lever-back band; no rhodium. |
| 36 | Обеци халки с камъчета | Small huggie hoops, openwork front, small stones in rhodium settings between the openings; click hinge. |
| 37 | Обеци вълна с три камъка | Hoops whose front sweeps in an S-wave into a smooth leaf; a rhodium bar with 3 stones; hinged clasp. |
| 38 | Обеци двоен ред с камъчета | Huggies of two bands with a gap: a rhodium pavé row of stones above, a plain yellow band below. |
| 39 | Обеци гладки халки | Plain polished yellow huggies, flat even band, click hinge; hallmark inside. |
| 40 | Обеци халки с пет камъка | Huggies, 5 stones in yellow claws in a row; no rhodium. |
| 41 | Обеци халки с пет камъка в родий | Huggies, 5 small stones deep in a textured rhodium setting; rest yellow. (If 40 and 41 are one design in two finishes, merge.) |
| 42 | Обеци халки с три камъка | Slim huggies, 3 stones in yellow claws on the front; hallmark inside. |

- Stones: written as clear white zircons (цирконий) by the 2026-11-30 rule; not asked separately (owner 2026-11-30: no questions).
- Metals: yellow gold seen on all; white, rose and silver are made locally from the approved yellow (CLAUDE.md), once the owner approves.

## Status

- 2026-12-07: yellow main 01 for all nine (Nano Banana 2.1 4k, edit of a crop of the owner's pair photo, ring A as look).
  First round with ring G as stone reference: 34 drew ring G into the picture, 35 became a hanging lever-back, 37 and 41
  were redrawn as tall hoops with big stones, 42 stood upright and thick: redone without ring G and with "same camera
  angle and orientation as image 1, do not stand them upright" (lesson 86). Final jobs: 34 8c147943, 35 6091a89b,
  36 8fdbd7f4, 37 ab7083e9, 38 c49e7409, 39 e7ad523c, 40 bdffd826, 41 b85e4905, 42 27eaed06. Then gold-standard.cjs
  (F), bg-soft.cjs, frame-photo.cjs c (34, 35, 41 with --extend; 34/35 background then evened locally round the piece
  and shadow); check-photo yellow pass on all. 42 credits (14 calls). Sheet:
  `_за качване/обеци 34-42 - основни снимки 2026-12-07.jpg`. Waiting for the owner's OK.
- 2026-12-07 (later): owner approved 35 (hearts) and 39 (plain hoops) and asked for a standing photo of each: made from
  the approved photo (35 also with raw 01 for the pose; jobs 697e9ccc, 784846d6; 6 credits); the AI's pink paper made
  neutral before gold-standard (else it turned the floor gold), then bg-soft, frame c; on 35 the black rim at one foot
  turned dark gold and the gold reflections on the floor made grey. 42: the owner liked the first, rejected upright
  version (f7c97ad1), so it is the standing photo. Saved as `жълто злато/02 изправени - жълто злато.png` in 35, 39, 42.
  48 credits on 34–42 in all.
- 2026-12-07 (later still): owner rejected 42's standing photo ("the model is not the same"); moved to
  `42 …/чернови/02 изправени - отхвърлена от собственика (моделът не е същият).png`, nothing more on it. For 35 and 39
  the owner asked for the other colours, gold only (no silver): white and rose for 01 and 02, made locally (0 credits).
  White: metals-from-yellow.cjs -w, then the stones and paper put back from the yellow (pixels with saturation under 28).
  Rose: gold-standard.cjs --metal rose on the yellow final (metals-from-yellow's rose was too orange, blue about 110),
  then the floor and shadow put back from the yellow (saturation under 40, feathered; the rose run had tinted the
  shadow). check-photo white/rose pass on all eight. Saved in `бяло злато/` and `розово злато/` of 35 and 39.
- 2026-12-07 (evening): 41 standing photo. The owner's own upright picture (big stones, raised round claws, a flat side)
  was not the real piece: as a reference it leaked into both results (jobs dd655a42, 5c0b7259, rejected). Redone with
  the approved lying photo b85e4905 + a crop of raw 05 (the real earring standing in the box slot), pose in words: job
  b9faaa04 chosen (5 small stones deep in the textured rhodium strip, flat claws, yellow V notches, round hoop);
  cbd05047 came out square, rejected. gold-standard painted the warm contact shadow gold: fixed by taking
  gold-standard only where the AI original's hue is metal ((G-B)/(R-B) > 0.40, sat > 45) near the floor. Saved as
  `жълто злато/02 изправени - жълто злато.png`. 12 credits. Then remade the owner's way (zodiac openwork method):
  gold-standard --keep-sat on the AI original, bg-soft, frame c, shadow made neutral; old version in чернови.
- 2026-12-07: 38 standing (owner: "we need a stand one too", from raw 02, the earring standing): approved lying c49e7409
  + crop of raw 02, pose in words; job c1136fb5 chosen (two bands with a gap, pavé row in white claws, plain yellow
  band, round hoops); 65d0b8c1 rejected (read as three bands). --keep-sat finish, bg-soft, frame c, floor made neutral,
  jagged shadow edge softened (shadow only). 6 credits. Saved as `жълто злато/02 изправени - жълто злато.png`.
- 2026-12-07: 38, owner's new raw photo (raw 04 7b318a33: one earring standing, one lying) with "the model the same;
  remove scratches; claws in perfect position, the model staying the same". Edit of the raw crop as image 1 with
  ring A as light/gold only (lesson 54): job 200170e5 chosen (stone size as the raw); cf385e23 had bigger stones.
  --keep-sat finish, bg-soft, frame c, two specks on the plain band removed. Saved as
  `жълто злато/03 изправена и легнала - жълто злато.png`. 6 credits.
  White and rose of it (owner asked): white metals-from-yellow -w, rose gold-standard --metal rose --keep-sat on the
  yellow final; stones/floor taken back from the yellow only where bright (L > 130; the dark polish core would turn
  ragged black otherwise); the rose's darkest reflection rebuilt from the yellow with the local rose/yellow ratio.
  Saved in `бяло злато/` and `розово злато/` as `03 изправена и легнала - …`. 0 credits.
- 2026-12-07: 37, owner's new raw photos (1094df71 sharper, a2fe0116; one earring standing, one lying, on foam):
  same way as 38. Edit of the raw crop with ring A as light/gold only, sponge replaced by the off-white paper; job
  694af2f8 chosen (3 stones per bar in neat claws, the wave as the raw); ffeedb4a too saturated, softer stones.
  --keep-sat finish; white and rose made locally as for 38. Saved as `03 изправена и легнала - …` in all three
  metal folders. 6 credits.
- 2026-12-07: 36, owner's raw photo 20850fa5 (one earring standing, one lying, on bubble wrap): same way as 38.
  Edit of the raw crop with ring A as light/gold only; job 0e9b5e0c chosen (one stone per white four-claw setting,
  almond openings as the raw, neat claws); 411c1792 rejected (a setting drew two stones). --keep-sat finish; white
  and rose made locally as for 38. Saved as `03 изправена и легнала - …` in all three metal folders. 6 credits.
- 2026-12-07: 42, owner's new raw photos (06 559ac7cd used, 07 b5f65d32; one earring standing, one lying, on foam):
  same way as 38. Edit of the raw crop with ring A as light/gold only; job 7b2d6b75 chosen (3 small stones in yellow
  claws, the V ends of the stone row, both hoops the same size as the raw); 96d4969d rejected (lying hoop and its
  stones drawn bigger). --keep-sat finish; white and rose made locally as for 38. Saved as `03 изправена и легнала - …`
  in all three metal folders. 6 credits.
- 2026-12-07: 34, owner's new raw photos (04 30478c04, 05 e4bd87ae used; one earring upright in the box slot, one
  lying): same way as 38, the box replaced by paper with the upright earring standing on its own. Job a8a168fb chosen
  (infinity front, rhodium strand with its row of stones in neat claws, lever-back, both earrings the size of the raw);
  90324a97 rejected (lying earring drawn smaller). --keep-sat finish, frame c with --extend (tall pair; the shadow
  reaches the edge); white and rose made locally as for 38. Saved as `03 изправена и легнала - …` in all three metal
  folders. 6 credits.
- 2026-12-07: 40 standing pair: the owner sent a finished front picture of the pair ("remove the rhodium and the
  model is ready"; white claws, 856 px). rhodium-off.cjs on a 4k upscale (2 credits) did not work here: the stone
  ellipses showed as grey patches, claws half grey, gold spilled on the background; dropped. One Nano Banana 2.1 4k edit
  of the owner's picture, "change only the claws and rims to yellow gold" (job 47315859, 3 credits): the same model,
  all yellow. --keep-sat finish, bg-soft, frame c; white and rose made locally. Saved as `02 изправени - …` in all
  three metal folders; the owner's picture in чернови. 5 credits.
- 2026-12-07: 41, owner's new raw photos (06 83398197 used, 07 cc68b782; one standing, one lying, on foam): same way
  as 38. Job 4e384662 chosen (rhodium strip, 5 small stones, yellow V notches, as the raw); 8c65d784 rejected (no
  rhodium, big stones, standing earring mirrored). The AI drew some claw beads yellow (the real claws are in the
  rhodium): one edit "claw beads white rhodium, keep the V notches" (job a433fad7) fixed the standing earring; the
  four yellow beads left on the lying one made white locally (round gold spots enclosed by the white strip; the
  pointed notches kept). --keep-sat finish; white and rose made locally. Saved as `03 изправена и легнала - …` in all
  three metal folders. 9 credits.

## Weights and item numbers (owner, 2026-12-07)

The owner sent the nine finished pictures with weights in the same order, then ten item numbers; matched by order
(the tenth number and the 1,50 g weight are the butterfly hoops, still without a photo). 14K gold weight, grams.
Price by `tools/prices/rates.csv` today (14K over 1,20 g: 143 €/g, rounded up; before the Christmas −10%): for
reference only; prices are written by `tools/prices/update-prices.mjs` once the products exist (add the rows to
`weights.csv` under the products' final titles).

| No. | Item number (SKU) | 14K weight (g) | Price by weight (€) |
|---|---|---|---|
| 38 | 3192 | 1,95 | 279 |
| 40 | 2116 | 1,60 | 229 |
| 34 | 2162 | 1,70 | 244 |
| 35 | 2050 | 1,50 | 215 |
| 39 | 3148 | 1,33 | 191 |
| 37 | 2123 | 1,63 | 234 |
| 36 | 2840 | 1,65 | 236 |
| 41 | 2375 | 1,25 | 179 |
| 42 | 3099 | 1,55 | 222 |
| 43 (butterfly hoops, new) | 3097 | 1,50 | 215 |

- 40 is made both without and with rhodium, and with green and red stones as well as white (owner, 2026-12-07):
  variants „Без родий / С родий“ and stones „Бял / Зелен / Червен цирконий“ (CLAUDE.md stone rule).
- 2026-12-07: 37's lying earring had a pale grey-white patch on the band's right end (owner: "a white spot ... on all
  of the colors"): the patch given this photo's own gold per brightness (box round the band only, the floor kept),
  white and rose remade from it. Old yellow in чернови. 0 credits.
- 2026-12-07: 40 with rhodium: the owner's own picture (white claws), the 4k upscale d1abe8b3, finished the same way
  (keep-sat, bg-soft, frame c); yellow and rose saved as `02 изправени с родий - …` (white gold with rhodium looks the
  same as the plain white). 0 credits.
- 2026-12-07: 43, butterfly huggies (item 3097, 1.50 g): from the owner's picture (media 2adb4322) with ring A as style;
  job fbe4c413 chosen (6950c66c rejected: turned sideways, wrong shape). Finished keep-sat, bg-soft, frame c; white and
  rose locally. Saved as `01 основна снимка - …` in folder 43. 6 credits.
- 2026-12-07: 43 stones fixed (owner: "the stones ... have some problem"): they were milky with a doubled rim. One
  stones-only Nano Banana edit (job b334a7d9, ring G as stone reference), stones put back into the approved yellow
  (only colourless pixels inside the two stone boxes), white and rose remade from it. Old yellow in чернови. 3 credits.
- 2026-12-08: 40 with green and red stones (owner: the model also comes with green and red stones; „Зелен цирконий“,
  „Червен цирконий“). One Nano Banana 2.1 edit per colour of the approved standing yellow (jobs 9d1b978e green,
  df7bf85d red), only the stone pixels put back (the old stones' colourless pixels inside the piece plus the edit's
  stone colour; nothing outside the stones changed). The AI's white glare blotches in the red stones toned to light red.
  White and rose: the same stones put into the approved white and rose photos. With rhodium: the coloured yellow/rose
  plus the rhodium photo's white claws and stone rims (its colourless pixels round the stones, dark reflections kept).
  Saved as `02 изправени - {зелен,червен} цирконий - …` and `02 изправени с родий - {…} цирконий - …` (10 photos).
  check-photo fails the red ones only because it counts the red stones as metal; gold outside the stones measured
  unchanged (219,184,126 = approved). 6 credits.
- 2026-12-08: 43 in five stone colours (owner: "stones like that and blue pink and black"): green, red, blue, pink,
  black zirconia. One Nano Banana 2.1 edit per colour of the fixed yellow photo (jobs 41033be4 green, 3619fdc8 red,
  8903f22f blue, 1d0e33e7 pink, b816d89a black); only stone pixels put back (inside the two stone boxes, measured: no
  pixel changed outside them), the same stones put into the white and rose photos. Saved as
  `01 основна снимка - {зелен,червен,син,розов,черен} цирконий - …` (15 photos). 15 credits.
- 2026-12-08: 40 also in blue, pink and black zirconia (owner: "the same colours for pair 40 too"), made the same way
  as green and red (jobs debc6be7 blue, f7d235b9 pink, f54a8234 black). 15 photos: plain yellow/white/rose and with
  rhodium yellow/rose per colour. 9 credits.
- 2026-12-08: all earring photos 34-43 (87 files, every metal and stone colour; none worn) reframed from 76% to 65%
  of the larger side (owner: "i don't want them very big ... they are for kids"; my advice: 65%, not lower, so the
  stones still show on a phone). Scaled about the centre (all were already centred at 50/50); the added border fades
  the edge pixels into the paper (251,251,253) over about 55 px, so shadows that reached the edge die out softly
  (frame-photo.cjs --extend copied them into straight bands). The 76% files are in each pair's `чернови/рамка 76%`.
  Free.
- 2026-12-08 (owner: "the main photos ... should be the one that stands and the stones should be the white zircons
  for all of them, you can [remove] the ones that they lay on the ground too"): the flat lying `01 основна снимка`
  photos of 34-42 moved to each pair's `чернови/махнати - легнали 01` (13 files). Main photo now: `03 изправена и
  легнала` (one standing, one lying) for 34, 36, 37, 38, 41, 42; `02 изправени` for 35, 39, 40 (they have no
  standing-and-lying photo). 38 and 41: the old yellow-only `02 изправени` renamed `04 изправени` so it comes after
  the main photo. Stones: white zircon („Бял цирконий“) for every pair; only 40 and 43 also have the colours the
  owner asked for.

## 2026-12-12 — floor colour spots removed (36, 37, 38, 41, 42, 43; waiting for approval)

Owner: "earrings пеперуда, искрици, скреж, пътечка, листенце, венче they have spot on the backround that are seen ... the
color is seen and it looks bad". With the colour boosted 5×, the spots were warm gold/orange reflections lying on the white floor under
each hoop (strongest on Скреж and Пеперуда). Fix, free and local: BiRefNet (rembg `birefnet-general`) cut-out of the piece
from each yellow photo (it leaves the floor reflections outside); outside the cut-out every pixel keeps its brightness
(the shadow stays exactly as it was) and takes the paper's neutral tint (251, 251, 253); the piece's pixels are copied back
unchanged. The same mask is used for that photo's white and rose copies and for 43's stone-colour variants. 40 files saved in each
piece's `чернови` as „… - фон изчистен (чака одобрение).png“. Sheet: `Claude outputs/children-earrings-background-before-after.jpg`.

Approved by the owner on 2026-12-12 ("yes they are ready add them for uploading"). The 35 clean-floor photos are now in the metal folders. The old ones are in `_стари снимки (не за качване)` as „NN Name - заменена 2026-12-12 - …“.
