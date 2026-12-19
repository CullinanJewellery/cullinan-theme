# Photos ready for Shopify (2026-11-21)

**Uploaded 2026-11-22: all 87 products are live on Shopify (active), with these photos** (changelog 2026-11-22; generator `tools/products-csv.py`). New photos of a piece: re-run `tools/upload-copies.cjs`, upload to Files, edit the product.

**2026-12-19: chains 59 added to `_за качване`** (owner approved; `tools/upload-copies.cjs 59`): four bought 14K chains,
folders `Верижка 1` to `Верижка 4`, yellow gold only, main photo + worn. Called simply „Верижка“. No products yet: lengths
and prices still with the owner.

**2026-12-01: pieces 28–33 added to `_за качване`** (`tools/upload-copies.cjs 28` … `33`; the tool now also copies
„сребро с патина“ as `…-srebro-patina-NN.jpg`, alt text „925 сребро с патина“). Left out on purpose: ring 29's worn photo
(owner: stones in the wrong place; waiting for a new hand photo) and the stacked two-ring photo (not made). Not yet on
Shopify: these pieces have no products yet (names, prices, weights for the fork and sets 28/29 still with the owner).

**2026-12-02: worn photos of 28 (white, rose), 31, 32, 33 (yellow, rose, white; 31 also plain silver)** made, copied to
`_за качване` and added to their Shopify products (`tools/add-worn-28-33.mjs`, changelog 2026-12-02).

**Owner, 2026-11-22: everything is ready.** The new worn photos (set 21, every metal) and ring 05's fixed white and silver 01 were the last changes.

The list to start uploading from in the next session. A piece is **ready** when its main photo exists in every metal it
is offered in, the owner has approved it, and the 2026-11-20 spot-cleaning pass has been applied (background spots,
shadow blotches).
How to upload: `photography/upload-checklist.md` (Latin file names, alt text = the metal option value, a picture per
metal group). Product titles: `docs/product-names.md`.

Photo folders: `Pictures/PicturesForWebFaceInstagram/pictures for the website/<NN piece>/<metal>/`. In each metal
folder: `01 основна снимка` (main), then `02 …` (another angle) and `03 на ръка / на шията / на китката / носена`
(worn), when they exist. Silver uses its own `сребро` folder (a copy of white gold).

**2026-12-08: earrings 34–43 added to `_за качване` (owner: "i want to upload them ... the other session will upload
them").** Children's earrings, 14K gold, in yellow, white and rose. Copies made like `tools/upload-copies.cjs` (Latin
names, JPEG q92 4:4:4, at most 2048 px), renumbered so that in every folder `01` is the main photo. Stone colours and
pair 40's rhodium version are subfolders, like piece 22 (`<piece>/<цвят> цирконий/<metal>/`,
`<piece>/с родий/[<цвят> цирконий/]<metal>/`). Each piece folder has `Размери и тегло.txt` (item number, weight).
No silver, no worn photos. Product titles not chosen yet (`docs/product-names.md`): the folder names are working titles.
Prices: 14K price list (`tools/prices/rates.csv`), before the Christmas −10%.

| Folder | Item no. | Weight 14K | Price € | Stones / variants | Photos per metal |
|---|---|---|---|---|---|
| 34 Обеци безкрайност | 2162 | 1.70 g | 244 | бял цирконий | 01 |
| 35 Обеци сърце с камък | 2050 | 1.50 g | 215 | бял цирконий | 01 |
| 36 Обеци халки с камъчета | 2840 | 1.65 g | 236 | бял цирконий | 01 |
| 37 Обеци вълна с три камъка | 2123 | 1.63 g | 234 | бял цирконий | 01 |
| 38 Обеци двоен ред с камъчета | 3192 | 1.95 g | 279 | бял цирконий | 01 (yellow also 02) |
| 39 Обеци гладки халки | 3148 | 1.33 g | 191 | no stones | 01 |
| 40 Обеци халки с пет камъка | 2116 | 1.60 g | 229 | бял, зелен, червен, син, розов, черен цирконий; also „с родий“ (white claws; yellow and rose only, white gold with rhodium looks like plain white) | 01 |
| 41 Обеци халки с пет камъка в родий | 2375 | 1.25 g | 179 | бял цирконий (rhodium claws) | 01 (yellow also 02) |
| 42 Обеци халки с три камъка | 3099 | 1.55 g | 222 | бял цирконий | 01 |
| 43 Обеци халки с пеперуда | 3097 | 1.50 g | 215 | бял, зелен, червен, син, розов, черен цирконий | 01 |

## Replace in Shopify: Роза brooch, new main photo (2026-11-25)

The owner sent a new photo of the Роза brooch to replace the old main photo. Replace `01` in every metal on the Роза
product (same name, place and alt): `_за качване/24 Брошки - номер предстои/Роза/<metal>/24-broshki-roza-<metal>-01.jpg`
for жълто, бяло, розово and сребро (silver is the same as white). The `03` worn photos stay as they are.
The old `01` files are in `Роза/чернови/преди новата снимка 2026-11-25/`.

**Done 2026-11-25**: жълто, розово and бяло `01` replaced in place in Shopify Files (same name, alt, gallery position,
one product reference each; new sizes 236.73, 224.72 and 171.8 KB). Silver has no file of its own: its variants show
the white photo, so it changed with it.

## Replace in Shopify: new photos of 2026-11-23 and 2026-11-24

**Done 2026-11-25**: uploaded to Shopify (see the changelog entry of that day). 207 photos replaced in place
(Files → Replace: same name, alt and gallery position), 42 new `03` photos added to their 14 products with the
metal as alt text; silver skipped (the store uses the white photo for silver, and the silver copies are identical).
The list below is kept as the record.

**318 photos changed after the 2026-11-22 upload.** Take each one from
`pictures for the website/_за качване/<folder>/<metal>/` (Latin names, ready for Shopify, remade 2026-11-24 with
`tools/upload-copies.cjs`) and replace the photo of the same name on the product: same file name, same place in the
gallery, same alt text (the metal). Each row below is one piece; every metal listed is a separate file.

- Our own folders: every changed photo was changed **in place**; the old one is in the piece's `чернови` folder
  (`преди увеличението 2026-11-24`, `преди версия D 2026-11-24`, `преди чистите отвори 2026-11-23` / `2026-11-24`,
  `преди размазания ляв край 2026-11-24` for the leaf ring). The 55 old small copies `03 на шията … .1.jpg`
  (zodiacs, before the zoom) were moved to `чернови/преди увеличението 2026-11-24/`: do not upload them again.
- New files that did not exist before (nothing to replace, add them): the set 15 and 18 rings' `03` on the hand in
  white, rose and silver (2026-11-24); the set pendants', earrings' and rings' and Детелина / Колибри `03` in white,
  rose and silver (2026-11-23).

| Folder in `_за качване` (name without „ - номер предстои“) | Photos (metal folder) | Why |
|---|---|---|
| 06 Кръст с кант | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 07 Двустранен кръст | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 08 Гладък кръст | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 09 Малък кръст | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 12 Зодии / Близнаци - ажурен | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 12 Зодии / Близнаци - монета | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 zoomed x1.5 |
| 12 Зодии / Везни - ажурен | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 12 Зодии / Водолей - ажурен | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 12 Зодии / Дева - ажурен | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 12 Зодии / Дева - монета | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 zoomed x1.5 |
| 12 Зодии / Козирог - ажурен | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 12 Зодии / Козирог - монета | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 zoomed x1.5 |
| 12 Зодии / Лъв - ажурен | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 12 Зодии / Лъв - монета | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 zoomed x1.5 |
| 12 Зодии / Овен - ажурен | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 12 Зодии / Овен - монета | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 zoomed x1.5 |
| 12 Зодии / Рак - ажурен | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 12 Зодии / Рак - монета | 01 main: бяло, жълто, розово, сребро | 01 enlarged to 65% |
| 12 Зодии / Риби - ажурен | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 12 Зодии / Риби - монета | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 zoomed x1.5 |
| 12 Зодии / Скорпион - ажурен | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 12 Зодии / Скорпион - монета | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 zoomed x1.5 |
| 12 Зодии / Стрелец - ажурен | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 12 Зодии / Стрелец - монета | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 zoomed x1.5 |
| 12 Зодии / Телец - ажурен | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 12 Зодии / Телец - монета | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 zoomed x1.5 |
| 13 Нови висулки / Ангел | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | clean openings (23.11); 03 zoomed x1.5 |
| 13 Нови висулки / Богородица ажурна | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 13 Нови висулки / Богородица голям медальон | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 13 Нови висулки / Богородица малък медальон | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 zoomed x1.5 |
| 13 Нови висулки / Богородица с ореол | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 13 Нови висулки / Детелина | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 new in every metal (23.11) and zoomed x1.5 |
| 13 Нови висулки / Дърво с бели листа | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 13 Нови висулки / Дърво с възел | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | clean openings; 65%; 03 zoomed x1.5 |
| 13 Нови висулки / Дърво със сърца | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 zoomed x1.5 |
| 13 Нови висулки / Колибри | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 new in every metal (23.11) and zoomed x1.5 |
| 13 Нови висулки / Пчела | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | 01 enlarged to 65%; 03 zoomed x1.5 |
| 14 Комплект с перла / Висулка | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 15 Комплект с червен камък / Висулка | 03 worn: бяло, жълто, розово, сребро | 03 new in every metal (23.11) and zoomed x1.5 |
| 15 Комплект с червен камък / Обеци | 03 worn: бяло, жълто, розово, сребро | 03 new in every metal (23.11) and zoomed x1.5 |
| 15 Комплект с червен камък / Пръстен | 03 worn: бяло, жълто, розово, сребро | 03 on the hand: yellow new 23.11, white, rose, silver new 24.11 |
| 16 Комплект с листа / Висулка | 03 worn: бяло, жълто, розово, сребро | 03 new in every metal (23.11) and zoomed x1.5 |
| 16 Комплект с листа / Обеци | 03 worn: бяло, жълто, розово, сребро | 03 new in every metal (23.11) and zoomed x1.5 |
| 16 Комплект с листа / Пръстен | 01 main: бяло, жълто, розово, сребро; 03 worn: бяло, жълто, розово, сребро | remade: was blurred and cut on the left; 03 on the hand new in every metal (23.11) |
| 17 Комплект с венчелистче / Висулка | 03 worn: бяло, жълто, розово, сребро | 03 new in every metal (23.11) and zoomed x1.5 |
| 17 Комплект с венчелистче / Обеци | 03 worn: бяло, жълто, розово, сребро | 03 new in every metal (23.11) and zoomed x1.5 |
| 17 Комплект с венчелистче / Пръстен | 03 worn: бяло, жълто, розово, сребро | 03 on the hand new in every metal (23.11) |
| 18 Комплект с камък в обков / Висулка | 03 worn: бяло, жълто, розово, сребро | 03 new in every metal (23.11) and zoomed x1.5 |
| 18 Комплект с камък в обков / Обеци | 03 worn: бяло, жълто, розово, сребро | 03 new in every metal (23.11) and zoomed x1.5 |
| 18 Комплект с камък в обков / Пръстен | 03 worn: бяло, жълто, розово, сребро | 03 on the hand: yellow new 23.11, white, rose, silver new 24.11 |
| 19 Гривни с червен конец / 01 Две сърца | 01 main: бяло, жълто, розово | version D (owner); zoomed to the edge |
| 19 Гривни с червен конец / 02 Малък кръст | 01 main: бяло, жълто, розово | zoomed to the edge |
| 19 Гривни с червен конец / 03 Кръст с мрежа | 01 main: бяло, жълто, розово | zoomed to the edge |
| 19 Гривни с червен конец / 04 Кръст с камък | 01 main: бяло, жълто, розово | zoomed to the edge |
| 19 Гривни с червен конец / 05 Дърво на живота | 01 main: бяло, жълто, розово | zoomed to the edge |
| 19 Гривни с червен конец / 06 Дълъг гладък кръст | 01 main: бяло, жълто, розово | zoomed to the edge |
| 19 Гривни с червен конец / 07 Кръст с двойна линия | 01 main: бяло, жълто, розово | zoomed to the edge |
| 19 Гривни с червен конец / 08 Плочка | 01 main: бяло, жълто, розово | zoomed to the edge |
| 19 Гривни с червен конец / 09 Кръст с широки рамена | 01 main: бяло, жълто, розово | zoomed to the edge |
| 19 Гривни с червен конец / 10 Сърце | 01 main: бяло, жълто, розово | zoomed to the edge |
| 19 Гривни с червен конец / 11 Безкрайност | 01 main: бяло, жълто, розово | zoomed to the edge |
| 19 Гривни с червен конец / 12 Стъпки | 01 main: бяло, жълто, розово | zoomed to the edge |
| 19 Гривни с червен конец / 13 Цвете с камък | 01 main: бяло, жълто, розово | zoomed to the edge |
| 19 Гривни с червен конец / 14 Ажурен кръст | 01 main: бяло, жълто, розово | zoomed to the edge |
| 24 Брошки / Панделка с камък | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |
| 24 Брошки / Роза | 03 worn: бяло, жълто, розово, сребро | 03 zoomed x1.5 |


## Ready

| Folder | Pieces | Photos per metal | Notes |
|---|---|---|---|
| 01 Пръстен с топчета | 1 ring | 01, 02, 03 hand | ring A, the photo standard |
| 02 Пръстен с гранулация | 1 ring | 01, 02, 03 hand | |
| 03 Пръстен с камъчета | 1 ring | 01, 03 hand | |
| 04 Пръстен с един камък | 1 ring | 01, 03 hand | |
| 05 Пръстен спирала | 1 ring | 01, 03 hand | |
| 06 Кръст с кант | 1 cross | 01, 03 neck | |
| 07 Двустранен кръст | 1 cross | 01 side Б, 02 side А, 03 + 04 neck | |
| 08 Гладък кръст | 1 cross | 01, 03 neck | |
| 09 Малък кръст | 1 cross | 01, 03 neck | |
| 10 Пръстен с две халки | 1 ring | 01, 03 hand | |
| 11 Пръстен с камък в средата | 1 ring | 01, 03 hand | |
| 12 Зодии | 12 openwork (ажурен) + 11 coins (монета) | 01, 03 neck (Рак coin: 01 only) | no Везни or Водолей coin; openwork 01 photos remade 2026-11-21 from the AI originals, the frames' channels open (neck photos not changed) |
| 13 Нови висулки | Ангел, Богородица ажурна, Богородица голям медальон, Богородица малък медальон, Богородица с ореол, Дърво с бели листа, Дърво с възел, Дърво със сърца, Пчела | 01, 03 neck | |
| 13 Нови висулки | Детелина, Колибри | 01; 03 on the neck in every metal (2026-11-23) | real sizes not known yet |
| 14 Комплект с перла | pendant, earrings, ring | pendant 01, 02 front, 03 neck; earrings and ring 01 | |
| 15 Комплект с червен камък | pendant, earrings, ring | pendant 01, 02 side; earrings and ring 01; 03 worn in every metal | the ring's white and rose 03 made 2026-11-24 |
| 16 Комплект с листа | pendant, earrings, ring | 01 (ring also 02 from above); 03 worn in every metal (2026-11-23) | |
| 17 Комплект с венчелистче | pendant, earrings, ring | 01; 03 worn in every metal (2026-11-23) | |
| 18 Комплект с камък в обков | pendant, earrings, ring | 01; 03 worn in every metal | the ring's white and rose 03 made 2026-11-24; the ring's stone is paler (owner accepted) |
| 19 Гривни с червен конец | 14 bracelets | 01, 03 wrist; yellow, white, rose | no silver photos (made in gold only); dust specks cleaned 2026-11-21, the cord untouched |
| 20 Ажурна гривна | 1 bangle | 01, 02 from above; yellow also 03 wrist | |
| 23 Нови кръстове | Кръст с шарка, Православен кръст, Разпятие | 01 (Православен and Разпятие also 02 back) | Православен кръст silver added 2026-11-21 (copy of white gold) |
| 24 Брошки | Панделка с камък, Роза | 01, 03 worn | |
| 25 Комплект цвете | pendant and earrings, each with white, green or red stone | 01 | |
| 26 Щипка за вратовръзка | 1 tie clip | 01 | |
| 21 Комплект с кръгове | pendant, earrings, ring (white; yellow and white; rose and white) | 01 and 03 in every metal (ring on the hand, earring on the ear, pendant on the neck) | worn photos approved 2026-11-21; white and rose-and-white 03 made from them 2026-11-22 (only the gold parts recoloured) |
| 22 Пръстен с шест зъба | 1 ring (white, green, red stone) | 01 | owner, 2026-11-21: the right ring |
| 27 Висулка куршум | 1 pendant | 01 | owner, 2026-11-21: no white beads; the current photos are right |

## Not ready

None (2026-11-21).


## Tidy before upload

- `.1.jpg` files (zodiac neck photos and others): the owner's smaller copies, made because the `.png` was too big for
  Shopify. **Upload the `.1.jpg` where one exists**, otherwise the `.png`; keep both.
- Weights and sizes for the product fields: `docs/weights-and-sizes.md`.
- Spot-cleaning backups are in each piece's `чернови/преди петната 2 2026-11-20/<metal>/` (the files as they were before
  this pass). 2026-11-21 backups: zodiacs `чернови/преди отворените канали 2026-11-21/`, rings 04 and 05
  `чернови/преди кремавите петна 2026-11-21/`, bracelets `чернови/преди праха 2026-11-21/`.
