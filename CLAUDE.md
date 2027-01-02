# Cullinan Jewellery — Shopify theme

Entry point. Short on purpose: details live in `docs/` (see "What to read"). The full previous version of this file,
with every measurement and decision up to 2026-10-04, is preserved verbatim in `docs/archive/CLAUDE-original.md`;
search it when you need the reason behind something, do not load it by default.

## The four chats (owner, 2027-01-02)

One chat per kind of work. When the owner types the words on the left, read that page first and follow it; common rules: `docs/chats/README.md`.

| The owner types | Read |
|---|---|
| **Start posts** (social media, videos, ads) | `docs/chats/posts.md` |
| **Start website** | `docs/chats/website.md` |
| **Start photos** (product photos for the site) | `docs/chats/photos.md` |
| **Start 3D** (models, printing, Blender) | `docs/chats/3d.md` |
| **Save** | `docs/chats/README.md`, „Save“ |

## The business

Cullinan Jewellery: handmade 14K and 18K gold jewellery (and silver 925), made in an atelier in Veliko Tarnovo,
Bulgaria, trading since 1991. The physical shop at бул. Васил Левски 21 is not the company's (owner, 2026-11-16). Roughly 4,000 designs exist (the owner's
figure; the old site, studio-cullinan.com, lists 2,038); a curated ~50 go online first.

- Customers: mostly Bulgarian women aged 30–55, buying for themselves or as gifts; local and regional first.
- **Goal (owner, 2026-10-04)**: an original, premium shop that makes the pieces desirable and lets Bulgarian customers
  buy with confidence. Cheaper pieces exist, but the good, more expensive pieces lead. No claim that design guarantees sales.
- Store currency EUR; customer-facing language Bulgarian; code, comments and commits in English.
- Instagram @cullinan_jewellery.bg; Facebook https://www.facebook.com/profile.php?id=61573474292352 (theme settings).
- The visible name comes from `shop.name`. Internal names `crown.css` / `newsletter--crown` are old identifiers; leave them.

## Facts the site may state

Only these, unless the owner confirms more. Never invent policies, prices, warranties, reviews or legal text.

- Since 1991; handmade in an atelier in Veliko Tarnovo; every piece starts as the atelier's own 3D model, finished by hand.
- Gold 14K (585) and 18K (750); silver 925 in three kinds (owner, 2026-11-25): plain, with white rhodium, or with patina
  (variants „925 сребро“, „925 сребро с родий“, „925 сребро с патина“; prices €0 until the owner sends them). **Only for pieces the owner names as made in silver (owner, 2026-12-14); every other new product is gold only.** Stones
  appraised by a specialist qualified at HRD Antwerp.
- White gold: polished, then rhodium plated as the last step, which makes it shine more; yellow and rose gold are
  polished (owner, 2026-10-12, from the atelier). Material cards may say each gold is „създадено да запазва
  блясъка си“ (owner's own wording, 2026-10-12).
- Engraving on request (name, date or message): **€12 for every piece** (owner, 2026-12-22); hidden product „Гравиране“ (handle gravirane); the 25-character limit is ours, not yet confirmed.
- A chain can be added to a pendant if the customer wants one, chosen like the parts of a set (owner, 2026-11-10); chain price and kinds not yet given, so never say a chain is included. **Owner, 2026-12-19:** four 14K yellow chains for the site (1.5 / 1.35 / 5 / 1.5 g; `photography/pieces/59-chains.md`); they are bought, not made by the atelier, so never call a chain handmade; yellow gold only for now (owner, same day), photos approved, called „Синджирче“ (fine) or „Синджир“ (heavier), never „верижка“ anywhere (owner, 2026-12-22; „Верижка“ before), no model names; lengths and prices still open.
- Some pieces are ready, others are made to order (owner, 2026-11-11, replacing „3–20 работни дни“ of 2026-11-03): pieces in
  stock arrive in 3–5 working days; made-to-order pieces arrive in 10–15 working days (owner: no separate 2 days). **Owner, 2026-12-01:** no stock counting; pieces the atelier always makes are ticked „Бърза доставка (3–5 дни)“ (product metafield custom.fast_delivery) and show 3–5 working days; every other piece shows 3–15 working days (replacing 10–15). **Owner, 2026-12-12 (latest):** every product line says 3–5; made to order is 3–20 working days in the policies, tab and FAQ. The
  product page line follows the variant's Shopify stock (quantity tracked and above 0 = in stock). A piece can be made
  with another stone, metal or size.
- Delivery with **Econt only** (owner, 2026-12-05: "only with econt not speedy") to an office or address in Bulgaria. **Owner, 2026-12-22:** Shopify
  Payments is set up and accepting card payments (Visa, Mastercard, Amex, Shop Pay, Apple/Google Pay); payouts to the
  company's Eurobank (Postbank) account from 26.12, weekly; one address document still to send. Cash on delivery is
  „Active“ in Admin but untested until the Econt contract (`docs/tasks.md` A2); no test order yet.
- The atelier cleans and repairs pieces after a sale (terms unknown; **not free**, owner 2026-12-01: never say free).
- **The shop is not ours (owner, 2026-11-16)**: its address, бул. Васил Левски 21, Велико Търново, stays in the footer;
  no "visit us", nothing in policies. **Owner, 2026-11-24**: the opening hours are back under the address (Пон – Пет
  09:30 – 19:00, Събота 10:00 – 18:00, Неделя почивен ден) and the address and the menu's „Магазин“ open the owner's Google
  Maps place („Бижутерия Кулинан ООД“). Phone +359 88 287 4895 is the owner's (call button, never printed).
- **Owner, 2026-11-02 (homepage trust row)**: every piece gets an individual certificate; 14 days to return or
  exchange; the parcel can be opened and tried before paying (преглед и тест); every piece has a warranty. Terms
  are in the draft return policy (owner, 2026-11-03, `docs/legal/returns-policy-draft.md`, not yet checked by the
  accountant): engraved pieces and pieces made in a stone, metal or size not offered on the site cannot be returned;
  the customer pays return shipping and a refused parcel, unless it is our mistake; warranty 14 days, covering a
  stone that falls out and a broken clasp; every customer period is 14 calendar days (owner: no more than the law); complaints answered within 2 working days;
  exchange: our mistake, we pay both ways; theirs, a piece of the same price or the same piece in another size (they
  pay the extra gold), delivery theirs; made-to-size or engraved pieces are not exchanged. The refund policy is **published** in Shopify (/policies/refund-policy, checked 2026-12-22), so its terms may be stated, worded as it words them.
- **Owner, 2026-11-11**: delivery is free on orders over €500; below that the price depends on the order (no figure
  given). Every piece arrives in a box. Resizing: some rings can be resized, some cannot (owner, 2026-12-22, replacing „cannot“ of 2026-11-16); never promise either; a wrong size is exchanged by the published refund policy. Stones (owner, 2026-12-14): „we work with all kind of stones“, customers can order whatever stone they want. (2026-11-30): most are synthetic;
  the coloured ones are believed to be cubic zirconia, written „цирконий“ („Бял / Червен / Зелен цирконий“, „в цвят рубин“
  only as a colour), never „рубин“ / „изумруд“ in a piece's own name or details. **Owner, 2026-12-13:** the menu and collections are called
  Рубини, Изумруди, Сапфири and hold the pieces with red, green and blue stones (real ones can be ordered); never rename
  them to „Червени / Зелени / Сини камъни“. No Christmas or New Year order deadline anywhere (the owner calls the customer). Every piece carries its
  hallmark (проба). Allergies (owner, 2026-11-21): the gold's ligature has no nickel, but the
  site never mentions nickel and never invites allergy questions ("i am not a doctor"). The FAQ says only: noble
  metals, every skin reacts in its own way, we take no responsibility for a skin's reaction. The promise band keeps „нежни към кожата“ (owner). Never „хипоалергенно“.
- **The company (registry printout, owner, 2026-11-16)**: „Кулинан Джулари“ ЕООД (CULLINAN JEWELRY Ltd.), ЕИК 208990435,
  registered 12.11.2026; seat: гр. Велико Търново 5000, бул. „Васил Левски“ № 21, вх. А, ет. 3, ап. 9 (registry since 04.12.2026, owner 2026-12-15; before: ул. „Баба Мота“ № 16). VAT: registered only under чл. 97а, ал. 1 ЗДДС (receiving Shopify's services from Ireland; act of 17.12.2026, owner), so it pays VAT on Shopify's bills but charges no VAT on sales and prices do not change; not fully VAT-registered (owner, 2026-11-16). Intended payments: cash on
  delivery and card (owner, 2026-11-16). Used only in the legal texts (docs/legal), never the manager's name.
- **Not confirmed, never claimed**: a delivery price figure, engraving price or limit, a named designer, a number of designs, "hypoallergenic".

## What this repository is

A fork of Shopify's **Dawn 16**, connected to the store through the GitHub integration. **Pushing to `main` updates
the draft theme automatically.** The theme is **unpublished** and the store is private: never publish the theme or
launch the store.

## Working agreements

- Every change is a real edit, committed with a clear message and pushed to `main` in the same pass (no need to ask).
  End commit messages with the attribution line the session provides.
- **Ask first** before: publishing the theme, changing currency, anything affecting checkout or payments, activating
  payment methods, or legal/policy text. Legal pages are handled with an accountant.
- Before editing, read the files you will change and the ones that depend on them; state what you found, what you will
  change file by file, and any assumption. If a request is ambiguous and the answer changes the work, ask.
- After a change, say what changed and what deliberately did not.
- Keep the owner's explicit instructions; an earlier decision (the owner's included) may be reversed when it works
  against the goal, but record the reason and the way back in `docs/changelog.md` and tell the owner plainly.
- Verify on desktop and phone (Cyrillic, variants, forms, navigation, keyboard, overflow). **Report local checks
  (mocks, scripts) separately from checks on the real Shopify preview.**
- Product titles are short symbolic names (owner, 2026-10-28; list in `docs/product-names.md`), the kind of piece in
  Product type; old catalogue codes belong in the SKU field.
- **Bulgarian copy (owner, 2026-10-04)**: natural, clear language that suits a jewellery atelier. No forced
  metaphors, no exaggerated promises, nothing that sounds translated from English.
- Keep detail in `docs/changelog.md`, not here.

## Shopify mechanics you must not skip

Full list in `docs/theme-guide.md` §1. The ones that have cost the most time:
- `git fetch` first; the theme editor commits back to `main` when the owner saves.
- A template that names a new setting, block type or select value must be pushed **after** its section, with a gap.
  Run `node tools/validate-templates.mjs` before pushing templates or section groups.
- Two to three minutes between pushes; re-send a dropped file with a byte changed.
- Pushed assets can be read at `https://2fp38p-az.myshopify.com/cdn/shop/t/2/assets/<file>?v=<anything>`; Liquid, JSON
  and locales can only be seen on a preview.
- Preview links expire; with the owner signed in, copy a new one in admin (Online Store → theme „…“ → Preview →
  preview bar „…“ → Copy preview link). Current (main, 2026-12-04):
  https://nrlev90hou9x0slh-107185537364.shopifypreview.com; experiments (Christmas) theme (fluid-sizes, 2026-12-04): https://3il9z0itpn3lja8x-107185537364.shopifypreview.com (expired; while signed in to admin, `https://2fp38p-az.myshopify.com/?preview_theme_id=207850340692` works; main is 202948182356). **Owner, 2026-12-19: the main theme is the one we use; the Christmas theme is no longer used, so main is not merged into `fluid-sizes` any more**

## How we work

- Inspect before building; reuse working components; avoid unrelated refactoring; one focused stage at a time with a
  brief update.
- **Every element gets a short written specification before code.**
- Structure can exist before content, navigation cannot: never link to an empty collection (one flagged exception:
  `docs/tasks.md` §E).
- Build every image slot empty and make sure the layout holds; no placeholder graphics or stock images. AI images are
  allowed when the owner makes and uploads them. **Nothing is ever burned into a photograph.**

## Product photo standard (owner, 2026-10-13)

The owner's model for every product photo is **ring A, „Пръстен с топчета“** (its yellow gold main photo is "perfect").
Every piece, in every metal, must look like that set: same background, light, shadow, size, centring and gold colour.
**Workflow (owner, 2026-10-14): `photography/workflow.md`.** Before every piece read `photography/staging.md` (how real
jewellery sits and is photographed, every kind) and `photography/lessons.md`; fill a sheet in `photography/pieces/`
from **every** raw photo examined zoomed in (counts of stones, beads, prongs; where rhodium starts and stops; what the
inside shows) and **ask the owner about anything not certain before spending a credit** (ring C: three stones drawn,
it has five). Prompts in `photography/prompts/`; check every result with `photography/check-photo.cjs` and by eye;
log each call in `photography/log/`; add new lessons after each piece. **Make yellow 01 first and wait for
the owner's OK** (comparison sheet: `photography/compare-sheet.cjs`) before the other four; raw photos by
`photography/raw-photo-guide.md` (Bulgarian, for the shop); the owner uploads with `photography/upload-checklist.md`. **Physically real**: stones face outward from
the metal; from inside a band only the small holes behind the stones show; stone rings lying down are tilted back
with the stones facing the camera (moonmagic).
Full recipe with the exact Higgsfield prompts: `photography/README.md` „Product photos: the ring A standard“. In short:
- **Editing is done in Higgsfield** (nano_banana_2, then upscale_image 4K); locally only crop, measure, copy.
  Exceptions the owner approved on 2026-10-14: `photography/gold-match.cjs` moves only the yellow gold to ring A's
  measured gold (no model hit it); `frame-photo.cjs` may extend a flat off-white border by copying its edge; and
  **white and rose are made with `photography/metal-swap.cjs` from the finished yellow photo**, changing only the
  metal's colour ("i just need the color to change, nothing else": a model's colour change redraws the whole photo).
  Worn photos (hand, body) get the same with `--hand` (on the new hand: `--hue` measured per photo, `--relative` for rose; lesson 39); the owner reviews each one: ask whether they like it and offer
  any further work that would make it look better (owner, 2026-10-14). `photography/bg-even.cjs` evens a tiled
  background (Nano Banana 4k tiles 2–3 levels apart) without touching the piece, its shadow or stones (owner, 2026-10-15);
  since 2026-10-18 (version 2) every background becomes ring A's measured 251, 251, 253, flooded in from the edges, so
  no rectangle stays round the piece (owner saw "a square behind them"; lesson 40).
  After a Nano Banana edit, `stone-clear.cjs` and `gold-match.cjs --target` put a stone's and the gold's colour back
  to the approved photo's (each edit drifts them; owner's OK, 2026-10-15). A piece made without rhodium that a
  photo shows white round the stones: `photography/rhodium-off.cjs` gives the setting the photo's own gold (owner,
  2026-10-19, ring C; lesson 41). A main photo flatter than ring A (shine under 212): `photography/polish-curve.cjs`
  then `gold-match.cjs` (owner's OK, 2026-10-20; lesson 43). **Every piece's metals are ring A's
  (owner, 2026-10-15):** yellow with `gold-match.cjs --target 209,167,111`, white and rose with `metal-swap.cjs`
  (ring A's measured white and rose), always with a `--stone` box round every stone so stones stay untouched.
- **Background** flat seamless off-white #FCFBFC edge to edge; **shadow** soft neutral grey, falling to the left, with
  a thin darker contact shadow; no gold tint on the floor.
- **Never change the jewellery (owner, 2026-10-13: "I did not say to change the jewelry")**: an edit changes only
  what the owner asked for (a colour, the background, the shadow). The piece stays exactly as it is in the photo being
  edited: same design, every ball and granule, thickness, size, angle and position. Check every result against the
  photo it came from, not only against the colour asked for.
- **Parts that are the same stay the same (owner, 2026-10-14)**: equal beads, stones, cups or links are equal in the
  photo; perspective may make the farther ones a little smaller, never bigger. Ring C's photo with bigger beads at
  the ends than beside the middle stone was rejected: "it is just making it worse".
- **Rhodium is clearly seen (owner, 2026-10-14: "that is why it is put on the jewelry")**: wherever the atelier put
  rhodium (e.g. the frame round each stone), it shows as a clear white area in every photo, never a hairline.
- **Everything sharp (owner, 2026-10-14)**: the whole piece in focus, like a focus-stacked catalogue photo, never a
  shallow depth of field. The models blur the ends and the back on their own, so every prompt says so and
  `check-photo.cjs` compares the ends' sharpness with the centre.
- **Stones: ask the owner what they are** before the first prompt for any piece with stones (ring C: zircons), so
  the photo shows that stone, never a random one (owner, 2026-10-14). **Every stone looks like a premium online
  jeweller's (owner, 2026-10-29, ring G: "from now on ... like that")**: crisp icy colourless white, sharp facets with
  dark pavilion contrast, pin-point sparkle, a little fire; never pink, lilac, grey or milky. Asked for in the first
  prompt, with ring G's finished photo as the stone reference, so it costs nothing extra; only if the stones still
  come out soft, a stones-only edit (3 credits) put back with `photography/stone-look.cjs` (lesson 56).
- **Gold**: rich, warm, deeply polished yellow, standard „F“ since 2026-11-17 (see below; 209, 167, 111 from 2026-11-12, between ring A's 208, 165, 114 and 2026-11-07's 210, 169, 109; ring A's polish is still the reference). One yellow for both 14K and 18K (owner, 2026-11-07: "they will be the same color"). **Rose gold** is 202, 152, 122 since 2026-11-07 (5% darker than ring A's; owner: "a little bit too bright"), before that matched
  ring A's rose. **White gold is a clean, neutral, bright white, no yellow, beige or champagne cast** (owner,
  2026-10-13: both rings' white looked yellowish; measured blue 13–20 below red). **White gold is the red ring's white since
  2026-11-07** (owner: "we should have a color for the white gold too"): made with `photography/metal-swap.cjs` from the look-matched yellow, then `photography/white-neutral.cjs` (`recolour-piece.cjs`; new pieces `metals-from-yellow.cjs`), matching the
  red ring (metal about 209, 204, 204 since 2026-11-12, 3% darker than before; owner: "too bright"); silver is its copy. New
  metals are made from the finished yellow photo of the same piece.
- **Five photos per piece (owner, 2026-10-14)**: yellow gold 01 standing (three-quarter view), 02 lying flat seen
  from above at 45°, 03 worn on a hand on ivory linen; white gold and rose gold 01 standing only. Silver uses the
  white gold photo. (Rings A, B, C were made with all three photos in every metal, before this.)
  **Every ring's main photo STANDS (owner, 2026-12-08: "Don't make them lay i want them standing", the pose of his
  box photos: upright, decorated top to the camera, seen from the front a little above); this replaces the lying
  stone-ring main photo of 2026-10-14 „A“.** Men's rings are worn on a man's hand (owner, 2026-12-08, lion ring).
  White and rose are made from the yellow main photo locally (free). **The look is Nano Banana 2.1's** (owner, 2026-10-14: ring C's
  job 1716a697 has the right gold, shadows and quality; the GPT Image 2.5 + `gold-match.cjs` photo did not). Ask for a
  raw phone photo of the piece lying flat (raw-photo guide) so the model copies the real layout
  (`photography/prompts/02-yellow-lying.md`, lesson 29). Name the stone type in prompts (ring C: clear,
  sparkling zircons, never milky). Yellow gold is never repainted with GPT Image 2.5 (it dulls the polish): a failed
  yellow is made again, and a photo the checker fails is never sent to the owner (`photography/lessons.md` 16–18).
- **The frame (owner, 2026-10-13: the same size and position for every piece)**: ring A's, applied by
  `photography/frame-photo.cjs` to every finished 4K file, never by eye. **Since 2026-11-05 every new main photo uses
  shot `c`: the piece centred exactly at 50% / 50%, 76% of the height (owner, 2026-11-07; 70% before), even if some shadow is cut** (owner, red ring:
  "from now on ... even if it cuts some of the shadow"; lesson 63). Older pieces, ring A's frame: 01 standing: the piece is 80.7% of the
  height, centred at 50% across / 51.3% down. 02 lying flat: 78% of the width, centred at 50% / 50.8%. 03 on the hand:
  not cropped. Output 2048 × 2048. Let Higgsfield make the piece smaller in the picture (about half the height) and
  let the script enlarge it: a piece generated large looks heavy (owner: ring B looked "fat").
- **On the hand the ring must look fine and real-sized** (about 1.2–1.5 mm band for a slim ring), never chunky or
  rough (owner, 2026-10-13). **New hand from ring B on (owner, 2026-10-16; ring A keeps its own):** a lot more
  feminine, a medium manicure that is visible but not long, the ring a little smaller so it looks elegant, zoomed out
  so the whole hand and all five nails show. Prompt: `photography/prompts/03-yellow-hand.md`.
- **Yellow gold is the standard „F“ since 2026-11-17 (owner: "use F"; measured about 218, 185, 128, shine p95 about 228)**:
  `photography/gold-standard.cjs` maps the metal's whole tone scale (five fixed gold colours at fixed brightness
  percentiles) on the **AI original** (the Higgsfield 4K file in `чернови`), never on an edited copy, so colour,
  brightness and polish match on every piece and nothing outside the metal changes (spill check). Then
  `photography/bg-soft.cjs` (paper exactly 251, 251, 253, the AI's whole shadow kept), `frame-photo.cjs c`,
  `check-photo.cjs yellow`. Pieces are redone one by one with the owner's OK (ring A first). Before: 209, 167, 111
  (2026-11-12) with `gold-match.cjs`, which moved only the mean colour (changelog 2026-11-17; research:
  `reports/Luxury gold photo standard.md`).
- **Design**: only from the owner's real photos of the piece; the style picture is never used as the design source
  (ring A's design leaked into ring B's hand photo once).
- Folders: `Pictures/PicturesForWebFaceInstagram/pictures for the website/NN Name - номер предстои/{metal, видео, чернови}`.
- **Credits: about 11.5 per piece, at most 18, finals at 4k (owner, 2026-10-14: "spend for the 9 pictures like 18
  credits"; then: "they need to be 4k, the quality looks better")**. Higgsfield Plus plan, 1,200 credits a month
  (since 2026-10-14; Starter, 270 a month, from 2026-10-06); check the balance before starting. Prices at 4k: Nano Banana 2/2.1 **3**, GPT Image 2.5
  (`gpt_image_2_5`, quality medium) **1.25**; at 2k 2 and 1; upscale 2 (not used: finals are made at 4k).
  The way, 5 photos at 4k (owner's choice 2026-10-14):
  1. The three yellow photos (standing, lying flat, hand): Nano Banana 2.1 at 4k, the piece from the raw photos and
     ring A's photo as style and gold reference in one step, piece at about half the height: 3 × 3 = 9.
  2. White and rose: **free**, `photography/metal-swap.cjs` on the finished yellow photo (owner, 2026-10-14: only the
     colour changes; GPT Image 2.5's "colour change" redrew the whole photo, lesson 31).
  3. Silver: free copy of white. So the credits go only on the yellow photos: about 9 for a plain band (three yellow),
     about 6 for a stone ring (lying main photo and the hand from the owner's phone photo); up to 18 with
     corrections. Stop and tell the owner before going over 18. Plus (1,200 a month, €59) gives well over 100 pieces;
     Starter (270 a month) gave about 20–23.
  Measure every result before the next step. Tell the owner the cost before a set and the credits used after it.
  History: ring B took about 133 over four rounds; ring C about 45 for the first set and about 54 more on 2026-10-14
  while the method was found (lessons 13–31).

## References (choose per question)

Sources of ideas, never templates. Do not copy any brand's wording, imagery, code, signature identity or exact
homepage order. Observations such as "luxury sites use small prices" or "few sections" are not universal rules:
readability, accessibility, our customers and our actual products come first.

| Question | Useful references |
|---|---|
| Premium presentation, product pages, service | Tiffany & Co., Van Cleef & Arpels, Ole Lynggaard Copenhagen, Pomellato, Jessica McCormack |
| Shop mechanics (buy box, cart, gallery, carousels) | moonmagic.com |
| Customer guidance, trust, buying information (delivery, payment, replacement), buttons and motion | hestiahome.bg |
| What Bulgarian customers compare with, prices in euros | Kirkorian Diamonds, Aristo Jewellery, ASTO Gold, Pomellato's Bulgarian store |

Measurements from the 2026-10-04 research are in the archive ("Reference sites, looked at live").

## Design in one paragraph

Direction C, "Мрамор", with the palette of 2026-10-06: white page, warm greige and soft blush bands, a muted blush
footer, espresso ink, black buttons with white labels, **Jost** for everything (self-hosted with Cyrillic): headings and names
in Jost 500, normal letters, since 2026-10-21 („Само Jost“; Prata before), the shop name in Bodoni Moda, square corners and square buttons, whole-number prices,
generous space. Deliberate exceptions (words over the hero photo, the ruby hero button, pure-black text in named places, brand-coloured
social buttons) are listed with reasons in `docs/design-system.md` §8. Things the owner likes
and wants kept: the colour circles on product cards, the material choice on the product page, the stones section,
the reviews section.

## What to read

| Task | Read |
|---|---|
| Any visual change (colour, type, buttons, spacing, imagery) | `docs/design-system.md` |
| Changing or adding a section, block, snippet or script | `docs/theme-guide.md` (and §1 before any push) |
| Why something is as it is; previous attempts | `docs/changelog.md`, then search `docs/archive/CLAUDE-original.md` |
| **„Прочети файла за предаване“ / "read the handover file"** | `docs/handover.md` |
| **„Прочети файла за предаване за постовете“ / the handover for posts and videos** | `photography/HANDOVER-posts-and-videos.md` |
| What to do next; owner decisions; admin data | `docs/tasks.md` |
| **Any post, picture or video for social media (owner, 2026-12-27: read it before starting, every time)** | `photography/READ-FIRST-posts-and-videos.md` |
| Photography | `photography/README.md` |
| Seeing swatches and buttons | Design System artifact https://claude.ai/artifact/FdjiCyjant7YY3qKoVoo9s (update it with `docs/design-system.md`) |

Do not read the whole archive into a session; open the part you need.

## Waiting on the owner (summary)

Weights for Корона and Листопад – обеци (prices by weight: `tools/prices/`, changelog 2026-11-26); returns policy for made-to-order pieces; delivery price below €500 (Admin shipping rates must match the €500 rule); engraving terms;
price range of the first fifty; which payment methods are enabled; product data and photographs. Details and the
Shopify-admin checklist: `docs/tasks.md`.
