# Changelog

Dated record of decisions, newest first. Each line says what changed and why in one or two sentences; the full
reasoning, measurements and verification notes of everything up to 2026-10-04 are in
`docs/archive/CLAUDE-original.md` (search for the component or date). **New detail goes here, not into CLAUDE.md.**

Marks: **(owner)** = the owner's explicit instruction; **(superseded)** = no longer current.

---

## 2026-12-28 — test theme: the owner's collection and product pages back

The owner did not like the new collection and product pages below either: "maybe what i need are things that are missing",
that is help to choose, to ask and to feel sure, not another look. Both pages are as before `23cd55ed`. Way back to the
new ones: `8d21d5c5`.

## 2026-12-28 — test theme: the owner's home page back, new collection and product pages

- **Home page:** the owner saw both of my home pages and said "i like mine better", so their own one is back unchanged
  (from `e129fb87`). Way back to the brand-like version: `418c51ab`; to the first idea A: `d3bb5172`. Their files are deleted.
- **Collection page:** words at the left and the home page's photo of that kind at the right (`cj-n-hero-photo.liquid`; a
  collection with its own picture in admin keeps it); filters closed at first, opened by the same button; four pieces in a
  row on a computer, three on a tablet, two on a phone; one large worn photo of a piece from that collection
  (`cj-n-worn.liquid`).
- **Product page:** photos from the left edge, the first one large and never an empty hole after the last; gold colour and
  carat side by side, stones in one row with a lower list, so „Добави в количката“ is about 510px higher at 1920 (1919 ->
  1405); the free-delivery bar is under the button; a new block about the atelier (`cj-n-story.liquid`), not on chains.
- Prices, products, menus and texts of the pieces are not changed. All styles are in `assets/cj-n.css`, loaded only on
  these two templates. **Way back:** `git revert` of the commits after `9868907f`.

## 2026-12-28 (test theme only) Home page rebuilt the way the big brands do it

- **Owner:** "the color changing is bad it look cheap look how the bigbrands are doing everything". The page-colour
  change (idea A's stone choice recoloured the header, stage, reviews and footer) was ours, not the brands'; removed.
- **Looked at live, computer and phone:** Tiffany, Van Cleef & Arpels, Pomellato, Boucheron, Ole Lynggaard (Messika's
  start page did not open). All of them: a white page whose colours never change; one worn close-up from edge to edge
  first, a white header over it, one line, one small button; serif headings of 24–32px (30px on Van Cleef's phone page);
  links in small spaced capitals 12–13px; categories as equal quiet photos; two large photos side by side; prices
  small and grey; colour only from the photos; one signature colour in a thin bar.
- **Now, in order:** worn „Луна – висулка“ (`cj-a-hero`) with four short buying lines; six kinds as quiet squares;
  „Дантела“ and „Магнолия“ large (`cj-a-duo`); eight selected pieces that slide; „Кой цвят е вашият?“ (six stones, three
  golds, changes only the ring, price and link); the stones on white; „Създайте своето бижу“ and the atelier
  (`cj-a-split`); collections; reviews. Headings Cormorant Garamond (from Google for the test), everything else Jost.
- The hero is NOT the glove picture the owner liked, because its ring „Перла“ is not in the shop yet.
- „-9%“ is hidden on this page's cards; the old price stays crossed out. Prices themselves are unchanged.
- **Way back** to the first version of idea A: `git checkout d3bb5172 -- assets sections templates/index.json layout/theme.liquid`.

## 2026-12-28 (later): TEST THEME ONLY: home page A, every size in % of the screen

Owner: "fix the sizes", then "work in % for the sizes not in px".
- `assets/cj-a.css`: on the home page 1rem is 0.6944% of the screen's width on a computer, 1.1% on a tablet, 2.6667% on a
  phone (never under 56.25% of the browser's letter size, so words stay readable). Photos, gaps and headings in vw. The
  page keeps one proportion on every screen; before, sizes stood still from 750 to 1440 and then grew by another rule.
- Calmer: headline, buttons, headings and gaps smaller; card photos lower so more pieces fit a screen; old price and
  percent on the cards bigger (they were 11px). Page content about 700px shorter at 1920.
- Way back: `git checkout f88f79d6 -- assets/cj-a.css`.

## 2026-12-28: TEST THEME ONLY (`fluid-sizes`): new home page, idea A „Кой цвят е вашият?“

Owner: a new design, only in the test theme; three ideas shown as pictures, picked A ("Build A"). Main is not touched.
- **Saved first:** the old test theme is the branch `backup/fluid-sizes-2026-12-28` (9ae3c3b5). Then the branch was made
  equal to `main` without the Christmas band, Christmas boxes and pop-up (052929c6, e129fb87).
- **The idea:** one ring (Искра) large on a coloured page; 6 stones and 3 golds change the ring, the price, the link to
  that exact variant and the colour of the header, reviews, buttons and footer. Below: trust line, kinds standing on a
  line, chosen pieces, stones as colour columns, „Създайте своето бижу“, worn pieces, more collections, how a piece is
  born, reviews (the same Judge.me block).
- **Files:** `sections/cj-a-*.liquid`, `snippets/cj-a-nav.liquid`, `snippets/cj-a-price.liquid` (lowest GOLD price, so a
  gold pendant never says its silver price), `assets/cj-a.css`, `assets/cj-a.js`, `assets/cj-a-*.webp|jpg`; small
  additions in `layout/theme.liquid` and `sections/header.liquid`, all only when `template == 'index'`.
- **Left out compared with main's home page** (as in the approved picture): the enquiry form, the social block, the
  promise band; the silver, zodiac and faith bands became tiles in „Още колекции“.
- **Open:** Ysabeau and Sofia Sans load from Google for the test; before this design is used for real they must become
  the theme's own files. Other pages keep the old look until the owner's OK. New texts have no English yet.
- **Way back (home page):** `git show origin/main:templates/index.json > templates/index.json`; whole theme: the backup branch.

## 2026-12-27: the hidden English address opens in Bulgarian

Owner, phone screenshot from the Shopify app: „Create your own piece“ above Bulgarian menu words. The app opened `/en`, the
unpublished English version. `layout/theme.liquid`: while a language is not published, its address goes to the same page
in Bulgarian; it stops by itself when English is published. To check English before that: any `/en` page with `?cj_en=1`.
Way back: remove the block above `theme-color`.

## 2026-12-27: customer account menu in Bulgarian; check for English words

Owner: "why in the menu the things are in english fix that and see if there are other things in english".
- Shopify, Content > Menus > Customer account main menu: „Orders, Profile“ renamed „Поръчки, Профил“. Way back: type the old names there. The English version will need „Orders“ / „Profile“ as translations.
- Checked on the main theme preview: 273 Bulgarian pages (135 products) scanned, no English menu words. Left: brand names, reviewers' names, and Judge.me words for screen readers.
- The hidden English version (`/en`, not published) has a half-translated menu („All пръстени“), because `tools/out/english/import-en.csv` is not imported (on hold, owner). No theme file changed.

## 2026-12-25: English texts for the products, collections and menus (prepared, not imported)

- **`tools/i18n/content_en.py`** holds the English for 137 products, 120 collections, the menus, page names and Google
  texts; **`tools/i18n/content_build.py`** turns Shopify's translation export into an import file and a review page
  (`tools/out/english/`), and stops when a number, a list line or a tag does not match the Bulgarian.
- Names: all translated (Morning Dew, Blossom, Frost, Arabesque, Leo), owner the same day: „i want them in english,
  everything that can be translated“; the first draft had symbolic names in Latin letters.
- Left out on purpose: product types, options and values, picture names and filters (the theme compares them in
  Bulgarian), the policies and the packing slip. The cookie message and the cash-on-delivery notes are in.
- **`snippets/cj-menu-key.liquid`**: the header's picture blocks find their menu item in English too. Bulgarian unchanged.
- Shopify's export has no texts of this theme (it is unpublished), so the home page and other theme-editor texts are not in it.
- Way back: nothing is in Shopify yet; revert this commit for the header.

## 2026-12-25 — English version, the theme part (hidden)

Owner: "yes do it" (names in Latin letters, continue the hidden English version).

- About 310 words typed in the theme now come from `locales/bg.json` / `locales/en.default.json` (`cullinan.ui.*`).
- Metals, stones, kinds and option names are translated only where they are shown: `snippets/cj-say.liquid`, and
  `window.cjSay` for scripts. In Shopify they stay Bulgarian, because the code reads them.
- English titles and descriptions for Google; the cart's Dawn words were still Bulgarian in the English file.
- The Bulgarian site is meant to read exactly as before: 257 saved pages compared, word for word.
- English stays unpublished. What is left: `docs/english.md`.
- Found, not changed: three unused option values with broken letters on „Червен конец – кръст с широки рамена“ (no
  variant uses them, customers do not see them).
- Lesson: two pushes 11 seconds apart, and the second was dropped by the store without an error.

Way back: `git revert` of the commits of this day named „Page words …“, „Metals, stones, kinds …“, „Scripts …“.

## 2026-12-25 — „Как да изберете бижу“ on the questions page **(owner)**

Owner: "why don't you add it in the question page". First topic of „Въпроси и отговори“: seven questions (ring, earrings, pendant, cross,
zodiac, bracelet with the red thread, set), each with a link to its collection; 41 questions in 9 topics. The words are in the page's Content (Admin),
copies in `docs/pages/`. The unused `cullinan.guide` words left the locales. Way back: delete the topic in the page.

## 2026-12-25 — Buying guides off the collections **(owner)**

Owner: "i don't like that to be there at all ... give me back the things that stay there before". The „Как да изберете …“ texts under
the pieces are gone from all 8 collections (snippet and styles deleted; the words stay in `locales`, `cullinan.guide`, for another
place). The foot of the collections is as before: pages, „Видяхте всички бижута“, the grey band. Never put a text under the grid again.
Way back: commit before this one.

## 2026-12-25 — Questions page, buying guides, two answers, English added hidden **(owner's yes)**

- New page „Въпроси и отговори“ (Admin → Pages, `/pages/въпроси-и-отговори`, visible, default template): 34 questions in 8 topics, the
  policy pages' look, a search field. Words live in the page's Content (Heading 2 = topic, Heading 3 = question); copy in
  `docs/pages/`. Theme: `cj-faq.liquid/.css/.js`, shown by `main-page.liquid` for this handle. Footer and Контакти link to it
  (before: `/pages/за-нас#vaprosi`); the policy pages list it under „Още условия“.
- „Как да изберете …“ under the pieces of 8 collections (`cj-collection-guide.liquid`, words in `locales`, Bulgarian and English).
- Product page questions: resizing is now „при някои може, при други – не“ (owner, 2026-12-22); payment names cards too.
- Settings → Languages: English added, **not published**, on no domain. Plan: `docs/english.md`.
- Way back: revert the commits; hide the page in Admin; remove English in Settings → Languages.

## 2026-12-25 — Google titles in the words people type **(owner)**

Owner wants to be found in Bulgarian, English and шльокавица. Google's suggestions (read live): „златен пръстен“, „златна висулка“,
„златна зодия овен“, „червен конец със злато“; „zlatni prasteni“ gives the Cyrillic suggestions, so no Latin spelling is needed.
`cj-seo.liquid`: „Арабеска – златен пръстен 14К“, „Златна зодия Овен – монета, висулка 14К“, „Златни пръстени – дамски и мъжки…“.
`header.liquid`: the shop's other names (Cullinan Jewellery, Кулинан Джулари) in the data for Google. **No hidden words**: Google's
spam policy lowers or removes sites for text only it can see. Way back: revert the commit.

## 2026-12-25 — Google titles and descriptions **(owner)**

Owner: "for the google of everything in the website ... is it good". The admin's search fields are empty on nearly every product and
collection, so Google got „Арабеска – Cullinan Jewelry“ and texts cut inside „Детайли“; contact, about and the policies shared one text.
New `snippets/cj-seo.liquid`, used by `layout/theme.liquid` and `snippets/meta-tags.liquid`: product titles name the kind and
metal („Арабеска – пръстен от 14К злато“), product descriptions stop before „Детайли“, main collections, pages and policies
have their own words, „Page 2“ is „страница 2“. Texts under 122 characters get a fact added (hand made in Veliko Tarnovo, Econt). A text typed in Admin still wins. Nothing visible on the pages changes.
Way back: revert the commit.

## 2026-12-25 — Full check of the site, phone and computer **(owner)**

Owner: "check everything ... i really meant everything". 242 addresses (every page, collection and product) measured on the
store at 390 and 1440 px: no sideways scroll, cut or outside texts, broken pictures, dead links or missing translations; the main pages,
menu, filters, cart panel, search and configurator also looked at. Fixed: `/collections` had the English title
„Collections“, now „Всички колекции“ (`templates/list-collections.json`; way back: that word). Found, for the owner: the
sale says −10% on all pieces, but rounded prices make it 5–9% on some variants of 42 pieces.
The owner keeps the prices and changes the words: the Christmas window now says „до −10% на всички бижута“
(`snippets/cj-sale-popup.liquid`; way back: remove „до“).

## 2026-12-25 — Product page, phones: the buy bar redesigned **(owner)**

Owner, with screenshots of „Венче“: the name, price and button at the bottom "look very bad the design is also ugly". Now
the piece's photo (in the chosen metal and stone), the name in ink, the price in bold with the old price beside it, and the
configurator's ruby button. Same behaviour (shows when the page's own button is off screen, asks for a size).
Later that day (owner: "when it is down it really bad"): on iPhone, once the browser hides its bottom toolbar, the bar sat on
the screen's edge; it now lifts its content by up to 28px then (`100dvh - 100svh`).
The same lift for the other things at a phone's foot: the configurator's finishing box, the reminder box and the filters'
buttons (`env(safe-area-inset-bottom)` is always 0 on this site: the viewport has no viewport-fit=cover).
`snippets/cj-buy-helpers.liquid`, `assets/crown.css` „Phone buy bar“. Way back: revert the commit.

## 2026-12-25 — Footer: „Последвайте в shop“ under the card logos **(owner)**

Owner: it "looks ugly where it stands and it is positioned bad". Shopify shows the button since Shopify Payments is on;
it stood in the newsletter column, touching the social circles. Now centred under the card logos (`sections/footer.liquid`,
`.footer__follow-on-shop--bottom` in `assets/section-footer.css`). To hide it: theme editor → Footer → Follow on Shop
off. Way back: revert the commit.

## 2026-12-25 — Selling check of the main pages: size asked in the configurator, homepage row led by the finer pieces

Owner: "for the others pages can you see if they are good and use more tactics and even for this one". Homepage,
collection, product page and cart looked at on computer and phone. Two changes:

- Configurator: the first size no longer looks chosen. The row says „изберете“, and „Добавете в количката“ asks „Моля,
  изберете размер.“ and goes to the sizes, as the product page has done since 2026-12-05 (`assets/cj-configurator.js`
  `sizePending` / `askSize`, `snippets/cj-config-panel.liquid`, `.is-pending` in the stylesheet).
- Homepage „Избрани бижута“ showed all products by name, so a €121 silver spoon came first. It now shows the collection
  `frontpage` (renamed from „Home page“ to „Избрани бижута“, order by hand): Арабеска, Орбита – обеци, Ехо, Лазур –
  пръстен, Магнолия, Прегръдка, Вечност – висулка, Крило – обеци. „Вижте всички“ still opens all pieces. To change the
  row: Admin → Products → Collections → Избрани бижута.

Way back: `templates/index.json` collection back to `all`; the old collection is in
`tools/out/frontpage-before-2026-12-25.json`; revert the configurator commit.

## 2026-12-25 — Configurator: low header, ruby circles on „01“ and „02“, tighter spacing

Owner: "remove the points from the first section … they take to much space … make it smaller and the point to be in
circles like the ones i want deleted … less space between the sections and the … stones and the metals and the sizes",
to make it easier to buy.

- `sections/cj-configurator.liquid`: the three header steps are gone; the small line, the name and the sentence stay.
- `assets/section-cj-configurator.css`: header a low band with smaller type; „01 Изберете бижу“ and „02 Вашето бижу“
  have the ruby breathing circles; smaller gaps between the parts, the choice rows and the circles, computers and
  phones. Tap targets keep their size (sizes 44px, circles 48px).
- `assets/cj-configurator.js`: the header steps' scrolling removed with them. Picking a piece still goes to „02“.

- Computers: narrower stone boxes, so six stones stand on one row (no lone sixth stone).
- Checked on the store, computer and 390px: header 438 → 186px and 388 → 155px; the choices begin 363px and 292px higher.

Way back: revert the four configurator commits of 2026-12-25.

## 2026-12-22 — Shopify Payments set up (owner, in Admin)

The owner completed Shopify Payments onboarding (company „Кулинан Джулари“ ЕООД, registry extract uploaded, ID
uploaded; residential-address document not yet). Status: „Accepting payments“; payouts to the company's Eurobank
Bulgaria (Postbank) EUR account, paused until 26.12 after the new account (normal). CLAUDE.md and tasks A2 updated.
Footer payment logos shown again (`payment_enable: true`; PayPal skipped in `sections/footer.liquid` while its account is incomplete; way back: set false). Not done yet: test order in Shopify Payments test mode, COD test after Econt.


## 2026-12-22 — „Синджир“ instead of „Верижка“ everywhere

Owner: "i don't want the name to be верижка no where i want it to be синджири, синджирче, синджир".
- Theme: every visible word („Добавете синджир“, „Подходящ синджир“, „Вижте синджирите“, „със синджир“, label
  „Синджир“); type checks accept `Синджир` (and still `Верижка`), the chains link uses collection `синджири`
  (falls back to `верижки`).
- Shopify (CLI): titles Синджирче (1, 2, 4) / Синджир (3, the heavier); type Синджир; texts and SEO titles; 53
  pendant texts „Продава се без синджир“; collection Верижки → Синджири (handle синджири, rule type = Синджир,
  SEO „Златни синджири“); the Висулки collection text; handles verizhka-N → sindzhirche-…/sindzhir-… with
  redirects; the admin field custom.verizhka named „Подходящ синджир“ (key kept). Main menu item renamed in Admin.
  Backup of the old texts: tools/out/chains-rename-before-2026-12-22.json.
- Way back: restore from that backup with productUpdate; rename collection and menu item back.


## 2026-12-22 — Full site check before launch

Owner: "do the full check of the site". On the real store (draft theme, signed-in preview):
- Scan of 397 pages (every product, collection, linked page, policy, cart, search): every page loads, no Liquid
  errors, no missing translations, no „Спиди“, „хипоалергенно“, nickel, free cleaning/repair, Christmas deadline or
  €0 price (the one „€0“ hit is the price slider's lower end). 135 products: all priced, all with photos, all with
  a type; no chain called handmade; no „рубин/изумруд“ in names. Every link works.
- 15 collections are empty (опал, оникс, топаз, цитрин, диаманти groups); nothing links to them. Left as they are.
- Google: all 241 products/collections/homepage have a description; the only duplicate title was the four chains →
  their SEO titles now name the links (Admin, `productUpdate seo.title`): издължени / правоъгълни / преплетени /
  квадратни брънки. Way back: set them back to „Верижка от 14К жълто злато“.
- Policies (shipping, terms, privacy, refund, legal notice) match the facts: Econt only, 3–5 / 3–20 days, free over
  €500, cash on delivery and card.
- Looked at on computer and phone (390px): homepage, collection, product page, menu, cart, configurator; no sideways
  overflow.
Still open for launch (not theme work): Econt contract → cash on delivery in Payments, Econt office delivery, a test
order; Shopify Payments; domain; „Гравиране“ on the Online Store channel; after 25 December the homepage „Коледа“
banner is out of season.


## 2026-12-22 — Engraving €12 on every piece; ring-size line follows the refund policy

Owner: "some can [be resized] some cannot, and if someone made a mistake he can choose another thing for the same
price … not for everything"; "engraving: 12 euro for everything, make the text box or by clicking on it"; "how is
the return policy not published yet, we made it". It is published (/policies/refund-policy); `docs/tasks.md` was
out of date. CLAUDE.md facts updated (resizing, engraving price, policy published).
- Ring sizes (product page `snippets/cj-buy-helpers.liquid`, configurator `snippets/cj-config-panel.liquid`): the
  line „Пръстените не могат да се преоразмеряват…“ becomes „Грешен размер? Пръстенът може да се замени до 14 дни,
  освен ако е с гравиране или по специална поръчка. Условия“ (link to the policy; its own exchange terms).
- Engraving: `snippets/cj-engraving.liquid` (row „Добавете гравиране +€12“, a tap opens a 25-character text box,
  hint, „Бижутата с гравиране не могат да бъдат върнати.“), placed above the add button (`snippets/buy-buttons.liquid`)
  and in the configurator's finishing box (`sections/cj-configurator.liquid` holder, `assets/cj-configurator.js`:
  total +€12, check, cart items). The €12 is a new hidden product „Гравиране“ (handle gravirane, type Услуга, no
  shipping, hidden from search), added as its own cart line with „Бижу“ and „Текст“; the piece's line gets
  „Гравиране: …“. Product page: `addWithEngraving` sends both in one request; empty text → „Моля, напишете текста
  за гравиране.“. Not for chains. Style `assets/crown.css` „Engraving“.
Way back: revert these commits and archive the product „Гравиране“.


## 2026-12-22 — Configurator (phones): the finishing box opens full screen

Owner: on phones „Добавете в количката“ opened a box "not fully up" (88% high, the page showing above it). Now,
under 750px, the box fills the screen (top 0, full height, above the sticky header), title and close at the top,
total and button at the foot with a soft shadow, the middle scrolls; safe areas respected.
`assets/section-cj-configurator.css`, last block. Way back: delete that block.


## 2026-12-22 — Rings: „Пръстените не могат да се преоразмеряват след изработка.“ under the sizes

Owner: more helpers where they are needed, not overdone, so customers are sure they chose everything as they
wanted. A look at the buying path: the costliest mistake left is a wrong ring size, and the rule (owner,
2026-11-16) was only in the FAQ. One quiet grey line under the ring sizes, product page
(`snippets/cj-buy-helpers.liquid`, added by script into the size row; style `assets/crown.css`) and configurator
(`snippets/cj-config-panel.liquid`, `.cj-config__size-note` in `assets/section-cj-configurator.css`). Only on
products whose type contains „Пръстен“. Looked at and not added: engraving and chain choices (terms, lengths and
prices not given yet), a returns line (policy not published).
Way back: remove the two note blocks and their styles.


## 2026-12-22 — Product page: only the size is required; „Вашият избор“ for choices left as they were

Owner: "in the product page it gets you back when you didn't pick anything, make it only for the size … and make the
things that appear when you add from the configurator appear when you add from the product page, for the default
picks".
- `assets/cj-natural-stones.js`: the stone is no longer required (since 2026-12-12 „Добави в количката“ sent the
  customer back to the stones with „Моля, изберете камък.“). The page starts with its stone chosen and shown;
  Лъвско сърце's eye and stone tiles show the starting pair; the stone panel still starts open.
- `snippets/cj-buy-helpers.liquid` (3) + `assets/crown.css` „Вашият избор“: the size check is unchanged; then, when a
  metal or stone row was never touched, a small box like the configurator's: photo, name, every choice (ruby dot
  after the ones left as they were), the one-line reminder, black „Добавете в количката“ (adds; the cart drawer opens
  as before) and outlined „Промени избора“ (scrolls to the first of them). Sheet from the bottom on phones, centred
  on computers; Escape and the shade close it. No box when every choice was touched; none in natural-stone mode.
Way back: revert this commit (the stone requirement returns with it).


## 2026-12-22 — Cart drawer (computers): reviews as one sliding row

Owner: "for computer the reviews in the cart looks not sized well and position is bad". Judge.me's cart widget put
the five reviews in three 138px columns (stars over three lines, words split). `assets/cullinan-cart.css`, from 750px:
a hairline and 2.4rem above, „Отзиви от клиенти“ in the „Може да ви харесат и“ heading style, one row of cards (72% of
the drawer, min 24rem) that slides and snaps, stars on one line, text up to four lines, „Отзив за магазина“ centred.
Then (same day, owner: "for phone make them slide like for computer") at every width, cards 82% wide on
phones so the next one peeks in. Way back: delete those two media blocks.


## 2026-12-22 — Configurator: pieces with very many choices

Owner: „Лъвско сърце“ has too many stone circles ("too much space"); "if there are so many options on some other
jewelry do the same … keep the style for everything the same, just for these ones with that much choice to be
different". A check of all pieces found one huge stone option (Лъвско сърце, 36 pairs „Очи X, камък Y“) and three
rings with 16–18 sizes (Вълна, Граф, Лъвско сърце).
- `snippets/cj-config-panel.liquid`: a stone option of more than 12 values that are all pairs („A, B“) is rendered as
  two ordinary stone rows, one per part („Очи“ 6, „Камък“ 6), in `.cj-config__split`; the option itself stays in the
  page, hidden (`.cj-config__group--split`). A size option (or the extra size list) of more than 10 values gets
  `.cj-config__group--many` and „Още размери (N)“.
- `assets/cj-configurator.js`: a tap in either row picks the matching pair in the real option (the variant, photo,
  price, words and reminder work as before); `update` puts the rows back in step; the line from the photo goes to
  the rows (`shown`); „Още размери“ opens the list (opened by itself when the chosen size is past the ninth).
- `assets/section-cj-configurator.css`: computers show the first nine sizes and the link; phones keep the one sliding
  row. `snippets/cj-stone-picture.liquid`: „бял / бели“ → white stone, „черни“ → black (the pairs' words).
Way back: revert this commit.


## 2026-12-22 — Configurator: free delivery label seen better

Owner: "make the free delivery seen better don't over do it". `.cj-config__free` became a small square-cornered label:
white, a fine ruby edge (40%), 1.4rem ruby text with the check; centred on phones, left on computers, right in the
finishing box. Way back: the previous block (plain ruby line, 1.3rem) in git history.


## 2026-12-22 — Configurator: „✓ Безплатна доставка“ from €500

Owner liked the idea ("you can add it now"). Under the price (`snippets/cj-config-panel.liquid`, `data-cj-free`) and
under the finishing box's total (`sections/cj-configurator.liquid`, `data-cj-sheet-free`): a small ruby line with a
check, shown only when the price on screen (with the chain) or the box's total (with set pieces) reaches €500 —
50000 cents, the product page bar's threshold (owner's rule, 2026-11-11). It counts this order only, not what is
already in the cart. Shopify admin's free shipping rate must start at €500 for checkout to match (docs/tasks.md).
Way back: delete the two `<p>`, the two lines in `cj-configurator.js` (`update`, `sheetTotal`) and the CSS block.


## 2026-12-22 — Configurator: „Преглед и тест преди плащане“ under the buttons

Owner: "if you think we should add something that is important and it is not going to distract … do it". One quiet
line with the open-box icon under „Вижте бижуто“ (`snippets/cj-config-panel.liquid`, `.cj-config__assure`): the
homepage trust row's „Преглед и тест“ (owner, 2026-11-02), the one reassurance the trust strip under the page lacks,
shown where the customer decides. Nothing else added (see the reply of that day for what was left out and why).
Way back: delete the `<p class="cj-config__assure">` and its CSS block.


## 2026-12-22 — Configurator: „Вижте бижуто“ as an outlined button

Owner: "make see the jewelry stand out to but not that much as the others". `assets/section-cj-configurator.css`
(end): the underlined link became an outlined espresso button (1px border, no fill, 4.8rem high, the ruby button's
width), filled espresso with white text on hover; phones and computers. Way back: delete that block.


## 2026-12-22 — Configurator bug check (owner: "see if there are any bugs")

Checked on the store, all 116 pieces: each loads with photo, price and words; every choice keeps a variant; the
finishing box opens with name and total, the chain and set pieces change the total; a real add (ring; pendant with
chain) reached the cart and was taken back. Two fixes in `assets/cj-configurator.js`:
- A slow piece could replace a quick one tapped after it (the ticket moved only for pieces not yet loaded); the
  ticket now moves before the cache.
- Escape closed the finishing box only while the focus was inside it; now from anywhere while it is open.
- Phones: 11 long names on the „02“ line were cut with „…“ (Богородица – голям медальон, Коледна звезда – обеци,
  Послание …); `.cj-config__step-piece` now wraps onto two balanced lines (max 75% of the width).
Way back: revert this commit.


## 2026-12-22 — Configurator: phone price block redesigned; ruby add-to-cart buttons

Owner: "i don't like for phone how the ad to cart place look make it better and make the buttons stand out for
computer you can make it stand out to".
- Phones (`assets/section-cj-configurator.css`, `snippets/cj-config-panel.liquid`): the block under the choices is a
  centred band on soft blush rgb(248 240 237): a small ruby heading „Вашият избор“ between two short lines (new
  `.cj-config__sum-label`, hidden on computers), the choice in words, the price at 3rem, the button across the width
  (5.6rem high), „Вижте бижуто“ under it. Before: a white row with the price left and a small black button right.
- Phones and computers: „Добавете в количката“ on the page and in the finishing box are ruby #D62246 with a white
  label, a soft ruby shadow and #B81C3C on hover (docs/design-system.md §8 updated).
- Way back: revert this commit.


## 2026-12-22 — Configurator: phone price bar in its place; gentle reminder for untouched choices

Owner: "when i click to choose the jewelry the thing for add to cart is up and it is blocking the metals … make it go
down how it is when i scroll down" and "people might choose just the metal … make them choose a stone if there is or
size … not annoying … something like reminder".
- `assets/section-cj-configurator.css`: on phones `.cj-config__sum` (price + „Добавете в количката“) is no longer
  `position: sticky` at the bottom; it sits under the choices with a hairline on top. Way back: put back
  `position: sticky; bottom: 0; z-index: 3`, the bottom safe-area padding and the shadow.
- `assets/cj-configurator.js`: each choice group the customer changes is marked; in the finishing box every choice
  they never touched gets a small ruby dot and one line: „Отбелязаният избор е по подразбиране. Ако искате друг,
  натиснете „Промени избора““ (plural when several). Nothing is blocked (size was already required in the box).
  „Промени избора“ now goes to the first untouched choice. `toPhoto` uses the window's bottom on phones too.


## 2026-12-22 — Configurator: picking a piece goes to „02“ on computers too

Owner: "when you pick the jewelry i want it to go to the second point where you start configarating it". Phones
already scrolled there; `assets/cj-configurator.js` `choosePiece` now does it at every width (not when a piece opens
from the address `?piece=`). Way back: put back `&& window.innerWidth < 990` on that line.


## 2026-12-22 — Configurator: the step circles breathe on computers too

Owner: "i like how you make it for phone do it for computer to". `assets/section-cj-configurator.css`: the breathing
of the three ruby circles (114% and back, soft ring, 1.2 s apart) moved out of the phone rules, so it runs at every
width; the step link is a flex row on computers (same look as before), a column on phones. Still none with „reduce
motion“. Way back: put the animation rules back inside `@media screen and (max-width: 989px)`.


## 2026-12-22 — Configurator: the three header steps are tappable and gently move

Owner: "for phone the page with the configuration i want the three steps that are in red for if you click on them to go
to the steps and i want them to get big and small … i like the design just to be moving a little bit".
- `sections/cj-configurator.liquid`: each step is a link: 01 → the pieces (`#CjPick-…`), 02 → „Вашето бижу“ and the
  choices (`#CjMain-…`), 03 → the price and „Добавете в количката“, which glows once. Works on computers too (same
  markup); design unchanged.
- `assets/section-cj-configurator.css`: phones only (under 990px), the ruby circles grow to 114% and back with a soft
  ruby ring, one after another every 1.2 s (3.6 s cycle), and shrink a little when tapped; none with „reduce motion“.
- `assets/cj-configurator.js`: scrolls to each part below the sticky header; on phones 03 scrolls to the end of the
  choices, where the sticky price bar rests.
- Way back: revert this commit (the steps become plain text again).


## 2026-12-21: search checked and improved (owner: "the search … if not change it do what you want there")

- Bug: typing stopped updating after the first letter. Dawn's updateSearchForTerm read the „Вижте всички резултати“
  button with innerText, which our CSS writes in capitals; a lower-case term was not found, match() gave null and
  onChange threw before saving the term, so every later letter compared against the first one and the results
  (and the button's word) stayed on it. Now the line is rewritten from the new term with textContent (5519d54f).
  Checked: „обеци“ → earrings only, „гривна“ → bracelets, the button shows the typed word.
- Before typing, the pieces were the first eight of „all“ A–Z (a spoon first). Now the dearest ring, earrings, pendant,
  bracelet and cross, then the next dearest; chains, spoons, forks and the tie clip left out (6ad172ea, 1674895a).
  Way back: the old loop „for product in cj_best.products limit: 8“.
- „Популярни търсения“ (about 60 lines, every menu collection, owner 2026-10-21 „add all“) shows ten and folds the rest
  under „Вижте всички“; nothing removed. „Създайте своето бижу“ first, in ruby as in the menu. Way back: revert
  6ad172ea.
- Not changed: Shopify's own matching (typo tolerance gives some pieces even for nonsense words, so the box is never
  empty; Latin letters work because the product addresses are Latin). The experiments theme keeps the old search.


## 2026-12-21: configurator page on main; menu link first in ruby; ruby button on the homepage

- Owner: "add it in the main see if there are bugs". The configurator page, the finishing box, „Допълнете комплекта“ in
  the cart, the menu link and the homepage link came from fluid-sizes (my commits bd12b500..9ae3c3b5, applied as one
  patch, commits 90da8577 and 08dafa56 for the template). The experiments theme keeps its copy; main is not merged
  into it. Way back: revert those two commits.
- Owner: "move the collection to be first in menu and change the color to stand out": „Създайте своето бижу“ is first
  in the phone drawer and the computer „Меню“ panel, ruby #D62246 at weight 600 (crown.css, end; design-system §8).
  Way back: revert 1132fa40.
- Full walk on main (computer 1920, phone frame 390): choosing, slide to the photo, size table, finishing box, chain,
  set, cart. One fix: a set piece's missing size box scrolled only to its edge and the error line then covered it;
  it now scrolls to the middle and takes the cursor (808a098e, re-sent in 8bda511f).
- Owner: "Вие избирате златото и камъка: създайте своето бижу i want a button like вижте бижуто … make it stand out":
  a ruby button under the black one, both the same width (computer and phone). Way back: revert e0bc7080, 8bda511f's
  CSS and 95e5bed1.
- Collections and products checked (read only): every collection has its own title and a description; no active
  product sits outside the collections. Findings reported to the owner, nothing changed in the store.


## 2026-12-21: configurator page, full check and fixes (experiments theme) **(owner: "there are bugs … check everything in the page")**

Every piece (116) opened one by one on the store preview, plus computer 1920 / 1024, tablet 768 and phone 390. Fixed
on `fluid-sizes`:
- Loading a piece: one failed request sent the customer to the product page, and two quick taps could show the
  first piece instead of the second. Now two retries, and only the last piece tapped is shown.
- Lines: the gold and stone lines crossed (a ring's stone sits on top, but „Камък“ was listed under „Злато“). On
  computers the choices with a line are now listed in the order of their parts top to bottom, and a dot never sits by
  another dot or with its line across another part's stone. Silver pieces had no line (silver against white barely
  differs): up to four photos are compared and the clearest one used. Checked: no crossing lines on any piece.
- „Добавете в количката“ was cut off at 1024 px (one line, large letters, narrow column): normal size, may wrap.
- Tablets: the photo no taller than half the screen, size boxes no wider than 6.4rem, the rows and bottom bar edge to
  edge.
- Phones: no scrollbar under the cards; the chain's price lines up with its words.
- Titles keep „–“ with the word before it („Ветрило –“ / „висулка“).
- Finishing box: set cards' buttons in one line; a missing size is outlined; choosing a size ticks the piece.
- Cart drawer: the set's pieces are no longer repeated in „Може да ви харесат и“.
Then (owner, same day):
- The trust strip (delivery over €500, handmade since 1991, certificate) at the end of the configurator page, as on
  every page.
- Photo blink: when the circle opening finished, the class change restarted the plain fade-in from nothing, so the
  photo vanished for a moment. The opened photo now keeps its state (measured: never below full opacity).
- Phones: tapping a piece scrolls at once to „02 — name“ just under the header bar, while it loads.
- Phones: the three steps in the header are a step bar (three ruby numbers in a row joined by a line, label under
  each) instead of three centred lines.
- The chosen circle's black ring was cut at the top of its sliding row on phones: more room above and below; the
  hover zoom only with a mouse.
- Homepage „Вие избирате златото и камъка“ (experiments only): „Създайте своето бижу“ under „Вижте бижуто“, opening
  the configurator on the same ring (done by a helper, checked on the store).
- Phones (owner: "when i choose a stone … to slide to the jewelry"): choosing a stone, gold or setting slides the page
  to the photo when it is not fully in view (sizes do not, they do not change the photo); a row with more choices off
  the edge fades softly on that side (right at first, both sides once slid), owner: "blur … to make you think what
  is there". Checked in a 390px frame on the store: picked blue from below, the ring came into view blue.
- Owner ("do the same slide to the photo on computer too, also if something can be helpful add it"): computers slide to
  the photo too when it is not fully in view. Added from the product pages, same words: „Таблица с размери“ beside
  „Размер“ on rings (the same guide, table 48–64 and advice; the block defaults product.json keeps), and the delivery
  line „Доставка: 3–5 работни дни“ under the button on computers and in the finishing box (not in the phone's price
  bar, already full). Checked on the store at 1920 and in a 390px frame.
Not changed: the light circle of „925 сребро с родий“ (the owner's choice of 2026-12-06), the low silver prices in
„от €18“ (real silver prices). Not checked on a real phone. Way back: revert 9ba943cf … 8c09ecbc on `fluid-sizes`.

## 2026-12-21: configurator page, version 3, and the set in the cart drawer (experiments theme) **(owner)**

Owner (phones first): the piece's name where „Вашето бижу“ is, at the right; the choices moved up, each in one centred
row that slides with the last one cut in half; „add to cart“ opens a box "like in moon magic" to finish the whole
choice; the set's other pieces offered there; on product pages the set "can pop" in the cart; the title and text in
other colours and background so they stand out. On `fluid-sizes`:
- Phones: „02 ──── Жар – пръстен“; the big name block hidden; legends centred; each row 4½ circles wide (5½ pills).
- Finishing box (`cj-sheet`, bottom sheet on phones, panel from the right from 750px): the piece with its choices
  („Промени избора“ closes it), size when kept as a note, chain, „Допълнете комплекта“ (custom.komplekt; each other
  piece in the same metal, or the same colour of gold, and stone; size asked there when needed), total, one button
  that adds everything and opens the cart drawer.
- Cart drawer: `snippets/cj-cart-set.liquid` above „Може да ви харесат и“, on every page: the newest piece's set,
  pieces not yet in the cart, in its metal and stone; „Добавете“ adds at once, „Изберете размер“ opens the page.
  Ruby wash and ruby line (the trust row's colours) so it is seen.
- Header on espresso with light words, ruby eyebrow and ruby number circles; the shop's own colours.
Checked on the store preview: computer (box, set added, drawer set added) and a 390px frame (no overflow, rows,
box); the test items were removed from the cart. Not on a real phone. Way back: revert 1a6b8765 … on `fluid-sizes`.

## 2026-12-21: configurator page, version 2 (experiments theme) **(owner)**

Owner: "more like the design in the home page … the lines … for the color and the stones … a line for the rhodium …
the background color like in the homepage section … where is the name of the page … make it cooler". On `fluid-sizes`:
- The whole page on the photos' off-white; the script reads each piece's photo corners and takes that exact colour,
  so no square shows round any photo (Дъга's photo is 252, 252, 254).
- Header: „Ателие Кулинан“ between two hairlines, the name large, one sentence, three numbered steps; tab title
  „Създайте своето бижу“ (layout/theme.liquid). Kinds as underlined words, the chosen piece underlined.
- Computers: three columns as the home band (name, choice, price, button | photo | choices). A fine line with a dot
  runs from the part each choice changes to its heading: Злато/Метал, Камък, Обков (rhodium, e.g. Дъга), and any
  other option whose photos differ; size has none. The part is found by comparing two of the piece's own variant
  photos (they are made from one photo), so no setting per piece; dots are kept apart and the lines never cross.
  Lines draw themselves in; none with „reduce motion“, none on phones (as the home band).
- Silver „925 сребро с родий“ is a value of the material, so it shares the material's line.
Way back: `git revert` the v2 commits on `fluid-sizes` (c55447e4 … 9f2c9631).

## 2026-12-21: configurator page, experiments theme only **(owner)**

Owner: "a page where you can configurate a jewelry like the one in the home page … all the things for the product we
choose like the material stones and size … show it in the other theme where … experiments". Built on the `fluid-sizes`
branch (experiments theme, id 207850340692), nothing on main. Address: `/collections/all?view=configurator`
(`templates/collection.configurator.json`; any collection works, `&piece=<handle>` opens one piece).
- `sections/cj-configurator.liquid`: heading, „1. Изберете бижу“ with kinds (rings first and chosen at start) and a
  row of pieces (chains left out: they are added to a pendant); under it the photo (sticky on computers) and the choices.
- `snippets/cj-config-panel.liquid` (+ `sections/cj-config-panel.liquid`, fetched as `/products/<h>?section_id=cj-config-panel`):
  every option of the piece, material circles, stone pictures, pills for size and the rest; „Color“ hidden when a
  material option exists; ring sizes from `custom.ring_sizes` sent as „Размер“; the pendant's chain (`custom.verizhka`)
  as „Добавете верижка“, hidden with silver; price of the exact variant (+ chain), old price struck through.
- `assets/cj-configurator.js`: photo changes to the variant's own photo in a circle from the middle; „Добавете в
  количката“ adds the piece (and chain) and opens the cart drawer. Phones: price and button stay at the bottom.
- Left out on purpose: engraving (terms unknown), delivery times, stock. Checked on the store preview: computer, 390px
  frame, stone/gold change, piece change, silver hides the chain, add to cart (test line removed again).
Way back: delete those five files and the template on `fluid-sizes`.
Menu (owner: "put this in the menu so i can open it"): „Създайте своето бижу“ as the last menu word, written in the
experiments theme's code (`cj-desktop-menu.liquid`, `header-drawer.liquid`, `header-mega-menu.liquid`), not in the Admin
menu, which the main theme shares and where the page does not exist yet. Checked on computer and 390px. Way back:
remove the three marked `<li>` blocks.


## 2026-12-19: one chain per pendant, chosen by weight **(owner)**

- Owner: "put one variant for chain supposed on the weight of the jewelry do reaserch to how to decide which is for which one".
  The panel shows one chain under „Подходяща верижка“ instead of four; „Вижте верижките“ still opens them all.
- Rule (`tools/assign-chains.mjs`): pendant up to 1.35 g → `verizhka-2` (1.35 g); 1.36–1.5 g → `verizhka-1` (1.5 g cable);
  1.51–2.99 g → `verizhka-4` (1.5 g box); 3–10 g → `verizhka-3` (5 g curb, lobster clasp); over 10 g → none. 28 / 10 / 9 / 5 pieces;
  Ветрило – висулка (15.36 g) has none. Спаси и съхрани (5.8 g) is a little heavier than its chain.
- Why: H.E. Phillips: chain weight equal to or greater than the pendant's, curb or rope for heavy pieces; Walker Metalsmiths: a box
  chain is stronger than a cable one at the same visual weight, heavy on light cable "reads stressed"; LearningJewelry: cable for
  any weight when properly sized. These are sellers' guidance, not a standard; our chains' thickness and length are unknown, and
  whether the clasp passes each bail is not checked.
- Later the same day, owner: "over 10 g the 5g chain will be good": Ветрило – висулка (15.36 g) shows `verizhka-3` too.
- Owner: "yes hide the gold chain when silver is chosen": no chain while the chosen variant is silver; it returns with any gold.
- Stored in the product metafield custom.verizhka („Подходяща верижка“ in admin); a choice made by hand is kept by the script.
  New pendants: run the script again. Way back: the previous version of `cj-set-picker.liquid`.

## 2026-12-19: chains on the pendant pages and in the menu **(owner)**

- Owner: "i want to put this collection in the pendants collection in the menu", and the chains on the pendant pages "like for
  the sets and if there are sets this to apear there". Main menu (admin): „Верижки“ last under Висулки.
- `snippets/cj-set-picker.liquid`: on products of type Висулка and Кръст the greige panel ends with „Добавете верижка“, the four
  chains (photo, weight, metal, price) and „Вижте верижките“. With a set it comes under the set's rows; without one it is the whole
  panel. Rings and earrings of a set do not show it. Chains stay yellow when a white pendant is chosen: there is no other yet.
- Way back: remove the second part of the snippet (`chains`) and the menu item.

## 2026-12-19: four gold chains in the shop **(owner)**

- Owner: "there are new products for uploading" (set 59). `tools/new-products-59.mjs` made four ACTIVE products, all „Верижка“
  (`verizhka-1` to `-4`), type Верижка, only „14К жълто злато“, two photos each, weights 1,5 / 1,35 / 5 / 1,5 g on the variant.
  Prices by weight with the usual rates and the −10%: €194, €175, €644, €194 (full €215, €194, €715, €215); the owner has not
  named chain prices. Lengths not given: „Дължина: по запитване“.
- New automatic collection „Верижки“ (type Верижка), in the Online Store (added in admin, like the products). Not in the menu yet.
- The chains are bought ready-made, so their pages do not say handmade, engraving or 18K on request: conditions on the type in
  `product-variant-picker`, `cj-collection-extras`, `main-product` (trust lines), and each has its own Google text.
- Way back: archive the four products and the collection; the conditions do nothing without them.

## 2026-12-19: product page: a new colour or stone brings the photo into view **(owner)**

- Owner: on computer and phone, changing the colour or stone should go up, "so you can have a look at what you change". Reverses part of
  2026-12-14 (no pick moved the page). Now the page glides up to the photo only when the pick changes the photo and the photo is
  out of view; a size, or 14K to 18K in the same colour, leaves the page in place. The stone panel stays open.
  `assets/product-info.js` (which picks), `assets/media-gallery.js` (`showPhoto`); no animation with reduced motion.
- Found while testing: with the stone panel open, picking a size pushed the page up by the panel's height (the browser's scroll
  anchoring while the picker is redrawn). Anchoring is now off for the second the picker is redrawn (`product-info.js`).
- Way back: in `media-gallery.js` remove the `showPhoto` call inside `if (prepend)`.

## 2026-12-19: phones: the worn photo shows under the finger **(owner)**

- Owner: in „Избрани бижута“ the photo does not change to the worn one under a finger; wants it in every such row on every page.
  Since 2026-10-22 the second photo was off on touch screens, so that a tap opens the piece. Now both work: a finger on
  the photo shows the worn photo at once (and it stays until another place is touched), a quick tap opens the piece, holding the
  finger only shows the photo. New `assets/cj-touch-photo.js` (all pages), `crown.css` „Worn photo under the finger“.
- Rows with it: every card-product row (Избрани бижута, Може да ви хареса, search, profile, За нас), Наскоро разгледани, set tiles.
  Любими and the profile are collection templates, so their rows had the grid's swipe cards; `card-product.liquid` now
  gives every row the preview. Collection grids unchanged: there the photos are swiped, with the two circles.
- Way back: remove the script line from `layout/theme.liquid` and the crown.css block.

## 2026-12-19: the homepage's first picture on computers **(owner)**

- Owner: "the picture for the home page the first i want it for computer". The phone's photograph of 2026-12-14 (the woman with
  Морска звезда) is now on computers too, widened to 21:9 (5090 x 2160). Her face, hand and ring are the approved photo's own pixels;
  only the ends of the shoulders come from a Higgsfield outpaint, the ivory studio is continued from the photo's own background.
  File `hero-morska-zvezda-kompyutar.jpg` (Shopify Files); original `Коледа - начална снимка/Морска звезда - компютър.png`.
- Light photo, so the words are espresso on computers, without the dark shade: new setting „Dark words on computers“
  (`dark_words_desktop`, `sections/image-banner.liquid`; styles at the end of `crown.css`). Phones unchanged.
- Way back: in the theme editor choose `hero-koleda-model-kompyutar-2.jpg` as Image and untick the setting.

## 2026-12-19: the main theme is the one we use; two Christmas parts moved to it **(owner)**

- Owner: the Christmas theme (branch `fluid-sizes`) will not be used. From it, main gets:
  - the homepage band „Коледа / Подарък, който остава“ (`xmas_band`, after „Най-продавани“) with its two photographs; first line and
    button outline in champagne gold (end of `assets/section-gift-guide.css`);
  - the gift box in place of the shopping bag in the header, and in `sections/cart-icon-bubble.liquid`, where the Christmas theme
    had missed it (the bag came back after adding a piece).
- Not moved: emerald top bar and footer, the Christmas hero, „Весела Коледа“, the 7 December lines.
- Way back, after Christmas: delete `xmas_band` from `templates/index.json` (or hide it in the theme editor); put `icon-cart.svg` /
  `icon-cart-empty.svg` back in the two files.

## 2026-12-15: company address changed **(owner)**

- Registry (04.12.2026): гр. Велико Търново 5000, бул. „Васил Левски“ № 21, вх. А, ет. 3, ап. 9; before ул. „Баба Мота“ № 16.
- Admin: Общи условия, Поверителност, Връщане (two places), Информация за контакт, „Последна актуализация: 15.12.2026“; Settings → General
  (business details, store address, 5006 → 5000), Locations (name and address), Billing address. Not changed: company name on the
  billing profile, VAT number, payment method. Checked on the store: no old address left in any policy.
- Way back: each policy's „View activity“ keeps the earlier version; the old address is above. Outside Shopify (Meta business details): still old.

## 2026-12-14: „Моят профил“ (owner: "The profile page can you design it to")

- New page of ours at `/collections/all?view=profile` (`templates/collection.profile.json`, `sections/cj-profile.liquid`, no admin page):
  signed out a photograph, one sentence and „Вход / Регистрация“; signed in „Здравейте, име“, the last three orders and „Изход“; four
  round icons (orders, details, Любими, contact) and the new pieces. `noindex`, own title.
- The header's profile icon (before: Shopify's `<shopify-account>` panel with the purple Shop button and English words) and the
  sign-in lines of both menus lead there. Way back: `sections/header.liquid` and the two menu snippets of 737e82cb.
- Shopify's own sign-in, orders and address pages cannot be redrawn by a theme; their logo, colours and font are set in admin
  (Checkout and accounts editor), shared with the checkout: needs the owner's OK. The signed-in look was not tested with a real customer.

## 2026-12-14: Контакти redesigned; three new icons on „За нас“ (owner)

- **Контакти:** new section `cj-contact`: round icons (call, e-mail, Instagram, Facebook), the form open at once with topic pills and a
  workshop photograph beside it on computers, links to questions, delivery, returns. The phone number is still not printed and the
  shop stays off the page. Banner centred on phones. Way back: `templates/page.contact.json` and `section-page-banner.css` of ba48d0c6
  (`contact-methods` stays in the theme).
- **„За нас“ links:** book (история), pencil (дизайн), gold bars (материали) instead of clock, ring with tweezers, crystal.

## 2026-12-14: band text, him centred on phones, Листопад – пръстен lying photos (owner)

- **Band „Вие избирате“ in collections:** „Открийте бижутата с любимия ви камък и цвят злато. По поръчка изработваме бижуто и с друг камък,
  метал или размер.“ (was „Докоснете цвят и вижте бижутата в него. …“; owner: "sound bad make it professional and luxury").
- **За него, phones:** picture moved to the right, boxes centred (`object-position: 36%`; before 50% with --gift-x -1.2%, zoom 1.03).
- **Листопад – пръстен:** the three lying photos with white stones are marked „… злато, бял цирконий“ and show only with the white stone
  (`tools/owner-list-2026-12-13.mjs listopad-white`). Same marking still missing (asked the owner): second photos of Жар – висулка,
  Патечка – обеци, Скреж – обеци.

## 2026-12-14: „За нас“: true circles, rings round the metals, all links in sight (owner)

- Stone circles have one fixed size (they stretched to ellipses on the owner's phone); the same thin ring stands round the
  four metals. Phones: the links at the top are six (new „Нашата история“), three and three, instead of a swipe row.
  Way back: `section-cj-about.css` (`__circle`, `__dot::after`), end of `section-about-intro.css`, `link_history`.

## 2026-12-14: „За нас“ on phones, stones text, smaller „Вие избирате“ band (owner)

- **Phones** ("needs fixing for phone it look really bad"): everything centred, smaller type, no empty sky under the hands, links
  in one swipe row, steps two by two, promises and the four metals each in one row, the stones' heading above their photo with
  circles and label under it. Way back: the „Phones“ block at the end of `section-cj-about.css` and the last media query of
  `section-about-intro.css`.
- **Stones text** (owner: "we work with all kind of stones ... people can order whatever they want"): new three lines, button
  „Вижте бижутата с камъни“ (was „Разгледайте камъните“).
- **Band „Вие избирате“ in collections, phones** ("when it was on one row it was better"): golds one row, six stones one row,
  3rem circles with the ring and links; the second sentence is hidden on phones. Way back: `crown.css` `.cj-choice` ≤989px.

## 2026-12-14: „За нас“ redesigned, „Всички …“ first in the menu, no stars in the hero (owner)

- **„За нас“** (owner: "i like the pictures ... add something for the stones like moonmagic but you make a better design for
  the whole page"): the hands photograph is the opening with the title on its sky (`about-intro`, new Photograph and small line);
  „Нашата история“ beside a large 1991, „Нашето вдъхновение“ on the diamond photograph's own dark, „Нашите материали“ a panel over the
  photograph with links to the three golds and silver (all `cj-about-chapter`); „Нашият дизайн“ is four steps with the
  workshop photographs and three promises (`cj-about-steps`); new „Нашите камъни“ (`cj-about-stones`, `kamani`): one photograph
  of six of our rings, a point on each stone, its name, meaning and collection, and the true facts about the stones.
  Footer anchors unchanged. Way back: `templates/page.about.json` of 482df33e; split-story and design-points stay in the theme.
- **New photograph** `assets/cj-about-stones.jpg`: Higgsfield nano_banana_2_1, 4K, 3 credits, job 5aa4a7ec, references = the
  finished photos of Грация, Жар, Корона (green), Крило (blue), Вихър (pink), Орбита (black). 4K original in Pictures, `_за нас`.
- **Menu:** „Всички …“ is the first line of every column and the picture at the end stays (`cj-desktop-menu`, `cj-menu-promo`
  part 'first', `header-drawer`). Replaces 2026-10-20 / 2026-11-24 / 2026-12-13 (left out).
- **Hero:** review stars off until there are more reviews (`show_review_rating` false in index.json; true brings them back).
- **„За нея и за него“:** pictures a touch to the left and 2–5% larger (`--gift-x`, `--gift-zoom`); on a computer they move only
  under the cursor again, on phones on scroll.
- **Band in collections:** title „Вие избирате“ (was „Изберете злато и камък“).

## 2026-12-14: choosing stays in place, gift pictures whole, gold collections, better words (owner)

- **Product page:** choosing metal, colour or stone no longer moves the page or closes the panel. The jump was the gallery
  scrolling to the new photo (`assets/media-gallery.js`, `if (prepend) return;`), plus `preventScroll` in `product-info.js`
  and `data-cj-stones-open` in `cj-natural-stones.js`. Way back: those three lines.
- **„За нея и за него“:** same panels, boxes whole and centred (`photography/gift-panels-tall.py` adds paper round the
  finished pictures, boxes untouched, 0 credits). Zoom, frame and line also play on scroll (`assets/cj-gift-duo.js`,
  phone and computer). Way back: the `<picture>` in `sections/cj-gift-duo.liquid` and the script tag.
- **Gold collections:** Жълто / Бяло / Розово злато (smart, by variant title): cards open on that gold with its main photo,
  worn photo and price (`snippets/card-product.liquid`, `cj_gold_word`), a title line, description and links between the
  three (`cj-menu-stone`, `cj-collection-pills`). Розови камъни and Черни камъни made the same way, because the band links to them.
- **Band „Изберете злато и камък“:** circles are links to the collections; the ring walks over them like „Вие избирате златото и
  камъка“ (`assets/cj-choice.js`). Way back: `cj-collection-extras.liquid` part 'choice'.
- **Silver:** Дантела, Акант and Вилица got the silver kinds they lacked (`tools/owner-list-2026-12-14.mjs`); all 26 silver
  pieces now have the three. The photo of the same piece stands in for patina and rhodium.
- **Texts:** 85 product and collection descriptions reworded (`tools/texts-2026-12-14.mjs --apply`; way back `--back`, reads
  `tools/out/texts-before-2026-12-14.json`). Facts corrected on the way: pieces sold in silver say „Сребро 925 или злато“; stone
  pages no longer say the shown models are natural; FAQ no longer says all silver is rhodium plated; „цирконии“, not „циркони“.
  Theme lines: hero subtitle, Обеци tile, gift intro, About and product FAQ, cart row heading. „Дамски Пръстени“ → „Дамски пръстени“.

## 2026-12-14: Листопад – пръстен stands in every stone colour (owner: "Yes, upload them")

- 15 new photos (red, green, blue, pink, black × yellow, white, rose), made locally from the standing photo, no credits
  (`photography/stone-colours-listopad.py`); each is the main photo of its 8 variants. Prices and variants unchanged.
- The lying photos of the coloured stones stay as a second view in yellow and rose, alt „14К … злато, … цирконий“, so each shows only
  with its own stone. The five white gold ones are removed (the left leaf's stone sat too far right).
- Left as it was: the lying and the worn photo with white stones still show beside every stone colour.
- Tool: `tools/owner-list-2026-12-13.mjs listopad-stones`. Way back: `tools/out/listopad-prasten-before-2026-12-14.json`, removed photos in
  `tools/out/owner-list/old` and in the ring's `_стари снимки (не за качване)`.

## 2026-12-14: phone homepage, new phone hero photograph, pieces 54-58 gold only (owner)

Phones only; computers unchanged.
- **Hero**: new photograph (Higgsfield, nano_banana_2_1). Owner: use ring 48 (Морска звезда), a woman touching her face or hair,
  another model, a clean luxury background, the jewellery exactly the same. Ivory studio, black satin dress, the ring with red
  stones. The ring was redone from the product photo on a close crop and joined back at its real size. Files:
  `assets/cj-hero-phone-750/-1100/-1500.jpg`, setting "Phone image from the theme" (`mobile_asset`) in `sections/image-banner.liquid`;
  original `Коледа - начална снимка/Морска звезда - телефон.jpg`. The shade under the words: end of the hero block in `crown.css`.
  Way back: choose `hero-koleda-model-telefon-3.jpg` as Phone image in the theme editor (it wins over the theme file).
- **За нея и за него**: the two panels run to the screen edges and are taller (3 / 5). Way back: `section-gift-duo.css`, phone block.
- **Вие избирате златото и камъка**: name, choice and price hidden on phones, the button stays. Way back: `section-your-choice.css`.
- **Всеки камък има значение**: opens on Сапфир, Рубин, Изумруд (setting "Stone in the middle on phones" = 3). Way back: set it to 1.
- **Pieces 54-58**: silver removed from all ten products (the owner never said they are made in silver). Rule: new products are
  gold only; silver only for pieces the owner names. The entry below that says they come in silver is out of date.

## 2026-12-14: pieces 54–58 in the store, photographs for „За нея и за него“, clean floor for „Ажурна лъжичка“

- **Spoon** (owner: "yes clean it and replace it"): a grey dot in a small square and the faint wide squares on the floor of
  „Ажурна лъжичка“ were removed in all four metals (`photography/floor-clean-spoon.cjs`, local, 0 credits; spoon and shadow
  shape untouched) and the four store photos replaced. Way back: `_стари снимки (не за качване)/2026-12-14 преди почистен
  под` in the piece's folder, or `tools/out/owner-list/old/`.
- **Gift panels** (owner: "the photos … are ready"): `sections/cj-gift-duo.liquid` shows `assets/cj-gift-her.jpg` and
  `cj-gift-him.jpg` (box photos, approved) while a panel has no photo chosen in the editor; the line under the name may be
  44rem wide, as in the approved mock-up. Way back: the panel's checkbox „Use the theme's photograph“.
- **Ten products** (`tools/new-products-54-58.mjs`): Крило (54, marquise stone set), Плитка (55), Прегръдка (56), Вечност
  (57, infinity set), Послание – голяма / малка плочка (58). Names are ours. Gold in three colours and three silvers,
  seven stone colours, rings 53–60. New sets: smart collections Комплект Крило and Комплект Вечност.
- **„Жълт цирконий“** is a new stone colour: `assets/cj-stone-yellow.jpg` (the pink tile recoloured locally), known to
  the stone picture, the stone panel (жълт сапфир on request), the script and the cards.
- **With or without white rhodium** (55, 56, 57; yellow and rose): „14К жълто злато без родий“ is a value of the material
  option (size, stone and metal already use Shopify's three options). The metal list shows „585 злато – 14K, с бял
  родий“ and „…, без родий“ under the gold circle; cards and set cards show one circle per gold,
  and the metal filter has no extra rows for it (`snippets/facets.liquid`).
- **Worn photos** may be marked with a metal and a stone together, „14К жълто злато, червен цирконий“: then they show
  only for a variant with both (gallery, viewer, cards, set cards). Used on the new rings, so a green stone never
  shows beside a hand wearing the red one. Way back: remove the `cj_parts` / `m_pair` blocks.

## 2026-12-14 · Product page: silver circle, back button, tighter phone page; taller photos with a measured zoom; cleaner cards **(owner)**

- **Owner:** silver circles missing on the product page; a gold colour could be picked while on silver; a back button on phones like moonmagic's; the description smaller and things closer; the site cleaner; photos a little taller and zoomed where needed („don't over do it“).
- **Metal panel** (`product-variant-picker.liquid`, `cj-natural-stones.js`, `cj-stone-tiles.css`): own circle „Сребро“; the metal list shows only what exists in the chosen colour (silver: 925 / с родий / с патина, each with its small circle; gold: 14K / 18K). Before: silver counted as „Бяло“ and every metal was always listed. All 121 products checked.
- **„Назад“** (`main-product.liquid`, `.cj-back`, under 750px): back to the page the shopper came from in this shop, otherwise the collection or all jewellery.
- **Phone product page**: title 30 → 26px, description 15 → 14px, smaller gaps, one line (was two) between metal and stones. **Phone footer**: less empty space.
- **Photo frames** on cards and in the gallery 10:11 (were square). Each piece has its own zoom (1 to 1.28) in the product metafield `custom.photo_zoom`, measured and written by `tools/photo-zoom.mjs`; run it again after uploading photos (a product without it gets 1.1). Wide pieces (red-thread bracelets, wide earrings) are not zoomed. Frame ground 251, 251, 253.
- **Cards**: the „Разпродажба“ label over the photo removed (the price line already says (-10%)); old price, price and percent on one line on phones.
- **Way back:** delete the blocks „Taller photo frames“, „Phone product page, tighter“, „Phone footer, less empty space“ at the end of `crown.css`; the rest: revert commits ce2cc4c5 and the one after it.

## 2026-12-14 · Лъвско сърце in all three silvers; its size is a note on the order

- **Owner:** „didn't i say to you to add all the silver“. Added 925 сребро с родий (€117, full €129) and с патина (€99,99, full €109) beside plain silver, and plain silver for every stone pair. All 36 pairs are now buyable in six metals (216 variants); nothing is „по запитване“ except 18K.
- **Why the size moved (owner's yes, same day):** 16 sizes × 36 pairs × 6 metals = 3456 variants, Shopify's limit is 2048. Every size has the same price, so the „Ring size“ option was removed from this product and its sizes put in the product metafield `custom.ring_sizes`. `snippets/cj-order-sizes.liquid` draws the same size row (after the variant picker) and sends the line property „Размер“; `cj-buy-helpers.liquid` asks for it when missing; `main-product.liquid` keeps the size guide and FAQ. Any product with that metafield and no size option gets the row.
- **Cost:** the collection filter by ring size no longer finds this ring. Rhodium and patina use the white gold photos (no own photos).
- The photo list for missing silver pairs left `cj-stone-pair.liquid` (no pair is missing any more).
- **Tool:** `tools/owner-list-2026-12-13.mjs lion-silvers`. **Way back:** the whole product before (2048 variants) is in `tools/out/owner-list/lavsko-sartse-before-2026-12-14.json`; delete the metafield, add the option again and recreate the variants from it.

## 2026-12-14 · Лотос: the white-stone main photos

- **Owner:** „Лотос fix it the photos ... they are missing“. The product was made with its worn photos only; the three white-stone main photos (approved later the same day) were never uploaded, the same fault as Близост. They are now first and linked to their 24 variants. All other products were checked: every one has its main photo.
- The six white gold photos had a pale yellow spot inside the band; only those tinted pixels were made neutral (local, 0 credits). Files replaced in folder 49 and in the store.
- **Tool:** `tools/owner-list-2026-12-13.mjs lotos`. **Way back:** the photos before the cleaning are in folder 49, `_стари снимки (не за качване)/преди 2026-12-14 без жълто петно/`, the old store copies in `tools/out/owner-list/old`.

## 2026-12-13 — The owner's list: silver first, missing photos, one pair of earrings, collection texts **(owner)**

Tool: `tools/owner-list-2026-12-13.mjs` (steps photos, silver-first, listopad, merge, lion, descriptions). Way back for
all product data: `tools/out/products-before-silver-first-2026-12-13.json`; removed photos: `tools/out/owner-list/old`;
photos before cleaning: `_стари снимки (не за качване)/преди 2026-12-13 чист под` in the piece's folder.

- **Silver first** (photo and price, option order): Акант and Дантела „925 сребро“; Вълна and Ветрило ×3 „925 сребро с
  патина“; Лъвско сърце „925 сребро“. `card-product.liquid`: a product whose first variant is silver starts on that
  very variant (before: the plain silver was preferred). Way back: put the gold values first in the option order.
- **Близост**: had no main photo (the three white-stone photos were approved but never uploaded); now first. Grey
  blotches on the floor cleaned on all 18 photos. **Орбита – обеци**: gold spots on the floor, black speckles in the
  gold and a white bite at the edge of the red, green and black stones removed on all 18 photos (locally, no credits).
- **Worn photos** white and rose: Ехо, Грация (existed, never uploaded), Морска звезда, Дантела (made locally from the
  yellow, outline by hand). Alt = the metal, not tied to a variant, so they stay for every stone.
- **Листопад – пръстен**: the standing photos are main for the white stone; the coloured stones still have only lying
  photos (reminder for 2026-12-14).
- **Лазур – обеци and Зора – обеци are one product** („Камък“: Синя капка / Розова капка). Зора's product was kept (it has
  the review) and took Лазур's name, address (`lazur-obetsi`), photos and collections; Лазур's old one is a draft,
  `lazur-obetsi-stara`. The set Зора takes it by the tag „Комплект Зора“ and shows the pink (cj-set-tile, cj-set-card,
  cj-set-picker, cj-set.liquid, card-product). Way back: publish the draft, remove the tag.
- **Лъвско сърце in silver**: €109, €99,99 with the sale (9 g × 12,1). Shopify holds 2048 variants in a product and the
  gold has 1728, so silver has all 16 sizes in 20 of the 36 stone pairs.
  The other 16 pairs in silver open the inquiry („Цена по запитване“) with that pair's white gold photo
  (`missingPair`, `drawMissing` in cj-natural-stones.js; photos listed in cj-stone-pair.liquid).
- **Лазур – обеци, the choice**: two open tiles „Синя капка / Розова капка“ (product-variant-picker, `cj-stones--plain`). Only
  the blue drop is photographed worn, so the set Зора shows no worn photo of the earrings.
- **Куршум: silver on request**: product tag „Сребро по запитване“ (product-variant-picker, cj-natural-stones.js,
  card-product). Way back: remove the tag, the price returns.
- **Fixed**: choosing 18K (or any metal on request) before a stone froze the page: two functions wrote the same line.
- **/collections/all**: heading „Всички бижута“ and a text (`all_title`, new `all_text` in main-collection-banner). All 25
  collections without a description got one.
- **Band „Изберете злато и камък“** after the 8th piece of a collection (phones: 7th), `cj-collection-extras` part
  'choice'; not on stone-free, silver and pearl collections.

## 2026-12-13 — Reviews: no date at all **(owner)**

- Owner, after seeing „Преди 4 дни“: "can we remove when they were made". The homepage cards show no time; on product
  pages the date line under the name is hidden (`assets/crown.css`). `assets/cj-review-dates.js` deleted. „Проверено“
  stays as in the entry below. Dates stay in Judge.me.
- Way back: revert this commit for „Преди N дни“.

## 2026-12-13 — Reviews: „Преди 4 дни“ instead of a date, and „Проверено“ **(owner)**

- Owner: "can we just write not the date but how many weeks ... are gone or with days" (hestiahome.bg), "and everywhere is
  written проверено can we do the same for ours or something similar".
- New `assets/cj-review-dates.js`: „Днес / Вчера / Преди N дни / седмици / месеца / години“. Homepage cards (beside the
  stars; they had no date) and Judge.me's reviews on product pages (was 12/09/2026, month first). Exact date on hover.
- „Проверено“: hestiahome's comes from Judge.me (`verified_buyer`: the review is tied to an order). The homepage cards now
  show it under the same condition; product pages get it from Judge.me itself. On this day all 10 reviews are
  `verified_buyer: false`, so it shows on none. Never print it on a review Judge.me has not verified (a false claim that a
  review is checked is a banned practice in the EU).
- Way back: revert this commit.

## 2026-12-13 — Item numbers of the last eight pieces **(owner)**

Written as SKU on every variant and in `tools/prices/weights.csv`: Лъжичка с релеф s515, Дълга лъжичка s1199, Лъжичка с
роза s1386 (owner wrote 1386; „s“ as on the old site), Вилица s1273, Лазур – обеци and Зора – обеци 3315 (the same
number, owner), Зора – пръстен 3293, Лазур – пръстен 3294. All 122 pieces now have one. Way back: empty the SKU.

## 2026-12-13 — Жар – висулка in silver €18; price tool reads every choice **(owner)**

Owner: "check the weight and if the price is right keep if not make it". 1,20 g × 16,5 = €20 full price, right; the sale
price was €19,99 („-0%“) because €18 was rounded to …9,99. Now €18 (silver and patina, all six stones).
- `tools/prices/update-prices.mjs`: …9,99 only when at least 3% of discount stays. It read only the first 100 variants of
  a piece; it now reads all (`more-variants.graphql`) and writes 200 at a time (needed when the sale ends, 6 January).
- All 5,726 variants checked against weight and rate: only these 12 were wrong. Missing weights of the new stone choices
  written (custom.weight_g, from weights.csv).
- Way back: the `prices-before-2026-12-13…csv` written by this run (tools/prices, not in git).

## 2026-12-13 — Сапфири filled, no Christmas order date, menu tidied **(owner)**

Owner: "blue stones stays in sapfier … like we made for rubin and emerald", "remove the date for the christmas … i want
everyone to order i will call them if something is going to come after christmas", and OK to the menu suggestions.
- Сапфири (and its Пръстени / Обеци / Висулки / Комплекти pages) was empty; now has the pieces made with blue stones:
  Лазур – пръстен, Лазур – обеци, Корона, Коледна звезда – обеци and – висулка, Дъга, Пеперуда. Cards start on blue.
  Homepage stones section: the tile „Сини камъни“ is „Сапфир“ again → /collections/сапфири.
- Product page: the two lines „За доставка преди Коледа поръчайте до …“ removed (`templates/product.json`; the settings
  stay, empty). Never show an order deadline for Christmas or New Year unless the owner asks.
- Menu: „Подаръци“ first until 25 December included, then back by itself (`snippets/cj-menu-order.liquid`, date inside;
  Navigation untouched). Phones: a category's page ends with the computer menu's picture and „Всички …“
  (`snippets/cj-menu-promo.liquid`), so the Navigation's same link is left out there (kept in Зодии, a long list).
  Computer: thin light scroll bar. Icons for За нас and Контакти (`snippets/cj-menu-link-icon.liquid`).
- Way back: revert 2d4f754e; remove the seven pieces from the Сапфири collections.

## 2026-12-13 — Stone colours as choices with their own photos; new main photos **(owner)**

Owner: "1 okay … just for the rings, 2 okay make it that way, 3okay" (to the plan for „_за Shopify 2026-12-13“).
- Admin, by `tools/stone-photos-2026-12-13.mjs` (plan only without `--apply`; safe to run again): 45 pieces got or filled
  the option „Камък“ with six zircons (бял, червен, зелен, син, розов, черен), each with a photo in every metal; price
  and SKU of every choice are those of the same metal and size before (checked against the backup, all pieces). 60 of 65
  main photos replaced (the other five are silver photos of pieces not sold in silver). On rings the old option „Color“
  was removed (Shopify allows three options; the metal already says the colour).
- Лъвско сърце has two stones: one option „Камъни“ („Очи червени, камък бял“, 36 values, 1,728 choices), shown as two
  groups, „Очи“ and „Камък в устата“ (`snippets/cj-stone-pair.liquid`, `assets/cj-natural-stones.js`; the panel opens
  whole, `assets/cj-stone-tiles.css`). Nothing can be added to the cart until both are chosen.
- `sections/main-product.liquid`: the details row „Камък“ follows the chosen stone.
- Filter „Цвят на камъка“ (custom.stone_colours) filled with the new colours.
- A photo marked exactly „925 сребро“ hides the white gold worn photo on silver (`cj-metal-photo`), so pieces without a
  silver photo of their own have „925 сребро, зелен цирконий“.
- Way back: `tools/out/products-before-stones-2026-12-13.json` (options, choices, prices, photos before; not in git); old
  photos in `tools/out/stone-photos-2026-12-13/old`; revert f4930766 for the two-group picker.

## 2026-12-13 — Footer tidied; free delivery said once above it **(owner)**

- Owner: "do you think the footer is good designed and postitioned", then "okay do it" to my list. Footer: the last row
  centred under the logo (it stood on the left); „Предоставено от Shopify“ removed; the contact e-mail as large as the
  links, on its own line (0.9rem on one line since 2026-09-19, the owner's wish then); the newsletter title on the left
  like the other columns (computers); on a phone, space between the line and the logo and no loose dot in the last row.
- Homepage dark band, third promise: „Бърза доставка / Готовите бижута пристигат за 3–5 работни дни.“ instead of
  „Безплатна доставка / Подаряваме доставката при поръчка над 500 €.“, which the strip of three just below also says.
  The product page's band is unchanged.
- Way back: delete the last block of crown.css „Footer, tidied“; `{{ powered_by_link }}` in `sections/footer.liquid`; the
  old words in `templates/index.json`.

## 2026-12-13 — Reviews: three cards in a row, and side by side on product pages **(owner)**

- Owner (four screenshots of hestiahome.bg's reviews): "look how my friends reviews looks like", then "okay do what
  you think is best all of the reviews are real btw".
- Homepage (`sections/review-cards.liquid`, `assets/review-cards.js`, `assets/section-review-cards.css`): three cards
  across (two on a tablet, one and a peek on a phone), heading on the left with one line „★★★★★ 5,0 10 отзива“ (the
  extra ★ in Judge.me's line is gone), black arrows on the right, „Вижте всички отзиви“ opens the row into a list.
  Judge.me's free carousel shows one at a time, so the script reads its reviews from the page and prints our cards;
  if it finds none, Judge.me's carousel stays. In the row a long review stops after five lines. A review of the shop
  says „Отзив за магазина“ instead of "Cullinan Jewelry". Judge.me's own page with all reviews is a paid option.
  The block reads at most 20 reviews (`max_reviews` in `templates/index.json`): raise it when there are more.
- Product pages (`assets/crown.css`): with three or more reviews on a piece, blush cards side by side (3 / 2 / 1);
  with one or two, the centred column as before.
- Way back: revert the commits „Reviews: three cards in a row …“ and the two after it.

## 2026-12-13 — Judge.me: widget and email colours set in the app **(owner)**

- Owner (screenshot of Judge.me's Setup guide): "you didn't do this ones". Set in the app, not in the theme:
  Review Widget: stars and bars #F5B301, button #000000, lighter text #595959 (were #108474, #108474, #7B7B7B);
  Branding: primary colour #000000 (was #108474), so the buttons in its emails are black.
- Checked: the app's email preview (photo reminder) has a black button; product page on the store preview (computer)
  looks as before, since crown.css already drew these colours.
- Not done: the store logo (the app's upload box cannot be reached by my tools; the owner adds
  `Cullinan лого за имейли.png`) and Import reviews (only for real reviews the owner already has elsewhere).
  Corner, font and logo size are paid-plan options; no trial started.
- Way back: the old values above, or „Reset to default“ in Judge.me → Settings → Branding.

## 2026-12-13: Home: „Вие избирате златото и камъка“

Owner: "a section that is for the people to know that they can choose the color and the material of the jewelry they
want … the three colors of our gold and … white red and green … you choose everything and make it". New section
`sections/cj-your-choice.liquid` (with `section-your-choice.css`, `cj-your-choice.js`; specification at its top), after
„Избрани бижута“. One large ring, Съзвездие, lines from its stone and band to three stone and three gold circles; a tap
opens the new photo in a circle from that part and changes the words, price and link. The nine photos are the product's
own variant photos (one photo recoloured, so the ring never moves): no new pictures, no credits. Another piece: theme
editor → Home → Your choice → Piece (and the two line starts). Way back: hide or remove `your_choice` in
`templates/index.json`.
Second phone version the same day (owner's OK, "if i don't like them we will get back the old one"): the ring across the
whole screen, one short line of text, name and price right under the ring. Computers unchanged. Way back: revert the
commit „Your choice band: second phone version“.

## 2026-12-13 — Menu: „Рубини“ and „Изумруди“ again **(owner, reverses 2026-11-30)**

Owner: "i want the name to be изумруд and рубини if anyone wants them they will get that why would you change the
name". Main menu → Камъни: „Червени камъни“ → „Рубини“ (/collections/рубини), „Зелени камъни“ → „Изумруди“
(/collections/изумруди), the menu as before 2026-11-30. This reverses the 2026-11-30 rule that zirconia pieces are
found only under the colour groups: the owner's reason is that real rubies and emeralds can be ordered (on request).
Рубини has 6 pieces and Изумруди 3 (Червени / Зелени камъни have 9 and 5: Дъга, Пеперуда, Лъвско сърце are not in
Рубини); the colour-group collections still exist. Way back: the two menu items → Червени камъни, Зелени камъни.

## 2026-12-13 — Menu Камъни: each stone once **(owner)**

Owner (screenshot of the phone menu): "why are there two rubins and other stones appear two times i said bring back
the old one". The doubles were „Рубини“ and „Изумруди“ at the end of Main menu → Камъни (added 2026-11-30 for the
natural stones on request), beside „Червени камъни“ / „Зелени камъни“ with the same pictures. Both removed (admin,
Content → Menus). Камъни now: Всички камъни, Диаманти, Сапфири, Червени камъни, Зелени камъни, Перли, Цирконий — the
old six in the old order. Червени / Зелени камъни kept rather than Рубини / Изумруди because our red and green stones
are zirconia (2026-11-30 naming rule); the Рубини / Изумруди collections still exist. Way back: add the two menu items
again (Рубин, Изумруд collections).

## 2026-12-13 — Menu: „Сапфири“ back under Камъни **(owner)**

Owner: "the collection in the menu for the stones why is it changed i want the old one fix that". The main-menu item
renamed on 2026-12-12 to „Сини камъни“ (/collections/сини-камъни, no stone picture in the menu) is again „Сапфири“
→ /collections/сапфири (admin, Content → Menus → Main menu), with its picture and „Мъдрост и вярност“. Сапфири has
no products (owner's choice; the homepage tile still opens Сини камъни). Way back: the same menu item → Сини камъни.

## 2026-12-12 — „Моля, изберете камък / размер.“ easier to see **(owner)**

Owner: "make моля изберете … in red more seeable people have to see it". Both notes (stone, `assets/cj-natural-stones.js`;
size, `snippets/cj-buy-helpers.liquid`) are now a pale red box (#fdecef) with a 4px red bar at the left, 15px bold
dark red text and one short shake when they appear (none with reduced motion); `assets/cj-stone-tiles.css`, last
block (loaded on every product page by the metal panel). The stone is asked for before the size (its submit check
moved to window, before the size check on document). Checked on the preview: Корона, computer and phone (390).
Way back: delete that CSS block (the old 13px red text in crown.css returns).

## 2026-12-12 — Stone not chosen in advance; cards show the zircon's price **(owner)**

Owner: "let the prices show the ones that are the zircons color and if someone is choosing a stone i want you to make
him go back and choose again make it like he didn't choose anything so he needs to click on it i think you made the
same for the sizes for the rings".
- Product page (`assets/cj-natural-stones.js` stonePending/drawPending/askForStone, `assets/cj-stone-tiles.css`): on a
  piece with more than one zircon (Корона, Коледна звезда ×2, Пеперуда, Дъга) the row reads „Изберете камък“, no
  tile is framed, the row's picture is hidden and the panel is open; „Добави в количката“ does not add, it opens the
  panel and shows „Моля, изберете камък.“ (as the ring sizes, snippets/cj-buy-helpers.liquid). Any tap on a stone,
  the one already checked included, or on a stone on request, counts. Pieces with one zircon are unchanged.
- Cards (`snippets/card-product.liquid`): „Цена по запитване“ and ?natural= on Рубини / Изумруди / Диаманти are off;
  the cards show the zircon's own price (with the colour's photo, 2026-12-12 cj_stone_start). Way back: remove
  „and false“ in the cj_card_want condition.
- Checked on the preview: Пеперуда (pending; cart button did not add, cart count unchanged; a tap clears it), Рубини
  (prices €169,99 … €477, red photos), Корона on a phone (390, no sideways scroll).

## 2026-12-12 — Same stone colour, same photo; stone collections and the filter keep the stone **(owner)**

Owner: "for every type of stone the same colors … red zircon, рубин and red stone laboratory for earrings butterflies
when you choose it to change to the same photo … when you pick the stone from the collection with the stones … the
piece be with the same stone and just to change the colors for the metal … the same for the filter … add there the
stone colors".
- Product page (`assets/cj-natural-stones.js` matchOwn): a stone on request first selects the piece's own zircon of
  the same colour (рубин → червен, изумруд → зелен, сапфир → син, розов сапфир → розов, черен диамант → черен,
  диамант → бял), so Естествен/Синтетичен рубин show the red zircon's photo. Pieces with a stone option: Корона,
  Коледна звезда ×2, Пеперуда, Дъга (the others have one stone).
- Cards (`snippets/card-product.liquid`, cj_stone_start): on Червени / Зелени / Сини камъни, Рубини, Изумруди,
  Диаманти, Сапфири and their „… с …“ pages a piece with a stone option starts on that colour's stone (photo,
  ?variant= link) and every metal circle keeps it; the pressed circle now compares with the card's own main photo.
- Filter: new product metafield custom.stone_colours (list, „Цвят на камъка“), filled for the 53 pieces with stones
  from the stone option, custom.stone („Цирконий“ = бял) and the tags Червени / Зелени / Сини камъни (Лазур: цветен
  + син). Values: Бял, Червен, Зелен, Син, Розов, Черен, Цветен цирконий, Перла. In Search & Discovery the filter
  „Цвят на камъка“ replaced „Камък“ (custom.stone, values „Цирконий“, „Червен и бял цирконий“…) and sits under
  „Метал“. With one stone colour chosen, the cards start on that stone too. New pieces need the metafield filled.
- Checked on the preview: Червени камъни (Дъга, Пеперуда red; white gold circle keeps red), Пеперуда „Синтетичен
  рубин“ → red photo, Обеци filtered „Зелен цирконий“ (computer and 390 phone).
- Way back: revert e95b28e1 and 976d0e4e; in Search & Discovery remove „Цвят на камъка“ and add back the filter on
  product metafield „Камък“.

## 2026-12-12 — 18K gold on request on every piece; metal panel open on load; stronger lines **(owner)**

Owner: "add 18k gold everywhere this запиване this will be ask for and the customer will pay капаро, also can that be
opened when you open a product … and should it be bold the arrow the lines and the text … you decide".
- „750 злато – 18K · по запитване“ in the metal list, right after 14K, on every piece without an 18K variant
  (`snippets/product-variant-picker.liquid`). Not a variant: it puts <product-info> in inquiry mode like a stone on
  request (`assets/cj-natural-stones.js`, data-cj-gold18): „Цена по запитване“, buy row hidden, text „В 18K жълто
  злато бижуто се изработва по поръчка срещу капаро. Цената даваме при запитване.“ (with a stone on request the two
  are joined), the question form gets „contact[Метал]“ and the message „… в 18K розово злато“. The colour circles
  still change the photo while 18K is chosen; choosing 14K or silver ends it. Amount of the капаро not given, so
  none is stated. Price/inquiry parts of `snippets/cj-natural-stones.liquid` now print on every piece; the class
  `cj-natural-stone` marks a stone on request alone (the own stone's frame).
- My call on opening: the metal panel is open when the page opens (every buyer chooses a metal and the circles were
  always visible before); the stone stays closed (most keep our zircon). Way back: in drawMetal `=== 'true'` and the
  row/panel markup aria-expanded false + hidden.
- My call on weight, gently: hairlines 0.14 → 0.28, carets thicker and larger, row titles 700, chosen value and tabs
  darker (`assets/cj-stone-tiles.css`, last block; delete it to go back).
- Checked on the preview: Корона (18K → Розово keeps 18K, photo rose; 18K + естествен диамант text; back to 14K and
  to the zircon: buy row returns), Вълна on a phone (390, no sideways scroll; order 14K, 18K, silvers).

## 2026-12-12 — Metal choice like Glamira's „Сплав/Цвят“: colour circles, then the metal **(owner)**

Owner: "i want like glamira choosing color then metal we need to make it the same as the one we made before … with the
circles not squares for the colors". Glamira (ring Lorenz): row „Сплав/Цвят“ with the chosen metal in grey, opening in
place a grey box „Цвят“ (three colour swatches) and a grey box „Метал“ (a radio list: 375 Злато – 9K … 925 Сребро).
- Ours (`snippets/product-variant-picker.liquid` material case, `assets/cj-natural-stones.js` pickMetal/drawMetal,
  `assets/cj-stone-tiles.css`): row „Метал“ like „Камък“ with the metal's circle; box „Цвят“: the same metal circles
  (cj-metal-swatch pictures), round, with names Жълто / Бяло / Розово (two-tone pieces: „Жълто и бяло“, „Розово и
  бяло“); box „Метал“: „585 злато – 14K“, „750 злато – 18K“ where it exists, „925 сребро“, „925 сребро с родий“,
  „925 сребро с патина“. Each value is split into colour + metal; a pick presses the option's own hidden radio, so
  variant, photos, price, the hidden colour option and the URL work as before. Silver counts as „Бяло“; a gold colour
  chosen while on silver goes to 14K of that colour. Closed when the page opens (like Glamira); its state survives
  the re-render.
- The old option-menu box stays in git history; the script now loads on every product page.
- Checked on the preview: Вълна on a computer (patina → Розово → Бяло: photo, price, URL follow), Корона on a phone (390,
  metal then stone row, no sideways scroll).
- Way back: revert 142395c1.

## 2026-12-12 — Stone choice opens like Glamira's, with the Произход tabs **(owner)**

Owner, after the grouped tiles: first "i want it to open like theirs … theirs is like ours for the metal" (tried: a
closed box like the metal's that dropped a panel over the page, commit 4e6b5a4e), then "you know what i want to open
like their not like our and to have произход всички естествени отгледани в лаборатория to open like thiers".
Glamira looked at again (ring Lorenz): a row „Камъни“ (bold) with the chosen stone in grey under it, the stone's
picture and a caret at the right; it opens in place a grey bar „ПРОИЗХОД · ВСИЧКИ · Естествен · Отгледан в
лаборатория“ and a scrolling box of groups by stone kind (Диамант, Скъпоценни камъни, …, Синтетичен цирконий) with
counts and carets; „Естествен“ shows only natural stones, „Отгледан в лаборатория“ the lab-grown ones and the zircons.
- Ours (`snippets/cj-natural-stones.liquid` part 'panel', `snippets/product-variant-picker.liquid`,
  `assets/cj-natural-stones.js`, `assets/cj-stone-tiles.css`): row „Камък“; panel in place; tabs „Всички /
  Естествени / Отгледани в лаборатория“; groups „Цирконий“ (our stones, the variants, first), „Диамант“, „Скъпоценни
  камъни“ (рубин, изумруд, сапфир, розов сапфир), natural first then „Синтетичен …“, „по запитване“ on the last two;
  counts follow the tab; each group folds with its caret. Open/closed, the tab and folded groups stay after a stone or
  size is picked (kept on <product-info>). A `?natural=` link opens the panel with that stone chosen.
- Not copied: Glamira's list/grid switch and its „Качество“ (quality) box under a chosen stone.
- Checked on the preview: Корона (computer: tabs, counts, zircon pick keeps panel and tab), Граф (natural diamond →
  inquiry), Дъга on a phone (390: no sideways scroll, the tab bar slides).
- Way back: revert 324f3098 and a9036217 (grouped tiles of earlier today return).

## 2026-12-12 — Stone choice like Glamira: our zircons first, natural and lab-grown on request **(owner)**

Owner: "you see how the stones are in glamira in their product page … our design is bad it just stones that are just
put there … i want to be like theirs естествени лабораторно направени i want the ones that we made to be first".
Glamira (looked at live, glamira.bg ring Lorenz): one panel, stones in groups with a capital heading and a count
(Диамант, Скъпоценни камъни, …, Синтетичен цирконий), every stone the same round brilliant from above, same size and
light, the chosen one framed; origin tabs (Всички / Естествен / Отгледан в лаборатория) not copied: with three short
groups they would only repeat the headings.
- **Pictures**: one Higgsfield sheet (Nano Banana 4k, 3 credits; `Claude outputs/stones-sheet-2026-12-12.png`) of six
  identical round brilliants (white, red, green, blue, pink, black), cropped to `assets/cj-stone-<colour>.jpg`
  (6–13 KB). `snippets/cj-stone-picture.liquid` uses them for every stone tile (a colour's zircon, natural and lab stone
  share the picture, as on Glamira); pearls keep the old picture; the menu and homepage stone pictures are unchanged.
- **Groups** (`snippets/product-variant-picker.liquid`, `snippets/cj-natural-stones.liquid`, `assets/cj-stone-tiles.css`):
  1. „Цирконий“ — the piece's own stones (the variants, with the price), first;
  2. „Естествени камъни“ and 3. „Създадени в лаборатория“, „по запитване“: for every colour the piece has, the real
     stone (бял → диамант, червен → рубин, зелен → изумруд, син → сапфир, розов → розов сапфир, черен → черен диамант),
     lab-grown named „Синтетичен …“ (rule of 2026-11-30). Every piece with zircons gets them now, not only the 13 tagged
     on 2026-11-30 (tags still add stones; ?natural= links from Рубини/Изумруди/Диаманти still work). No alternatives
     for „Цветен цирконий“ (Лазур, Зора), pearls, Роза (no stone data).
- Choosing one: „Цена по запитване“, buy row hidden, „Изпратете запитване“ (as before); text now „Със синтетичен рубин
  бижуто се изработва по поръчка. Цената зависи от камъка, затова я даваме при запитване.“ (с / със by the word).
- Checked on the preview: Корона (computer: groups, inquiry, back to zircon), Граф, Жар, Лъвско сърце, Дъга (phone 390).
- Way back: revert this commit (the old pictures are still in Shopify Files).

## 2026-12-12 — Launch checklist answers: Econt only, 3–5 / 3–20 days, Лотос, Близост, men's sizes, Сини камъни **(owner)**

Owner's answers to `docs/launch-checklist-2026-12-12.md`.
- **Delivery wording**: the product page delivery line says „Доставка: 3–5 работни дни“ for every piece (in stock and
  made to order); the „Доставка и връщане“ tab, the product FAQ and the About FAQ say made-to-order pieces arrive in
  3–20 working days (was 3–15). Way back: `templates/product.json` delivery_note label/text, shipping_tab, faq; `page.about.json` q_madetoorder.
- **Policies (admin, Settings → Policies)**: Спиди removed from shipping, returns, terms and privacy (Econt only);
  10–15 → 3–20 in shipping and terms; „Последна актуализация“ 12.12.2026. Shopify keeps past versions for 2 years.
- **Лазур – пръстен** 3,20 g (owner) → €458, €413 in the sale.
- **49 Лотос (2530) and 50 Близост (2791)** created from the three worn photos (no standing main photo yet; the
  worn photo is the first photo), in Online Store, collections Цирконий, Камъни, Пръстени с цирконий, Дамски Пръстени.
- **Men's ring sizes** (owner: "70 they can start with 55"): Лъвско сърце and Граф 55–70 (53, 54 removed), Вълна
  (unisex) 53–70; `tools/ring-sizes.mjs`. Way back: same tool with 53 60.
- **Сини камъни**: new smart collection (tag „Сини камъни“: Лазур – пръстен, Лазур – обеци, Дъга, Пеперуда, all blue
  zircons). The homepage tile and the main-menu entry „Сапфири“ (empty) now open it; real sapphires would go back
  under „Сапфири“. Way back: tile `sapphire` in `templates/index.json`, menu item in admin.
- Not changed: checkout rate transit 3–15 days; store address (owner changed it); За нея / За него photos (owner will send).

## 2026-12-10 — Pieces 44–48, 51, 52 in the shop **(owner)**

- Owner: "check and add the ready ones". Seven products from the finished photos (upload copies made with
  `tools/upload-copies.cjs`, checked on a sheet: rings standing, 46 and 52 worn on a man's hand, 48 lying as the owner
  chose), made with `tools/new-products-44-52.mjs` (a copy of the 28–33 script that also adds the manual collections):
  44 **Магнолия** (обеци, English lock), 45 **Ехо**, 46 **Лъвско сърце** (two red and one white zircon, men's),
  47 **Грация**, 48 **Морска звезда**, 51 **Арабеска**, 52 **Граф** (men's). Names are my choice (`docs/product-names.md`).
  14K yellow, white, rose; rings in sizes 53–60 (the owner gave no sizes; men's rings may need bigger ones); item
  numbers as SKU; photo alt = material. Collections: Обеци; Цирконий, Камъни, Пръстени с цирконий; Дамски Пръстени
  (45, 47, 48, 51) or Мъжки пръстени and Подаръци за него (46, 52). Online Store channel added in admin (bulk).
- Prices from the owner's weights (`weights.csv` rows renamed, `update-prices.mjs --apply`), Christmas −10% shown:
  e.g. Лъвско сърце €1,287 → €1,159.99, Магнолия €901 → €811, Грация €387 → €349.99.
- Checked on the main preview on a computer and at 390px (real page HTML in a 390px frame): photos, price, sale,
  sizes, breadcrumb.
- Not yet: 49 and 50 (no standing main photo), 53 (no photos).
- Way back: delete the seven products (handles magnoliya-obetsi, eho, lavsko-sartse, gratsiya, morska-zvezda,
  arabeska, graf) and rename their weights.csv rows back to the working names.

## 2026-12-10 — Item numbers and weights of pieces 44–53 **(owner)**

- Owner sent a box photo of each piece with its item number, plus the 14K weights: 44 flower earrings 1835, 6,30 g;
  45 ring with circles 2266, 6,90 g; 46 lion 1363, 9 g; 47 ring with an oval stone 2426, 2,70 g; 48 starfish 2880,
  5,50 g; 49 flower ring 2530, 2,35 g; 50 two bands 2791, 3,18 g; 51 wide openwork 2837, 5,45 g; 52 men's square stone
  2498, 4,90 g; 53 oval-stone earrings 2428, 3,82 g. Added to `tools/prices/weights.csv` under working names
  („работно име“, no products yet); rename each row to the product's name when the product is made, then run
  `update-prices.mjs --apply`. By rates.csv, 14K gold: 46 €1287, 45 €987, 44 €901, 48 €787, 51 €780, 52 €701,
  53 €547, 50 €455, 47 €387, 49 €337 (before the 10% Christmas sale).
- Way back: delete the ten rows dated 2026-12-10.

## 2026-12-09 — Christmas gift band on phones: boxes whole, words below **(owner)**

Owner: on the phone the words were not readable over the boxes and the boxes sat too low; "the right crop of the one
you already made". In a 4:5 phone band the boxes fill most of the picture, so no crop keeps the words off them. New
band setting „Phones: words“ (`phone_words`, default „Over the photograph“, so every other band is unchanged): „Below“
shows the phone photograph whole at its own shape and puts the words on the band's dark colour under it, no shade
(`sections/cj-gift-guide.liquid`, `assets/section-gift-guide.css`, block „Phones: words below“). The Christmas band
(`fluid-sizes` only) uses „Below“ with `xmas-gift-band-boxes-phone-square.jpg`: a 1200 × 1200 crop of the wide picture
(x 1215–2415, y 144–1344), all six boxes whole and centred, no new AI. Checked at 390px with the real page's markup and
styles, and at 1905px (computers unchanged). Way back: set the band's „Phones: words“ back to „Over“ and image_mobile
to `xmas-gift-band-boxes-phone.jpg`.

## 2026-12-09 — Christmas theme: „Подарък, който остава“ band shows the gift boxes **(owner)**

Owner: in the Christmas theme's homepage band „Коледа / Подарък, който остава“ add "the picture that is for Christmas
with the boxes". Source: `Кутии/Коледа 2026 Instagram и Facebook/01-vsichki-bez-tekst-2160.jpg` (4:5). The band is
about 2.5:1 on computers with the words on the left, so the picture was widened with Higgsfield outpaint twice (2 + 2
credits; the second after cutting the right fifth, so the boxes sit right of centre and the words have the fir and
the dark wall on the left). The outpaint redrew the boxes smaller and garbled „www.studio-cullinan.com“, so the boxes
were put back from the original picture locally (aligned with SIFT, feathered). Files: `xmas-gift-band-boxes.jpg`
(3168 × 1344, computers) and `xmas-gift-band-boxes-phone.jpg` (the original 4:5, phones), uploaded to Files in admin;
`templates/index.json` on `fluid-sizes` only (`xmas_band` image, image_mobile). Sources: `Коледа - начална снимка/
Подарък който остава - кутии - компютър.png`, `xmas-outpaint*.png`. Way back: remove the two image lines.

## 2026-12-09 — Луна – пръстен: worn photos from the About page picture **(owner)**

Owner: the „Нашата история“ picture on За нас has the Луна ring on the right hand; "cut it in half zoom it … used
for a worn photo". The ring there matches the product (pearl in four prongs, thin plain band). Crop of the original
(`За нас/about-story-hands.png`, 4800 × 3584): x 2428–4428, y 760–2760 (the right hand only, the other hand's fingertip
left out), 2048 × 2048, no AI. White and rose made locally (no credits): metal-swap.cjs, kept only inside a mask of
the ring's own gold pixels (Lab b* and b*/a*, darker-than-skin gold next to it, the top-right prong and the band's
end), the pearl left out (a first try with the BiRefNet outline greyed the pearl's rim and the skin round the cup).
Saved as „03 на ръка - <метал>.png“ in the ring's folders; the worn photo of 2026-12-06 (from the owner's raw photo,
never uploaded) moved to `чернови`. Uploaded to the product with alt „14К … злато“, so each metal's card and page show
their own hand. Way back: delete the three media in admin.

## 2026-12-09 — Collection descriptions rewritten: when to wear, why to buy **(owner)**

Owner on „Пръстени от комплекти“: say when to wear them and why to buy them, not what we have. All 22 descriptions
written earlier today now say the occasion and the reason (everyday wear, anniversaries, birthdays, gifts, a set that
can be completed later), calm, no superlatives; the ruby / emerald / diamond ones keep the natural-stone, made-to-order,
price-on-request sentence and the stone's three words. Texts: `tools/out/collection-descriptions-2026-12-09.json`.
Way back: the earlier texts are in that file's previous commit.

## 2026-12-09 — Collection pills: smaller text, shorter, sharper photos **(owner)**

Owner: text "a little bit smaller", pills "not that long but don't over do that", photos look low quality. Text 1.3rem
(was 1.4; phones 1.2, was 1.3), right padding 1.7rem (was 2.2; phones 1.3, was 1.6), gap photo–text 1rem (was 1.2).
Photos: the real cause was `image_tag`'s `width: 44`, which shrank the file itself to 44px (blurry on any sharp screen); now a plain `<img>` with 120 / 240px square files (`sizes="80px"`), zoomed 1.3× on the piece, so the piece
fills the small circle instead of sitting small in the middle of its white background. Way back: the commit before.

## 2026-12-09 — Descriptions for 22 collections; less space round the pills **(owner)**

Owner: the collections the pills open "don't have any descriptions", and the pills had too much white space round
them. Admin API (`collectionUpdate`), in the style of the existing ones (a sentence with a bold phrase, a second
sentence; the stone sub-collections repeat their stone's three words): Пръстени с камъни / без камъни / от комплекти,
Мъжки пръстени, Висулки с камъни / от комплекти, Вдъхновени от природата, Червен конец, Твърди гривни, Зодии – монети /
ажур, Брошки, Щипки за вратовръзка, and the ruby, emerald and diamond sub-collections, which say that the pieces there
are shown with the natural stone, made to order, price on request (as the cards there show). Texts:
`tools/out/collection-descriptions-2026-12-09.json`. Pills: 1.2 / 1.4rem above and below (was 2.4 / 2.8), phones
0.8 / 1.2rem (was 1.6 / 2). Way back: empty those descriptions in admin; old margins in the commit before.

## 2026-12-09 — Collection pills: oval, soft, centred **(owner)**

Owner: "the design for this things is bad not position well … i don't like the square forms for them maybe oval like
in moonmagic". `snippets/cj-collection-pills.liquid`: fully rounded pills with a round 38px photo, soft warm grey
(#f4f1ef), no border (the current one white with a thin ring), centred and wrapping on a computer with more space
above and below; phones scroll sideways. Recorded as an exception in design-system §5. Way back: the square CSS is in
the commit before this one.

## 2026-12-09 — Collection pills with photos; Christmas sale popup **(owner)**

Owner sent moonmagic's collection pills and its full-screen sale window: "can we add that things for us to". For the
popup the owner chose "Christmas −10% only" (no e-mail field, no prize draw: those need consent text / rules first).
- `snippets/cj-collection-pills.liquid`, rendered at the top of `sections/main-collection-product-grid.liquid`: a row of
  square pills (design system §5; moonmagic's are round), each with a 44px photo (collection image, else its first
  piece) and the collection's name. Main collection → its sub-collections; sub-collection → its main collection and
  sisters, the current one marked (aria-current). Groups are a list at the top of the snippet. Only published
  collections with pieces; the row needs two pills. Phones: scrolls sideways.
- `snippets/cj-sale-popup.liquid`, rendered before `</body>` in `layout/theme.liquid`: Капка pendant and ring worn photos
  at the sides (one on phones), a blush card: shop name, „Коледна отстъпка“, „−10% на всички бижута“, „Отстъпката вече е
  в цените, до 6 януари.“, black button „Разгледайте бижутата“ (all products), „Не, благодаря“. Once per visitor,
  3 s after the page opens; not on cart, password, account pages or in the editor; ends after 6 January 2027. Escape,
  the ×, „Не, благодаря“ or a click outside close it; focus stays inside while open.
Way back: delete the two render lines (and the snippets).

## 2026-12-09 — Collection trust tile: „Поръчайте с увереност“ **(owner)**

Owner did not like „Купувайте спокойно“ and chose „Поръчайте с увереност“ from six ideas. `snippets/cj-collection-extras.liquid`,
on two lines (Поръчайте / с увереност) like before. Way back: put „Купувайте<br>спокойно“ back in that line.

## 2026-12-09 — Price check; weights for Корона, Дълга лъжичка, the wide-arm cross, Дантела малка **(owner)**

Owner: "check the prices for any problems". All 965 variants were checked against the rules of 2026-12-06 (gold
140/130, silver 15/11, rhodium +2, all +10%, sale −10% rounded up, …9,99 near a 9); all were right except:
- „Червен конец – кръст с широки рамена“: both sizes cost the same (the product's 0,74 g beat the size rows). Owner:
  Малък 0,58 g, Голям 0,74 g, silver only in Голям. Variant weights set; three silver variants added in Голям only
  („925 сребро“, „… с родий“, „… с патина“, colour „сребро“, SKU 3284, white gold photo, as on 2026-11-25).
  Малък €90 → €81; silver €13 → €12, with rhodium €14 → €13.
- Дантела малка: Shopify had 11,9 g; owner: 12 is right. €1716 → €1545.
- Дълга лъжичка 11,10 g, Корона 2,15 g (owner), in weights.csv and written to the variants. Корона €308 → €279,99
  (all 72 variants); Дълга лъжичка gold €1588 → €1430, silver €135 → €122, with rhodium €159 → €144.
Only Лазур – пръстен has no weight now. Way back: `tools/prices/prices-before-2026-12-09.csv`.

## 2026-12-09 — Collection cards on a computer: the worn photo fills the frame **(owner)**

Owner sent a screenshot of Лазур – пръстен on hover: the worn photo (3:4) sat in the square frame with bands at its
sides, and the main photo's shadow showed through them. `assets/crown.css` (from 750px): the second slide has a white
back and `object-fit: cover`, so the worn photo fills the square (a little cut at the top and bottom). Phones already
used cover. Way back: delete the rule dated 2026-12-09 in crown.css.

## 2026-12-08 — Earrings 34–43: the fixed photos swapped in on the store **(owner)**

Owner: "the picture we upload for the products were with some defects now they are fixed so change them with the new
ones". `node tools/new-products-34-43.mjs --replace` uploads every photo from `_за качване` again (new cache
`tools/out/np-uploads-34-43-fixed.json`), adds them to the product in the same order and with the same alt text, points
every variant at its new photo, then removes the old photos. Prices, options, text and collections untouched.
Way back: the old photos were removed with the product media; to go back, put the older copies in `_за качване` and
run the same command.

## 2026-12-08 — Earrings 34–43: background, shadows, size **(owner)**

- Owner, on the photos ready for upload: "spots that are not in the right color the shadows looks terrible on some
  ... some of them are way to outzoomed ... the second picture ... should the same %". All 74 studio PNGs of 34–43:
  the faint panel/rectangle round each pair removed (paper exactly 251, 251, 253), long hard-edged shadows softened
  and faded before the frame edge; metal and stones untouched (pixels masked). The smallest pairs enlarged so every
  pair is about 52% of the height (width at most about 85%): 37 ×1.27, 38 (03 ×1.21, 04 ×1.13), 39 ×1.31, 41 (03) ×1.30;
  shadows that then reached the edge faded out. Originals in each `чернови` („преди поправка“, „преди увеличение“).
- Then the owner: "check for color spots ... the same model with different colors for the stones ... rhodium". Every
  version checked zoomed in and at 4× saturation: all 30 of 40 (six stone colours × three metals, plain and with
  rhodium) and the 18 of 43, plus the rest. No spots on metal or stones. Faint peach/gold tints on the floor and in the
  shadows (e.g. under 43's butterflies), the same in every metal, were neutralised in all 74 PNGs (floor only,
  masked from metal and stones of every version together; pixel diff: coloured stones and metal unchanged). Originals:
  „преди неутрален под 2026-12-08“ in each `чернови`.
- `_за качване`: all 74 JPGs replaced with the fixed photos (owner's request; `photography/export-earrings-34-43.py go`,
  same names, 2048 px, quality 92). The other session replaces the photos on the ten products. Way back: the „преди …“ copies.

## 2026-12-08 — Rings stand in their main photo; men's rings on a man's hand **(owner)**

- Owner: "Don't make them lay i want them standing that is why i send you pictures of them stand up" and "The lion
  one is a man jewelry". The 2026-10-14 rule (stone rings' main photo lies flat) is replaced: every ring's main photo
  stands, in the pose of the owner's box photos. Rings 45, 47, 48, 49, 50 were made lying and are redone standing;
  46 (lion) is worn on a man's hand. Way back: none needed, the owner's instruction.

## 2026-12-08 — Children's earrings 34–43 in the shop; collection „Детски обеци“ **(owner)**

- Owner: "there is new product add them they don't have names so make one they are earrings for kids so make a
  collection for kids earrings". Ten products made with `tools/new-products-34-43.mjs` from the `_за качване` copies:
  Безкрай, Сърчице, Венче, Листенце, Пътечка, Лъч, Дъга, Скреж, Искрици, Пеперуда (names: `docs/product-names.md`).
  14K yellow, white, rose; Дъга and Пеперуда with „Камък“ (бял, зелен, червен, син, розов, черен цирконий); Дъга also
  „Обков“ (Златен / С бял родий, yellow and rose only; Shopify's three-option limit, so no hidden Color, like Корона).
  Item numbers as SKU; weights in `tools/prices/weights.csv`, priced by `update-prices.mjs` (e.g. Лъч €191 → €172 on
  sale, Пътечка €279 → €252). Tag „Детски“; Online Store channel; also in Обеци, Цирконий, Камъни, Обеци с цирконий
  (Лъч: Обеци only); Безкрай and Сърчице tagged „Английско закопчаване“.
- New smart collection „Детски обеци“ (`/collections/детски-обеци`, tag Детски and type Обеци), published, and a menu
  item „Детски обеци“ under Обеци in the main menu (admin; linked by its encoded address because the link picker did
  not list the new collection yet).
- Theme: pink and black zirconia tiles show the zircon picture tinted (`snippets/cj-stone-picture.liquid`,
  `assets/cj-stone-tiles.css`) until real stone pictures exist.
- Way back: delete the ten products (tag Детски), the collection and the menu item in admin; revert this commit.

## 2026-12-06 — Bug: spoon and fork cards showed the silver photo with the gold price

- After the silver-first order, collection cards of the spoons and the fork showed the silver photo but the yellow
  gold price (€1.416 under a silver spoon). `snippets/card-product.liquid`: a product whose first variant is silver now
  starts on silver everywhere (photo, price, pressed silver circle), as cards in „Сребро“ already did. Way back: revert
  this commit.

## 2026-12-06 — Bug: stone section arrows had a missing translation

- `sections/stone-meanings.liquid` asked for `sections.slider.previous_slide` / `next_slide`, which do not exist, so
  screen readers heard „Translation missing…“ (the `default` never applies to a missing key). Now
  `general.slider.*` like cj-set and cj-may-like. Found with `shopify theme check`. Way back: revert this commit.

## 2026-12-06 — „Приблизително тегло“ for gold only; spoons and fork open on silver **(owner)**

- „Характеристики на бижуто“: the weight row is now „Приблизително тегло“ and shows only for a gold variant. It comes
  from the variant's custom.weight_g (the weight the price is made from), else the product's when it is one figure,
  else the description's „Тегло“ line (which is no longer printed as its own row). Before: „Тегло“ from the description
  only, so 20 products showed none. `sections/main-product.liquid`. Way back: revert this commit.
- Shopify data (not in git): the six spoons (Лъжичка с релеф, с камък, талисман, с роза, Дълга, Ажурна) and Вилица have
  their material values in the order 925 сребро, с родий, с патина, then 14К жълто, бяло, розово (variants follow), and
  the silver photo first, so cards and the product page open on silver. Way back: reorder in admin (Variants: drag the
  values; Media: drag the gold photo first).
- Products the price script cannot price (no weight): Корона, Лазур – пръстен, Дълга лъжичка (102 variants, €0).

## 2026-12-06 — The 11 g was Ажурна лъжичка's, not Дълга лъжичка's **(owner)**

- Owner: the spoon's 11 g is for Ажурна лъжичка (was 12,16 g, worked out from the old site's silver weight). Its gold
  variants' custom.weight_g set to 11 and repriced: gold €1573 / sale €1416, silver and patina €134 / €121, with rhodium
  €158 / €143. Дълга лъжичка: weights deleted, all six variants back to €0, no compare-at (as before 2026-12-06), until the
  owner sends its weight. Backup before this run: `tools/prices/prices-before-2026-12-06T1856.csv`
  (`update-prices.mjs` no longer overwrites a backup of the same day).

## 2026-12-06 — New price rates and sale rounding **(owner)**

- Owner's rates, kept with the +10% of 2026-12-02: 14K gold 140 €/g up to 1,20 g, 130 over (with +10%: 154 / 143,
  unchanged); silver 15 €/g up to 2,5 g, 11 over (with +10%: 16,5 / 12,1; were 24,2 / 16,5 / 13,2 in three bands, so
  silver is cheaper); rhodium +2 €/g (2,2 with +10%). `tools/prices/rates.csv`; the old file is
  `tools/prices/rates-before-2026-12-06.csv`.
- Sale −10% stays. Full (crossed-out) price rounded up to the whole euro, as before. Sale price (owner's rule, chosen
  from three): rounded UP to the whole euro (180,18 → 181), and when that euro ends in 8 or 9 it becomes …9,99 (188,23 →
  189,99; 188 → 189,99). Replaces the "whole euro or exact cents so the badge shows −10%" rule: the badge now shows the
  real percent, so some pieces show −9% (e.g. €186 → €169,99). `saleOf` in `update-prices.mjs`.
- Applied with `--apply`: 416 variants changed. `update-prices.mjs --apply` now saves every variant's price first to
  `tools/prices/prices-before-<date>.csv`; this run's is `prices-before-2026-12-06.csv`. Way back: put the old rates file
  back and restore the prices from that CSV (variant ids included).

## 2026-12-06 — Вилица and Дълга лъжичка priced **(owner)**

- Owner: fork 9,20 g, spoon 11 g, taken as 14K gold weights (the rule of 2026-11-26; silver is priced on the gold weight).
  Applied with `update-prices.mjs --apply` (were €0): Вилица gold €1316 / sale €1184, silver €122 / €110, with rhodium
  €142 / €128; Дълга лъжичка gold €1573 / €1416, silver and patina €146 / €131, with rhodium €170 / €153. Still without
  weight: Корона, Лазур – пръстен. Way back: empty the weights in the CSV and in the variants' custom.weight_g, set prices by hand.

## 2026-12-06 — Зора – пръстен and Лазур – обеци priced **(owner)**

- Owner: Зора – пръстен 4 g; Лазур – обеци the same as Зора – обеци (2,95 g), 14K gold. Added to
  `tools/prices/weights.csv`, applied with `update-prices.mjs --apply` (were €0): Зора – пръстен €572, on sale €515 (all 24
  variants); Лазур – обеци €422, on sale €380. Still without weight: Корона, Лазур – пръстен, Дълга лъжичка, Вилица.
  Way back: empty the weights in the CSV and in the variants' custom.weight_g, then set the prices by hand.

## 2026-12-06 — Листопад – обеци priced **(owner)**

- Owner: Листопад – обеци (2591) weigh 2,30 g (14K gold). Added to `tools/prices/weights.csv`, applied with
  `update-prices.mjs --apply`: €329, on sale €296, all three golds (were €0). Way back: empty the weight in the CSV and
  in the variants' custom.weight_g, then set the prices by hand.

## 2026-12-06 — Patina card picture back; Зора – обеци priced **(owner)**

- Owner: "for the beans for silver with patina keep the ones we made not the new one". `assets/cj-material-patina.jpg`
  is the earlier picture again (as in a10210a6); the patina circle and the white gold circle of 72e381a4 stay. Way
  back: `git checkout 72e381a4 -- assets/cj-material-patina.jpg`.
- Owner: Зора – обеци weigh 2,95 g (14K gold). Added to `tools/prices/weights.csv` and applied with
  `update-prices.mjs --apply`: €422, on sale €380, all three golds (were €0). Still without weight: Корона, Листопад – обеци,
  Лазур – обеци, Лазур – пръстен, Зора – пръстен, Дълга лъжичка, Вилица.

## 2026-12-06 — Patina only in the recesses; white gold circle neutral **(owner)** (card picture superseded: see above)

Owner: patina sits only "where you can't polish it, the other parts are polished as the normal silver"; white gold
"looks a little yellow". Patina circle remade in Higgsfield from the silver circle (dark only in the deepest folds;
the folds then deepened locally so it reads apart from plain silver at circle size) and the patina card remade from the
silver grain picture (two tries, 4 credits; polished tops, dark only in pits and gaps). White gold circle: the Files
picture (red 174 / blue 155) made neutral and a little brighter locally, `assets/cj-swatch-white.jpg`, used by
`cj-metal-swatch.liquid` for plain white gold (two-tone keeps its own). Silver circle 10% darker so white gold, silver
and patina read apart. Way back: git history of those assets and the snippet.

## 2026-12-06 — Metal circles for plain silver and silver with patina **(owner)**

Owner: "for the other two silver we don't have, make for them like the others have". The gold circles are pictures of
flowing polished metal (Shopify Files „ChatGPT_Image_…“); the silvers were flat colours. New `assets/cj-swatch-silver.jpg`
and `cj-swatch-patina.jpg` (Higgsfield, from the white gold circle's picture, 2 credits each; originals in
„00 Карти за материали/кръгчета сребро 2026-12-06“), used by `snippets/cj-metal-swatch.liquid` everywhere a metal
circle is drawn (cards, metal list, sets). Silver with rhodium keeps its light circle. Way back: the rgb values in that
snippet's history.

## 2026-12-06 — Material cards: gold casting grain instead of a polished disc **(owner)**

Owner: "something that looks more like gold rather than this", silver had no picture of its own; chose option A (a
heap of casting grain, the beads the atelier melts) over a small ingot (B) and a coil of wire (C). Made in Higgsfield
(Nano Banana 2 at 2k, 2 credits each, 12 in all): yellow from the old card as layout reference (same paper, light,
lower-left placement), then white, rose, silver and patina from the yellow so the heap is identical. White gold and
silver came out champagne (blue 47 below red); their metal was evened locally to a neutral white (white gold like the
red ring's, red about 5 above blue; silver a little warmer and softer); the paper untouched. `assets/cj-material-
yellow|white|rose|patina.jpg` replaced, new `cj-material-silver.jpg` for plain silver (silver with rhodium keeps the
white gold picture); grey dot `.cj-material--silver`. The two loose grains sat under „Прецизна изработка“; I removed them in Higgsfield (10 credits, 22 in all), but the owner had approved the picture as it was ("why would you generate it again it was good ... just position the text different make it more visible"), so the approved pictures are back and the card moved instead (crown.css „Material card“): picture 10% lower (top -14% → -4%), points column from 27% (was 31%) and wider (left 57%, right 4%; was 60% / 5%, so „си“ no longer sits alone), points in Jost 500. Way back: those three values. Originals: „00 Карти за материали/зърна 2026-12-06“ (the bead-free „2 …“ files are not used). Way back:
the previous pictures are in git (`git show 1e16e9ce:assets/cj-material-yellow.jpg` etc.) and revert the snippet line.

## 2026-12-06 — Phone: bigger description text and ring sizes **(owner)**

Owner: "yes do the two size changes", after the phone sizes audit. Under 750px only (`assets/crown.css` „Phone sizes for
reading and tapping“):
- The description over the price 13 → 15px, its „Прочетете повече“ 13 → 14px. Our customers are mostly 30–55 and 13px
  was the smallest running text on the page. **Reverses on phones** the owner's 2026-11-23 "make the text for the
  description smaller" (14 → 13px); computers keep 13px. Way back: delete rule 1.
- Ring size buttons 37 → 44px tall (the usual smallest comfortable tap), since a size must now be chosen. The metal
  buttons stay 40px. Way back: delete rule 2.

## 2026-12-05 — Selling list, part one: menu, ring size, phone buy bar, „Избрани бижута“ **(owner)**

Owner: "1.do it ; 2.okay do all of the 2", after the selling review.
- **Menu**: „Сребро“ moved from the end to sixth place, after „Гривни“ (Admin → Content → Menus → Main menu). Silver
  is a cheaper second line: after the gold kinds, not first, so the gold pieces still lead. Way back: move it to the
  end in the same menu.
- **Ring size not chosen in advance** (`snippets/cj-buy-helpers.liquid`, rendered at the end of
  `sections/main-product.liquid` on product pages): Shopify always has a variant, so 53 looked chosen and a customer
  could buy a ring in a size they never picked (rings cannot be resized). Now the size row shows nothing chosen until
  a size is tapped (53 included); „Добави в количката“ before that scrolls to the sizes and says „Моля, изберете
  размер.“ Only for an option named „Размер“ with more than one value.
- **Phone buy bar**: under 750px, once the page's own button is scrolled off screen, a white bar at the bottom shows
  the name, the price and a black „Добави в количката“ that presses the page's own button (size check and cart drawer
  as before). moonmagic and most big houses keep the buy button in reach on phones.
  Look: `assets/crown.css` „Buy helpers“. Way back for both: remove the render line in main-product.liquid.
- **„Най-продавани“ → „Избрани бижута“** on the homepage row (`templates/index.json`) and the search panel
  (`sections/cj-search-start.liquid`): the shop has no sales yet, so "best-selling" was not true. Way back: put the
  old words back in both once there are real sales. The about page's sort link „Най-продаваните“ (sort by best-selling)
  is left as it is.

## 2026-12-05 — Cards open the product in the picked metal; worn photos always in the main photo's metal **(owner)**

- Owner: "when you pick the metal color from the three circles when you open the product to be the one you pick ...
  silver with patina ... also if they are in set the ones in the set to be the same pick, also the worn photo for every
  product should be the same color as the main".
- `assets/card-swatches.js`: every link of a card gets `?variant=` of the pressed circle, at load and on every pick, so
  the product page opens on that metal (its photos, worn photo, material card, price). On the silver collections the
  card starts on silver, so it opens in silver. Natural-stone links keep their `?natural=`.
- Sets: nothing to change. The set cards on Комплекти already open each piece in the metal picked there (variant
  links), and „От същия комплект“ on the product page follows the page's metal, which now comes from the card.
- `snippets/card-product.liquid`: the hover/swipe worn photo is chosen for the card's first photo (`card_main_media`),
  not the product's featured one; on the silver collections 7 cards showed the yellow hand under a silver photo
  (Акант, Вълна, Ветрило, Дантела, Жар, two Червен конец crosses). The silver circle carries its own worn photo too.
- `snippets/cj-metal-photo.liquid`: silver borrows the white gold photos only when it has no photo of its own (Акант
  showed the white gold hand beside its silver one); the selected variant's own photo is never left out.
- Checked on the real preview: all 51 cards with a second photo on all/сребро/комплекти/висулки/обеци/пръстени match;
  all 377 product × metal pages show main and worn photo in one metal (lazur-obetsi and кръст-две-лица have two worn
  photos of the same metal, as uploaded); the Акант card's link follows the circle and opens in silver and in rose.
- Way back: revert these three files.

## 2026-12-05 — Strip of three a little smaller on phones **(owner)**
- Owner: "make the three things ... bigger a little bit smaller for phone". Phone only: icon 2.8 → 2.6rem, words
  1.5 → 1.4rem, capitals 1.3 → 1.2rem, rows 2 → 1.8rem (still larger than before today). Computer unchanged.
  Way back: the previous values in the comment in crown.css „Strip of three, bigger“.

## 2026-12-05 — Yellow review stars, new carousel arrows; strip of three bigger and on more pages **(owner)**

- Owner: "for the reviews the colors should be different so they can be seen better i want for the stars to be yellow
  for the others you choose". Every review star is now yellow #F5B301: the product widget and its cards, the rating
  under the product title, Judge.me's icon stars (homepage carousel, badges, cart; their `::before` takes the block's
  own colour, so it is overridden), the „5.00 ★“ summary, the write-a-review form, the histogram, the hero line (it
  was #F2C46D that morning) and the hand-made review cards (`section-review-cards.css`). My choice for the rest: the
  carousel's quote marks espresso #2A1E1A (Judge.me's picture used as a mask), so yellow is the one colour on the
  card; text stays black and #595959. Judge.me's block setting `stars_and_quote_marks_color` (#b76e79) left as it is.
- Owner: "the arrows in the home page for the review change them": black 4.8rem squares with a white chevron like
  the site's buttons; hover white with a black frame and a small lift (was: outlined 4.4rem squares).
- Owner: "add this three in every page ... Нека ви помогнем Поръчки и условия Всичко за нас the collections and
  pages that are there don't add them there and make the three thing bigger don't over do it". Read as: the strip
  of three (free delivery over €500, handmade since 1991, certificate) on every page except the pages those three
  footer columns open (Контакти, За нас, the policies, Отказ от договора) and the collections (they already have it).
  Added (`cj-trust-strip`, as on the homepage) to cart, search, 404, list-collections, blog, article, page (default),
  page.links, page.size-guide and „Любими“ (collection.wishlist). About a fifth bigger everywhere (crown.css
  „Strip of three, bigger“).
- Checked on the real preview: homepage carousel (computer and phone), product page stars, search page strip
  (computer), homepage strip (phone); no sideways scroll.
- Way back: the old colours are in the comments beside each value; delete the two new crown.css blocks; remove
  `trust_strip` from those ten templates.

## 2026-12-05 — Hero rating stars in gold; free-delivery bar in the cart **(owner)**

- Owner: „Блясък без усилие“'s review stars "change it for the eye to be seen". The rose gold #B76E79 was lost on the
  dark hero photo (computer and phone both put the line over it): bright warm gold #F2C46D, stars 1.6 → 1.9rem tall,
  text 1.3 → 1.4rem (`assets/crown.css` „Hero rating line“). Way back: those three values.
- Owner: "add in the cart the thing for the 500euro ... make it smaller ... stay over everything to be seen better".
  **Reverses 2026-11-23** („to big ... don't do it“ for the drawer and /cart), now as a compact version: one centred 12px
  line, a 3px bar with „€500“, no badge, no carrier line, ruby wash. Drawer: pinned under „Вашата количка“ above the
  pieces (stays while they scroll); /cart: full width under the title. Only with something in the cart.
  `snippets/cj-free-delivery.liquid` gets `compact` and `define_only` (the drawer is re-rendered with innerHTML, so the
  element is defined once outside it, and waits for its children when defined before them).
- Checked on the real preview: computer 1440 and phone 375, free (€708) and under €500 (€355: „Остават ви €145“, bar
  71%), adding a piece to an empty cart, /cart; no sideways scroll. Test cart emptied.
- Noticed, not changed: with reviews now published, Judge.me's own reviews block shows inside the cart drawer under
  „Може да харесате също“ (it was hidden only while empty).
- Way back: delete the „Free delivery bar, compact“ block in crown.css and the two renders (cart-drawer.liquid,
  main-cart-items.liquid).

## 2026-12-05 — Published reviews in a jeweller's look **(owner)**

Owner, on the first real review (Щипка за вратовръзка): "i don't like the design of the review can you make it look like
in the big brands". Seen on the live page: each review card repeats Judge.me's teal in an inline style, so our
widget-level colours never reached it (teal stars, letter-circle avatar, title left and button right).
- `assets/crown.css` („Published reviews, in a jeweller's look“): rose stars on every card; one centred column of at
  most 76rem; header stacked and centred (title, average, black button); sort and filter hidden until there are three
  reviews; each review between hairline rules: stars, the words at 1.8rem, then the name in small capitals and the
  date; no avatar circle.
- Checked on the real preview, at 1440 px and 375 px (the CSS injected on the page before the push; no sideways scroll).
- Not changeable from the theme: the date format (12/05/2026) and „5.0“ come from Judge.me's settings. The review is
  not „verified“: Judge.me verifies only reviews tied to an order in this store; merchants cannot mark one themselves
  (its support may verify with proof of purchase).
- Judge.me (looked at, nothing changed): review requests are on, sent 14 days after an order is fulfilled, no reminder;
  the request email is in Bulgarian but in Judge.me's teal with stock wording.
- Way back: delete the block from `crown.css`.

## 2026-12-05 — Marketing emails redone in the site's look; old gold logo removed from Messaging **(owner)**

Owner (screenshot of Messaging): "they are with the old logo and they look bad … i want like the big brand done".
- **Four campaign drafts** (Добре дошли, Ново от ателието: Луна, Идеи за коледен подарък, Благодарим ви…) replaced
  with `tools/newsletter-emails.mjs` v3 (code view, pasted): black free-delivery bar, CJ logo, menu, a full-width
  scene photo, rose label + light 30px title, black square button, product grid on #FCFBFC, scene tiles, a photo+text
  story on sand, the site's three promises, blush #E3CAC2 footer with unsubscribe. Phone: the story and promises stack
  (`box-sizing` fix after the first paste cut the story text). Thank-you preview text now matches the email.
- **Two automations** (abandoned checkout „Завършете поръчката си“ and „Бижутата ви още ви чакат“, which still had the
  gold script logo): section editor only, so the stock Header is **hidden** (eye icon) and the bold Arial heading
  deleted; a Custom Liquid header (`docs/email/newsletter/automation-*-header.html`) and the trust band
  (`automation-promises.html`) added; Shopify's product block kept (it lists the customer's pieces and the link back),
  centred, Futura, ink #2A1E1A / muted #7A6A64, button Futura 14. Subject/preview: lowercase „ви“ like the campaigns.
- **Messaging → Settings → Branding** (was not set up): CJ e-mail logo, Futura, text #2A1E1A, black buttons, footer
  blush #E3CAC2 with ink text, so new emails start in this look.
- Nothing sent or activated; all stay drafts (sender e-mail still unverified). Checked in the editors' previews,
  desktop and phone. Not touched: the workflow „Recover abandoned checkout“ shows **Active** in Automations (it was
  already), and the footer address „5006 Veliko Tarnovo“ comes from the store address (registry seat is 5000).
- Way back: v2 of the generator in git history, re-paste into each draft; automations: un-hide Header, delete the two
  Custom Liquid sections; Branding: Messaging → Settings → Branding, clear/restore.

## 2026-12-05 — Filters: fewer empty choices, stone data filled, „Бърза доставка (3–5 дни)“ **(owner)**

Owner: "add more filter and remove some that are not even supposed to be there". Looked at every collection's filters.
- **Removed where pointless** (snippets/facets.liquid): a list filter with one choice only is hidden (e.g. „Вид бижу:
  Пръстен“ on Пръстени, „Вид бижу: Обеци“ on Обеци), unless that choice is on. Size stays on ring collections only.
- **Stone filter fixed**: „Камък“ reads the product field custom.stone, which 13 pieces with white zircons lacked
  (Панделка; Орбита, Капка, Цвят, Листопад – пръстен, обеци, висулка; zircons per docs/product-names.md and
  photography/pieces/24-brooches.md). Set to „Цирконий“ through the API. Still without: Роза (stones not confirmed),
  Корона and Коледна звезда (the stone is the customer's choice of three colours).
- **Added**: „Бърза доставка (3–5 дни)“ (Search & Discovery, source custom.fast_delivery); only „Да“ is shown.
  Only 4 pieces are ticked so far (Червен конец – безкрайност, Ветрило – висулка, Вълна, Лъжичка с релеф).
Way back: delete the filter in Search & Discovery; revert the facets.liquid commits; the 13 stone values can be
cleared in each product's metafields.

## 2026-12-05 — Econt only; fuller „Любими“; silver photos in the silver sub-collections **(owner)**

- **Econt only** (owner: "we are going to work only with econt not speedy"): „Спиди“ removed from the site's own
  copy: meta description (layout/theme.liquid), the free-delivery box („С Еконт до офис или адрес“), the product
  page's delivery tab and „За нас“. **Not yet changed:** the four published policies (delivery, returns, terms,
  privacy) still name Спиди, as do their drafts in docs/legal; legal text, asked the owner first. Shipping rates in
  admin not touched (checkout).
- **„Любими“** (owner: "looks empty"): the empty state now has a rose heart, a heading „Все още нямате любими бижута“,
  „Натиснете сърцето върху бижу, което ви харесва, и ще го намерите тук.“ and the button, on the warm #f5f3ef band;
  under it „Може да ви харесат“ (featured-collection, all products, like the homepage's „Най-продавани“).
- **Silver sub-collections**: product cards start on silver (photo, price, pressed silver circle) in every collection
  whose handle contains „сребърни-“, as in „Сребро“ since 2026-12-02 (snippets/card-product.liquid).
- **Not changed:** the footer's „Отказ от договора“. The EU withdrawal-function rule (from 19 June 2026) asks for the
  words "withdraw from contract here" or an equally unambiguous wording, so the link keeps „договора“; the owner was
  told why. **Sharing picture:** already the CJ logo picture (checked: homepage, collections and the password page
  give files/preview.webp, the 2026-12-01 picture); product pages share the product photo.
Way back: revert this commit; the Speedy wording is in git history.

## 2026-12-05 — Product page: „Характеристики на бижуто“ and the trust strip; Сребро collections; gift descriptions **(owner)**

Owner: rename „Качество и детайли“ to „Характеристики на бижуто“; put the homepage's three (free delivery over €500,
handmade since 1991, certificate) on the product page; Silver in the menu with rings and the other kinds, with
collections; remove „рамкира лицето ви“ from Обеци; Подаръци had no description.
- **Tab name**: templates/product.json block heading and the schema default in sections/main-product.liquid.
- **Trust strip**: the homepage's `cj-trust-strip` section added as the last section of templates/product.json (after
  „Наскоро разгледани“), touching the footer like on the homepage and collections (top 40, bottom 0).
- **Silver collections (admin/API)**: Сребърни пръстени (3), обеци (2), висулки (5), кръстове (3), гривни (4); rule:
  product type = kind AND variant title contains „сребро“, so new silver pieces join on their own. Spoons use the
  existing „Лъжички и вилици“ (7). Each with a short factual description (сребро 925, ръчна изработка, проба, кутия).
- **Descriptions**: Обеци now „малкият детайл, който се забелязва първи“; descriptions written for Подаръци за нея / за
  него / до €100 / от €100 до €200 / над €200 and Лъжички и вилици (all were empty).
Way back: remove `trust_strip` from product.json; set the heading back; delete the five Сребърни collections and the
Сребро menu item in admin; descriptions can be cleared in admin.

## 2026-12-04 — Product page sale price redesigned; „Лъжичка с халка“ → „Ажурна лъжичка“ **(owner)**

Owner: the spoon "there is no халка remove that"; "the product page prices they look ugly made them look good in every
way".
- **Spoon:** the handle ends in an open drop-shaped frame with a leaf, not a ring. Title „Ажурна лъжичка“, handle
  azhurna-lazhichka (Shopify redirect from lazhichka-s-halka), description „Лъжичка с релефна дръжка, която завършва с
  ажурен край.“ Renamed in tools/prices/weights.csv, docs/product-names.md, photography/pieces/30-silver-spoons.md.
- **Sale price on the product page** (`snippets/price.liquid`, `assets/crown.css` „Product page sale price“): before,
  the old and the new price at the same 22px, „(-10%)“ in brackets and a brown „Разпродажба“ (clearance) badge below.
  Now the price you pay first (22px, ink), the old price after it (16px, grey, thin line through), a small square ruby
  tag „−10%“, and under them „Спестявате €174“ (amount ruby). The badge is hidden on the product page. Without a sale
  nothing changes; product cards unchanged.
Way back: delete the crown.css block and the two `price--large` branches in snippets/price.liquid; rename the product
back in admin (delete the redirect first).

## 2026-12-04 — Обеци in the menu: С камъни, С английско закопчаване, На винт (owner, admin only)

Owner: remove „С цирконий“ and „С перли“ from Обеци, make it „with stones“, add earrings with English lock and with
screw backs; names to be researched. Research: Bulgarian jewellers (aristo.bg) name the closures „английска
закопчалка“ / „английско закопчаване“, studs „карамфили“, and in everyday Bulgarian shop use „обеци на винт“; the big
brands (Pomellato, Ole Lynggaard) do not split by closure at all (Ole Lynggaard: pairs / singles / drops). Chosen:
short menu labels like the other columns. No theme file changed.
- Clasp from the photos (checked one by one): English lock (hinged, closes with a click) on Жар, Листопад, Цвят;
  studs with a back on Луна, Капка, Орбита, Коледна звезда, Лазур, Зора, Ветрило. Tags „Английско закопчаване“ (3) and
  „Винт“ (7) added.
- New automated collections (type Обеци + tag), published to the Online Store: „Обеци с камъни“ (tag С камъни, 9),
  „Обеци с английско закопчаване“ (3), „Обеци на винт“ (7), each with a one-line description.
- Main menu, Обеци: „С цирконий“ → „С камъни“ (same item, new link), „С перли“ → „С английско закопчаване“, new
  „На винт“. The collections „Обеци с цирконий“ and „Обеци с перли“ stay (still used by the stone pages).
- Note: collections made through the API (2026-10) start unpublished; publish them in admin (collection → channels →
  Online Store). Shopify's newest API (2027-01) creates rule collections with `sources`, not `ruleSet`; the CLI's
  `--version 2026-10` still takes `ruleSet`.
Way back: in Navigation rename/relink the two items back and delete „На винт“; delete the three collections; remove
the two tags.

## 2026-12-04 — Four more ads, one per metal **(owner)**

Owner: "okay do for more no matter the material". Same method as the Ветрило ad: Мъниста (yellow, champagne satin,
golden-hour light), Жар (yellow with red cubic zirconia, burgundy velvet, Christmas lights), Зора (rose, blush silk and
roses), Лазур (white, pale blue stone and water). Every piece checked zoomed in against its `-01` photo. Text as before;
on the two light scenes it is dark (espresso, navy). Captions say „червен цирконий“ / „цветни циркони“, never ruby or
sapphire. Each in its own folder in `pictures for instagram and facebook/` (… реклама 2026-12-04), overview
`Реклами 2026-12-04 - преглед.jpg`. 20 credits (4 × 3 scenes, 4 × 2 outpaints).

## 2026-12-04 — Facebook/Instagram ad: the silver Ветрило set **(owner)**

Owner: "what i wanted was an facebook add and instagram" (the menu picture made before stays as it is: "keep that").
Chosen piece: Ветрило (pendant, earrings, ring), the most striking silver set. Scene made whole by Nano Banana 2.1 from
the three white `-01` photos: midnight-blue velvet, frost crystals, cool light, warm bokeh far behind (winter, art-like,
per the ad rules); checked zoomed in against the product photos, no chain shown. Text set locally (ads may carry text,
site photos never): CULLINAN in Bodoni Moda, „Ветрило“, „Комплект от сребро 925“, „РЪЧНА ИЗРАБОТКА“; no 1991 or Veliko
Tarnovo. Files 4:5 (1080×1350, 2160×2700) and 9:16 story, each also without text, plus `текст.txt` (post and ad
captions) in `pictures for instagram and facebook/Сребро Ветрило реклама 2026-12-04/`. 5 credits (jobs 5d1b5581, 552d9bff).
Paid ads cannot link to the shop while it is private; the caption suggests a message button until then.

## 2026-12-04 — Phone menu: a silver picture of its own **(owner)**

- Owner: "add picture for the silver of products you choose". The „Бижута от сребро“ square in the phone menu showed
  the worn photo of „Ветрило – пръстен“; it now shows a new still life of **Богородица – голям медальон, Детелина and
  Вълна** in bright silver (my choice: three different kinds, a faith piece, a pendant and a ring, none of them
  repeated from the homepage silver band except Вълна) on the band's pale marble, so silver keeps one look.
- Nano Banana 2.1, 4k, 1:1, from the three bright-silver 01 photos and the band picture as style reference (job
  8f21504f, **3 credits**). Each piece compared zoomed with its own photo (clover leaves, dots and star; the face and
  folds of the medallion; the ring's relief and rims); two small coloured specks in the ring's groove greyed locally.
  Asset `assets/cj-menu-silver-phone.jpg` (900 × 900, centre 80% of the picture); sources in „Начална страница -
  плочки/Сребро“ (`menu-silver.png`, AI original in `чернови`).
- `snippets/header-drawer.liquid`: header setting „Снимка за сребро (телефон)“ still wins when filled; empty, the asset
  (the Ветрило lookup removed). Way back: revert this commit.

## 2026-12-04 — All prices +10%, Christmas -10% on all jewellery until 6 January **(owner)**

Owner: "make all of the prices 10% bigger then make a promotion that is for all the jewelry to be -10% for christmas
only"; shown as a crossed-out old price (owner's choice), ending 6 January.
- `tools/prices/rates.csv`: every rate ×1.1 (14K 140→154 and 130→143 €/g; silver 22→24,2, 15→16,5, 12→13,2; rhodium
  2→2,2). The tool still rounds up to the whole euro.
- New `tools/prices/sale.csv` (percent, now 10). `update-prices.mjs` is sale-aware: the full price goes to
  „compare at“, the price is the full price less 10%, whole euros when the rounded price still shows „(-10%)“, else
  exact with cents (42 cheap silver variants, e.g. €34 → €30,60), so the „(-10%)“ the theme prints is true. Variants
  with no weight keep their full price and get the same sale (none priced today: all are €0). New flag
  `--raise-unweighted N` for a one-off raise of those (not used this time). The price filter's lowest gold price uses
  the sale price.
- Applied: 753 variants on 103 products; the 140 €0 variants stay €0. Example: Съзвездие 1,4 g was €182, now €201
  crossed out, €181.
- Theme unchanged: cards and product pages already show the crossed-out price, „(-10%)“ and the sale badge.
- Before: `tools/prices/prices-before-2026-12-02.csv` (every variant's price and id).
- **Note for the owner/accountant:** in the EU (Omnibus rule, in Bulgaria the consumer protection law) a shop that
  announces a reduction must show as the old price the lowest price of the previous 30 days. The +10% prices were never
  charged before the -10%, so the accountant should confirm this before the store opens.
- **End (6 January, after the last day):** set `намаление (%)` to 0 in `sale.csv`, run
  `node tools/prices/update-prices.mjs --apply`: the +10% prices stay, „compare at“ is cleared. Way back to the old
  prices entirely: the old rates (above) and sale 0, then `--apply`.

## 2026-12-02 — Phone menu: the two picture lines in one style **(owner)**

Owner: the text under the pictures between „Контакти“ and the flag in the same font as the silver one; something
different for silver; the box text shorter. The box line on phones now uses the silver label's style (12px, 600,
capitals, wide tracking; `assets/crown.css` in „Menu gift-box picture“) and reads „Подаръчна кутия“ (was „Всяко
бижу пристига в подаръчна кутия“, three lines in capitals); computers keep the long line. Silver: „Сребро“ →
„Бижута от сребро“. Way back: the old font-size 1.3rem rule, the old texts in `snippets/cj-menu-boxes.liquid` and
`snippets/header-drawer.liquid`.

## 2026-12-02 — „злато“ / „сребро“ seen on photographs **(owner)**

Owner: in „Вашата зодия / Бижута по зодия“ the word „злато“ was black on the dark photograph and could not be seen.
Cause: the metals rule of 2026-11-23 (bold black, `snippets/cj-metals.liquid`) applied everywhere, also where the
text is white. Now, where the surrounding text is white (gift and faith bands with light words, a collection heading
with a picture, the dark colour schemes 3 and 4), the metals stay bold and take the white. Checked the other places
that use the snippet (atelier facts, category intro, about page, product drop-downs, collection headings without a
picture): all on light backgrounds, unchanged. Way back: delete the „Words over a photograph“ rule in `assets/crown.css`.

## 2026-12-02 — Homepage: silver band **(owner)**

- Owner: "a section for silver in the home page do it and make a picture of some of the products on silver for both
  phone and computer". A new band after „Вяра и закрила“, the same section as Зодии and Вяра и закрила
  (`cj-gift-guide`, block silver_band): eyebrow „Сребро 925“, heading „Бижута от сребро“, „Без покритие, с родий или с
  патина – изработени ръчно в нашето ателие.“, button „Разгледайте среброто“ → „Сребро“ (button turns into „Очаквайте
  скоро“ by itself if the collection is ever empty).
- Pictures: AI still life (Nano Banana 2.1, 4k) from the bright-silver main photos of Акант, Ветрило – висулка /
  обеци / пръстен and Вълна, on pale cool Carrara marble, soft daylight; computer 21:9 (pieces on the right, words
  left), phone 4:5 (pieces in the top part). Compared piece by piece with the real photos zoomed in; a 34-pixel red
  speck in Вълна's groove made grey. Files home-silver-band.jpg (3200 wide) and home-silver-band-phone-2.jpg (1500 ×
  1875), uploaded to Files; sources in „Начална страница - плочки/Сребро“. Checked on the phone preview, the words
  covered the lower pieces, so the phone picture was moved up: its empty top cut off, the marble below extended by a
  Higgsfield outpaint (low resolution, used only for the new marble; the sharp picture kept, seams blended); the first
  phone file stays in Files unused. 8 credits in all.
- The pale picture needed dark words: new section setting „Words“ (White on a soft shade / Dark, no shade); dark =
  espresso words, the site's black button with a white label, no shade. The other bands keep white words.
- Way back: remove silver_band from templates/index.json; the setting and its CSS block can stay or go (git history).

## 2026-12-02 — Worn photos of 28, 31, 32, 33 in every metal; gift-box picture in the menu **(owner)**

- Owner: "you didn't add the worn photos for the new products ... if you didn't edit the colors do it". The worn photos
  existed in one metal only (28 yellow; 31, 32, 33 silver with patina). Made locally, 0 credits, the piece unchanged:
  - 31 bangle, 32 ring, 33 ring: yellow, rose and white gold from the patina photo
    (`photography/worn-metals/worn-silver-to-gold.py`: BiRefNet outline of a box round the piece, each pixel keeps its
    brightness and takes the gold colour, patina lifted with gamma 0.6 as on their 01 photos). On the wrist the grey
    sleeve is dropped from the outline. 31 also gets plain silver (copy of white).
  - 28 earrings (03, 04 on the ear) and ring (03 on the hand): white and rose with `metal-swap.cjs`, kept only inside the
    piece's outline (BiRefNet on the box upscaled 2×; at 1× it missed most of the earring on skin) minus a disc over every
    warm or pale stone (`photography/worn-metals/worn-stones-swap.py`; colour alone cannot tell this gold from the
    yellow, orange and cognac stones). Blue and purple stones are not warm, so the swap leaves them. Every stone
    checked zoomed against the yellow photo.
- Saved in each piece's metal folders („03 на ухото / 04 на ухото 2 / 03 на ръка / 03 на китката - <metal>.png“), upload
  copies made, and **added to the Shopify products** with `tools/add-worn-28-33.mjs` (16 photos, alt = material, appended
  after the existing photos; nothing else changed): Лазур – пръстен +2, Лазур – обеци +4, Ветрило – пръстен +3, Вълна +3,
  Акант +4. Ring 29 (Зора) still has no worn photo (waiting for the owner's hand photo).
- Way back: delete those photos in each product's media in admin (file names `…-noseno.jpg` of these metals).
- Menu gift-box picture (owner: "between the contacts and the flag ... for christmas ... and for the main"): new
  `snippets/cj-menu-boxes.liquid`, rendered in `cj-desktop-menu.liquid` (all five boxes) and as the first square of the
  phone menu's picture row (`header-drawer.liquid`, the red box), with the live line „Всяко бижу пристига в подаръчна
  кутия“. Header setting „Снимка с кутиите в менюто“: Коледа (default) / Основна (без Коледа) / Без снимка; assets
  `cj-menu-boxes-{christmas|main}-{desktop|phone}.jpg` (square, from the box photos without text). How to switch after
  the holidays: `docs/tasks.md` §H. Way back: set „Без снимка“, or revert commit dc075328.

## 2026-12-02 — Phone menu: box and Сребро; silver cards; photo sizes evened out **(owner)**

- Phone menu (owner: "remove the other and keep the one for presents there and put next to it for silver"): in
  `snippets/header-drawer.liquid` the collection squares (mega-menu promo blocks) no longer show; the gift-box square
  stays and a **Сребро** square follows, opening the new „Сребро“ collection, only while it has products. Its picture:
  header setting „Снимка за сребро (телефон)“ (empty grey square until the owner picks one). Computers unchanged.
- New collections, published to the Online Store in admin: **Сребро** (automatic, variant title contains „сребро“,
  24 pieces; text „Бижута, които изработваме и в сребро 925: без покритие, с родий или с патина.“) and **Лъжички и
  вилици** (automatic, type Лъжичка or Вилица, 7 pieces) under Аксесоари in the main menu (owner: "you can there kitchen
  cookware collection").
- Silver collection cards (owner: "the start to be in silver photo when you click for yellow gold to apear the price
  for gold"): in „Сребро“ only, `snippets/card-product.liquid` starts each card on its plain-silver variant (not
  rhodium or patina): silver photo, silver price and a pressed silver circle first; the gold circles switch photo and
  price as before (`assets/card-swatches.js` unchanged).
- Silver price under the gold price on every card (owner: "more seable color"): `assets/crown.css` sets
  `.card__silver-price` to 1.4rem, weight 600, deep rose #9b4f5c (the old colour value was invalid, so it showed
  in plain ink).
- Photo sizes (owner: "the sizes shouldn't be so drastic between the models"): `photography/rescale-main.py` scales a
  finished 01 photo round its centre on its own paper colour, nothing else changed; originals in each piece's
  `чернови/преди мащабиране 2026-12-02/`. Scales: Луна, Листопад, Цвят ×0.88 (Цвят – обеци ×0.85); Зора – пръстен
  ×0.85; Вълна ×0.86; Ветрило – пръстен ×1.12, Ветрило – обеци ×1.32; Лазур and Зора – обеци ×1.06 (the stone earrings
  stay smaller than the others). Swapped on Shopify in place (same position, variants relinked, old photo removed).
- Menu pictures corrected (owner: "the one between the things i said is only for phone ... where you put this have
  to be all the boxes and there should be written something like all the gifts ... for the silver on phone ... the
  picture of the silver ring ветрило"):
  - The box picture between „Контакти“ and the flag is on **phones only** (the computer render in
    `snippets/cj-desktop-menu.liquid` removed): Коледа = the red box on the Christmas background, Основна = the red box
    on the plain background.
  - On computers the **„Подаръци“ column's picture is all five boxes** (Коледа or Основна by the same header
    setting), label „Всички подаръци“, linking to all products (`/collections/all`; no all-gifts collection exists).
    Header block „mega-promo-gifts“ holds the label and link. Replaces the model photo used for one hour the same day.
  - Phone „Сребро“ square: the worn (hand) photo of „Ветрило – пръстен“ in bright silver (owner: "the worn for the
    ring photo not the main"), while the header picture setting is empty.
  - Way back: put the render of cj-menu-boxes back in cj-desktop-menu, remove the cj_boxes_file lines and the
    block, and the cj_silver_img fallback in header-drawer (git history).
- Way back: restore the mega_menu_promo loop in header-drawer (git history) ; delete the two collections and the menu
  item in admin; revert the card-product and crown.css commit (41fbbc51); copy the originals back from
  `преди мащабиране 2026-12-02` and upload them again.

## 2026-12-02 — Pieces 28–33 on Shopify: 16 new products **(owner)**

- Owner: "upload the new products ... do them like the others if they don't have weight try to find it in the old
  website". `tools/new-products-28-33.mjs` (Shopify CLI, staged photo uploads, `productSet`) made 16 ACTIVE products in
  the structure of the 87 of 2026-11-22: options Ring size (rings, 53–60) / Jewelry material / hidden Color, photo alt
  = material, yellow first, variants not tracked and sold when out of stock, description „text + Детайли“ list,
  metafields metal, proba, stone. Silver variants: plain silver photo where one exists, patina photo for patina,
  rhodium the white photo.
- Names (my choice, one word that pictures the design, `docs/product-names.md`): 28 **Лазур** – пръстен / обеци (blue
  pear), 29 **Зора** – пръстен / обеци (pink pear), 32 **Ветрило** – висулка / обеци / пръстен, 33 **Вълна**, 31
  **Акант** (acanthus scrolls), 30 Лъжичка с релеф, Лъжичка с камък (long, red stone), Дълга лъжичка (long, no stone),
  Лъжичка талисман (the currency charm; no chain line, owner: not a pendant), Лъжичка с роза, Лъжичка с халка, Вилица.
- Metals per the piece sheets: 28/29 gold only; 32, 33 and spoons every metal (3 gold + 3 silver); fork no patina;
  bangle gold, silver, silver with patina (no rhodium said; no sizes yet). Stones of 28/29 written „цирконий“ (CLAUDE.md
  rule for coloured synthetic stones), counts from the piece sheets.
- Collections: kinds, Комплекти, Цирконий / Камъни / … с цирконий for 28–29, Дамски Пръстени; Вълна also Мъжки
  пръстени and Подаръци за него (owner: "for women and men"); spoons and fork in Аксесоари. New automatic
  „Комплект Лазур / Зора / Ветрило“ (title contains „<Name> –“) and each set piece's custom.komplekt.
- Weights: the 2026-12-01 old-site search; `weights.csv` rows renamed to the titles; `update-prices.mjs --apply`
  priced 143 variants on 10 products (e.g. Ветрило – висулка 14K €1,997, silver €185, rhodium €216). Gold weights of the
  silver pieces are estimates (silver × 1.28) and are not printed (no „Тегло“ line in these descriptions). SKUs only
  where the match is sure: s952–s954, s633, 3070, s1261, s1240, s1072. **No weight, so €0**: Лазур ×2, Зора ×2,
  Дълга лъжичка, Вилица (not on the old site; s1072 was given to the spoon with the stone).
- Online Store: the 16 products (bulk „Include in sales channels“) and the three set collections (each collection's
  channel switch) added in admin the same day; the CLI has no publications scope and API-made collections are not
  published. Checked on the preview: all 16 product pages open, set collections list their pieces, „От същия
  комплект“ shows on Ветрило and Лазур, spoon page on a 375 px phone without sideways scroll.
- Categories (owner: "add categories on the spoons and the fork ... do research first"): Shopify's taxonomy has exact
  ones, so the spoons are Home & Garden › Kitchen & Dining › Tableware › Flatware › Spoons, the fork › Forks (the
  general ones: their use is not known, so no dessert/coffee sub-type); Лъжичка талисман is a charm (owner: a charm,
  not a pendant), so Apparel & Accessories › Jewelry › Charms & Pendants › Charms. The theme does not read the
  category; only the automatic „Пръстени“ collection does (rings only). Way back: clear the category in admin.
- Way back: delete the 16 products and the three „Комплект“ collections in admin; rename the weights.csv rows back.

## 2026-12-02 — Gift boxes: which piece goes in which; social photos **(owner)**

- Box usage (owner, 2026-12-02): pink and dark brown boxes (lift-off lid) for rings, perhaps also a single pendant
  (owner's idea, not decided); red hinged box for earrings or a ring, perhaps two pieces such as pendant + earrings or
  ring + pendant; the big blue and peach drawer boxes with satin ribbon handles for sets. All carry the gold foil
  „Cullinan“ and www.studio-cullinan.com (the old site; the owner is fine with it showing).
- Instagram/Facebook photos (owner: one of each box and one of all, big boxes with handles up): Nano Banana 2.1 at 4k
  from the owner's raw photos (`pictures for the website/Кутии/сурови снимки 2026-12-02`), warm ivory stone and greige
  backdrop, no jewellery. Saved in `Кутии/за Instagram и Facebook 2026-12-02` (4k and 1080 x 1350). The group photo
  misspelt two web addresses („studia“, „cullinas“) and needed one edit; the blue box's logo, tinted red by the model,
  was turned back to gold locally. 21 credits.
- Then (owner: "the background is bad ... do research ... look at the big brands"): looked at Bulgari, Tiffany, Cartier,
  Monica Vinader and Missoma packaging photos. All use a **seamless backdrop** (one colour from floor to wall, no
  table edge, no stone pattern): Tiffany its own colour, Cartier white, Monica Vinader cream (or a deep contrast
  colour), Bulgari warm beige; soft daylight and a soft shadow. Ours had a stone tabletop and a separate grey wall.
  Chosen: one warm cream-blush seamless sweep for all six, measured and evened locally to background median
  239, 226, 219 (close to the site's soft blush band #F2E4DE, so the photos sit on the site and look like one set
  on Instagram; boxes untouched, outlined with BiRefNet). Backgrounds changed by one Nano Banana edit each (18);
  the group's blue logo again recoloured gold locally. Stone versions kept in „стар фон (камък)“. 39 credits in all.
- Then (owner: luxury, "more thrilling", good text, Christmas): Christmas posts for Instagram/Facebook in
  `Кутии/Коледа 2026 Instagram и Facebook`. Research: Tiffany's 2025 holiday campaign puts the box at the centre with
  ribbon and a cinematic feel; Cartier's festive page uses gift boxes in a snowy night with warm lights. Scene: deep
  emerald evening, warm gold bokeh and a tree, polished walnut (brown box on cream marble so it stands out), frosted
  fir, gold baubles, light snow; calm top quarter for text. Nano Banana 2.1 from the blush photos, 18 credits; all
  logos checked. Text set locally (site fonts: „CULLINAN“ in Bodoni Moda, Jost 500/400), only confirmed facts: every
  piece in a box, handmade, gold and silver, sets in the big box, free delivery over €500. Each post also without text.
- Then (owner: the box comes without a ribbon, „не идват с панделка“): the blue post's line is „Комплектите пристигат в
  голяма подаръчна кутия“ (was „… в голяма кутия с панделки“). Never say a box comes with a ribbon.

## 2026-12-01 — Workshop slides easier to use; category text; trust strip on the homepage **(owner)**

- „Как се ражда едно бижу“ (owner: "the buttons are not found easy, it is too big"): `assets/section-workshop-slides.css`
  block „Smaller photo, clearer arrows“: computers, the photo column 44% (was 55%, photo about 500px instead of 790px),
  so title, photo, text and arrows fit on one screen; the arrows sit right under the slide in line with the text (they
  were under a tall photo, below the screen); arrows 52px, the next one solid ink. Phones keep their joined control.
- Step 1's photo (owner: "quality is a little bit bad"): it is the owner's 1919 x 1026 screenshot, cut to 1026 x 1026
  and shown about 790px wide (now about 500px, which already helps). An AI upscale (Higgsfield, 2 credits) garbled the
  program's words („Saiid“, „Touis“) and was not used. A sharper photo needs a bigger capture from MatrixGold.
- „Разгледайте по категория“ intro (owner: no town name, „старата столица“, shorter): „От 1991 г. създаваме бижута на
  ръка в ателието си в старата столица. Всяко идва със собствен сертификат.“ (was „… във Велико Търново. Изберете
  своето – в злато или сребро, със собствен сертификат.“).
- The collections' strip of three (free delivery over €500, handmade since 1991, certificate) also at the end of the
  homepage, above the footer: new `sections/cj-trust-strip.liquid` (renders `cj-collection-extras` part 'strip').
- Then (owner): the strip full width and touching the footer exactly as on collections (no page-width box, bottom
  padding 0); phones, the workshop arrows sit on the photo (white 52px squares at the photo's middle, left and right;
  the one with nowhere to go is hidden) instead of a small outlined control under the text.
- Then (owner: "make the arrows like the normal we have for the other section ... in the same row as стъпка 1 от 4
  ... this arrow that are in a box i don't want"): plain ‹ › carets, no boxes or fill, like the product rows; the one
  with nowhere to go is pale. Phones: at the right end of the „Стъпка 1 от 4“ line; computers: under the text with the
  step marks. Way back: the earlier blocks above „Smaller photo, plain arrows“ in `section-workshop-slides.css`.
- Way back: delete the CSS block; put the old intro back; remove `trust_strip` from `templates/index.json`.

## 2026-12-01 — Christmas hero with a model; gifts for her and him as two panels; gifts by price removed **(owner)**

- Owner: "a hole woman model ... art ... more naked ... for computer in the right side and for phone in the midle and
  the jewelry ... above the text ... zoomed"; then "the body is like of a man", colours "like for the computer", and
  "the woman should be seen the hole picture". New photos (Higgsfield, Nano Banana 2 + outpaint + upscale, 36 credits
  in all for this hero today, owner's request): `hero-koleda-model-kompyutar-2.jpg` (21:9, the woman in the right
  half, bare shoulders, the bell) and `hero-koleda-model-telefon-2.jpg` (2:3; replaced the same evening by `hero-koleda-model-telefon-3.jpg`, made from scratch for the phone with natural low-key light, owner: "make the picture form the begining"; the same woman centred, the bell above
  the words). The first try (dresses, centred) and a purple, broad-shouldered phone photo were not used.
- Hero button „Разгледайте колекцията“ in the Christmas (experiments) theme's size (owner): `assets/crown.css` block
  „Hero button in the Christmas theme's size“: wider tracking, phones full width 52px tall, computers 300px+ wide and
  60px+ tall (seen on the preview: 386 x 70 at 1920px, 320 x 52 at 375px). Way back: delete the block.
- `assets/crown.css` (block „Christmas hero with a model“): the hero box takes the photo's exact shape on the
  full-width `.banner` (21:9 computers, 2:3 phones), no minimum height, no fixed/zoom picture, so the whole photo shows.
  Change the two ratios if the photos change shape.
- `sections/image-banner.liquid` „Phone image“ first failed to save on Shopify: a filter inside a `for` tag is not
  allowed (the whole section file was rejected silently; the template then lost its new setting and had to be re-sent).
- Homepage: „Подарък за всеки бюджет“ band removed (owner); the price collections stay in admin, unlinked. „За нея и
  за него“ is now `sections/cj-gift-duo.liquid` (+ `assets/section-gift-duo.css`): centred heading, two framed panels
  side by side (square on computers, tall on phones), deep rose and espresso until the owner's photos are set, each a
  link to its collection („Очаквайте скоро“ if empty).
- Way back: hero, clear Phone image and pick the earlier image in the theme editor and delete the crown.css block;
  gifts, put the `cj-gift-guide` bands back from git history (commit 168f7bb0).

## 2026-12-01 — Christmas hero: a wide photo for computers, the tall one for phones; gifts for him **(owner)**

- Owner: the bell hero "is not sized well". It was a 941 × 1672 portrait stretched over a wide screen (chain cut, blown
  up). Higgsfield outpaint to 16:9 (2 credits), then a Nano Banana 2 edit for a fuller bust (owner: "the tits should be
  bigger", 3 credits; dress, chain and bell unchanged, checked zoomed). File `hero-koleda-kambanka.jpg` (Shopify Files).
- `sections/image-banner.liquid`: new optional **Phone image** (`image_mobile`); when set (and no second image) phones
  under 750px get it through `<picture>`; `assets/crown.css` makes the `<picture>` display: contents so every existing
  hero rule still applies. Homepage: Image = the new wide photo, Phone image = the old portrait (owner: "do we have
  for phone and for computer").
- „Подаръци за него“ (manual collection): added „Спаси и съхрани“ (the big cross, owner) and „Детелина“ (owner's
  message about it; Детелина already had all three silver variants). Homepage band `gifts_for_her_him` („За нея и за
  него“, buttons „За нея“ / „За него“) after the featured collection; photo to come from the owner.
- Way back: clear Phone image and set Image back to `ChatGPT_Image_Aug_31_2026_08_09_00_PM.png` in the theme editor.

## 2026-12-01 — Gifts by price move from the menu to the homepage **(owner)**

Owner: "i don't think the ones with the prices are good to be in the menu i want them in the home page make a section";
the menu should have gifts for her, for him, for couples instead.
- `sections/cj-gift-guide.liquid`: up to three buttons (button 2 and 3 settings). One button: unchanged. Two or three:
  a row of smaller white buttons (`.gift-guide__buttons`, `assets/section-gift-guide.css`); a button whose collection
  is empty is left out.
- Homepage: new band `gifts_by_price` after „Разгледайте по категория“, words on the right: „Идеи за подарък / Подарък
  за всеки бюджет“, a sentence, buttons „До €100“, „€100 – €200“, „Над €200“ (price high to low). No photograph yet:
  the band shows its espresso background until the owner's photo is set in the theme editor.
- Header menu: the three price entries removed (the collections stay, used by the band). „Подаръци“ is now
  „За нея“ and „За него“ (owner's answers): „Подаръци за него“ (manual: Щипка за вратовръзка, Куршум) and „Подаръци
  за нея“ (automatic: owner wants "only cheaper pieces", no limit given, so price under €151 and above €0, and
  every piece in „Подаръци за него“ excluded; 39 pieces). Handles Cyrillic like the other collections. „За двойки“
  left out until there are pair pieces (owner). The parent „Подаръци“ links to „за нея“.
- The band's first sentence named „злато и сребро“; the site colours metal words (cj-metals), which went dark on the
  dark band, so the sentence now has no metal words.
- Way back: remove `gifts_by_price` from `templates/index.json`; in admin, change the menu entries back.

## 2026-12-01 — Box line, Christmas order-by line, gifts by price **(owner)**

Owner chose these from the website audit („2,3,4 do them“).
- Product page, trust lines: line 3 „Всяко бижу пристига в кутия“ with the existing box icon (`box` added to the
  trust-line icon list). Confirmed fact (owner, 2026-11-11).
- Product page, delivery block: a sentence-case line under the delivery time, „За доставка преди Коледа поръчайте до
  16 декември.“ for pieces that arrive in 3–5 working days (in stock or custom.fast_delivery) and „… до 2 декември.“
  for made-to-order pieces (3–15). Counted back from 23.12 (24.12 is a public holiday): 5 and 15 working days. Each
  date is a block setting (YYYY-MM-DD); after it the line is not rendered (server time, so a cached page can lag a
  little). Way back: empty the two texts in the template.
- Admin: three automatic collections, „Подаръци до €100“ (price < 101 and > 0.01; 20 pieces), „Подаръци от €100 до
  €200“ (< 201 and > 100.99; 48), „Подаръци над €200“ (> 200.99; 28); a product appears where any variant's price
  falls. Handles are Latin (podaratsi-…), unlike the older Cyrillic ones. Header menu: „Подаръци“ at the end with
  „До €100“, „От €100 до €200“, „Над €200“, linked with `?sort_by=price-descending` so the better pieces come first.
  The admin's collection page froze Chrome screenshots throughout; values were checked by reading the page.
  Way back: delete the menu entry and the three collections.
- Not done (owner): free cleaning (it is not free); gift wrap or card (later). The free-delivery bar and favourites
  already existed.

## 2026-12-01 — Two-tone pieces could not be bought

Found in the site audit: Орбита (`/products/orbita-prasten`) opened with „Неналично“ and no variant, though every
variant is for sale. Its materials are two-tone („14К жълто и бяло злато“, „14К розово и бяло злато“) and the hidden
colours are „жълто / бяло / розово злато“; `product-twin-match.liquid` took the longest colour found inside the
material, so every two-tone value matched „бяло злато“, a pairing that does not exist. Now a colour also counts when
its first and last words are both in the material, and the colour named first in the material wins (ties: longest
name, as before). One-tone materials pick the same colour as before. Way back: revert this commit.

## 2026-12-01 — Delivery line without stock counting **(owner)**

Owner: "i don't want to count everytime"; they also sell to shops, so stock numbers would not stay right. New product metafield **custom.fast_delivery** (True or false, name „Бърза доставка (3–5 дни)“, pinned on the product page in admin). Product page delivery line (`sections/main-product.liquid`, block delivery_note): ticked product → „Доставка: 3–5 работни дни“ (new settings fast_label / fast_text); counted stock above 0 still → „В наличност: доставка 3–5 работни дни“; everything else → „Изработка по поръчка: 3–15 работни дни“ (owner: 3–15 for pieces made, replacing 10–15). Same 3–15 in the product page's delivery tab and FAQ and on За нас. Econt's own app not installed: rating 2.1 and two shops reported losing money in August 2026; owner asked whether an app is needed at all. Way back: untick the products, or put 10–15 back in `templates/product.json` / `page.about.json`; the fast branch does nothing while no product is ticked.

---

## 2026-12-01 — Launch gaps: what was done in the admin **(owner)**

Owner's answers to the N2 audit (`docs/tasks.md`): 1 Econt, 2 ok, 3 do it, 4 firm registered, 5 waiting, 6 do it, 7 explain, 8 do it, 9 explain.
- **Delivery estimates** (Settings → Shipping): Automated → **Off**. Automated promised next-business-day dispatch and a Christmas line, wrong for 10–15-day made-to-order pieces. Way back: same screen, Automated.
- **Rate „Стандартна“** (Markets → Bulgaria → Shipping) was priced in **BGN**: 8.99 лв, free over 70 лв (≈ €36), transit 3–5 days. Owner: "we work only with euro". Now **EUR**: €4.60 (same amount, 8.99 / 1.95583), **free over €500** (owner, 2026-11-11), transit **3 to 15 business days** (stock 3–5, made to order 10–15). The €4.60 is the old figure converted, not an owner price; the Econt app will replace it.
- **Withdrawal page** was already Visible; the draft theme's footer already links it (`?view=withdrawal`); checked on the preview: form renders. The audit's "hidden" was wrong.
- **Categories**: Щипка за вратовръзка → Tie Clips (Clothing Accessories); Роза and Панделка → Brooches (Brooches & Lapel Pins). Only the category changed. Way back: clear the category field.
- **Abandoned-checkout e-mail** (Messaging → template „Възстановяване на незавършен процес на поръчка“): CJ logo header, heading „Избраните бижута Ви очакват“, line „Запазихме поръчката Ви. Можете да я завършите, когато пожелаете.“, preview „Поръчката Ви е запазена – завършете я с едно натискане.“, black button, blush #F2E4DE footer with black text. Saved as **draft**: Messaging will not turn it on while the sender is a Gmail address („verify email or authenticate domain“); it needs the shop's own domain. Goes to marketing subscribers only, 10 hours after a checkout is left.

---

## 2026-12-01 — Checkout in the shop's style **(owner)**

- Owner: "center it better and make it bigger … change … colors background luxury style". Checkout editor → Settings:
  logo centred, 180 px wide (was left, 130); palette black, white, grey, rose #B76E79, blush #F2E4DE; header
  background blush (a band like the site's), header accent (cart icon) and Accent (links, selections) rose, buttons
  black; headings and body Jost. Main background white and the order summary's grey stay Shopify's (this plan has no
  setting for the summary or for corner radius). PayPal's yellow express button is PayPal's own and cannot be styled.
  Saved; seen in the editor's preview.
- Way back: each setting back to „Default“ in the checkout editor (alignment Left, width 130).

## 2026-12-01 — New CJ logo in Brand settings and on the checkout **(owner)**

- Owner: "yes put the new logo in both". Settings → Brand (was empty): default logo `docs/brand/cullinan-brand-logo.png`
  (722 × 532, transparent, CJ over CULLINAN / JEWELRY, source `brand-set.html`) and square logo
  `cullinan-brand-square.png` (1000 × 1000, transparent, CJ only at 78 % so a circle crop keeps it, source
  `brand-square.html`). Checkout (Settings → Checkout → Customize → Logo): the same default logo, width 130 px
  (Shopify's 100 px made „JEWELRY“ too small), aligned left; it replaces the plain text „Cullinan Jewelry“. Saved and
  seen in the checkout editor's preview. Nothing else on the checkout changed: its blue buttons and links are
  Shopify's defaults, left for the owner to decide.
- Way back: Brand → Remove on each logo; checkout editor → Logo → remove the image.

## 2026-12-01 — Social sharing image with the new CJ logo **(owner)**

- Owner: the sharing picture (Online Store → Preferences → Social sharing image) still showed the old „CULLINAN
  JEWELRY“ wordmark with a grey fade; "we can change that too if it will make it better". New picture
  `docs/brand/cullinan-social-share.png` (2400 × 1256, Facebook's 1.91 : 1; source `docs/brand/social.html`): the
  links page's blush gradient, CJ, CULLINAN in Bodoni Moda, small JEWELRY, a rose hairline and „Бижута от злато и
  сребро · ръчна изработка“ (the homepage title's own words). Everything sits in the centre, so a square crop
  (WhatsApp, Viber) keeps the logo.
- Uploaded to Content → Files. Preferences' "Change image" opens the computer's own file window, which Claude cannot
  use, so the owner picked the file there (done 2026-12-01; the store now gives out `files/preview.webp`, checked:
  it is the new picture). Title and meta description unchanged.
- Way back: pick the old image again in Preferences (it stays in Files).

## 2026-12-01 — The new CJ logo everywhere **(owner)**

- Owner: "i like the new logo so do everything with it". Live in Shopify (checked in admin): the e-mail logo is the
  new CJ set, and all 14 notification templates are saved with the rose (each one byte-identical to `docs/email/`
  after saving; order confirmation looked at in Shopify's preview). The newsletters read the same logo
  (`shop.email_logo_url`).
- `docs/email/email-mockup.html`: the logo picture and the gold #B08D57 lines and labels → new logo and #B76E79.
- Certificate canvas: the A5 front and back (Main, Back) take the new CJ in place of the „C“ in a circle (front 96 px,
  a small one beside CULLINAN on the back) and the certificates' two colours only: white paper, black text, rose
  lines. The old small certificates stay on the canvas as the "before" row.
- Way back: e-mail logo `docs/email/cullinan-email-logo.png` in admin; `git revert` for the mockup; the canvas's
  version history for Main and Back.

## 2026-12-01 — E-mails in the new CJ logo's colours **(owner)**

- Owner: "we should change the design for the emails and the things we did because we have a logo … i am not sure
  if the logo will be okay but lets do it". The 14 notification templates (`tools/email-templates.mjs`) and the 4
  newsletters (`tools/newsletter-emails.mjs`) take the logo's rose #B76E79 in place of the old gold #9A7A45 (links,
  small labels) and the line under the logo #D6C3A1; nothing else in the templates changed (28 + 8 lines).
- New e-mail logo `docs/email/cullinan-email-logo-cj.png` (564 × 404, white): the CJ monogram over „CULLINAN“ (Bodoni
  Moda) and „JEWELRY“ (Jost), the same set as the links page. It is uploaded in admin (Settings → Notifications →
  Customize email templates → Logo, width 180) and the templates re-pasted from `docs/email/`.
- Way back: `GOLD = '#9A7A45'` and line `#D6C3A1` in both generators, run them, re-paste; upload
  `docs/email/cullinan-email-logo.png` again.

## 2026-12-01 — Weights of the new pieces 28–33 from the old site **(owner)**

- Owner: "find in the old website the weights of every product on silver and gold … write them how we did the other
  jewelry". The old site (saved scrape of studio-cullinan.com, 2,038 items) was compared by picture with pieces 28–33.
  Found, all as silver items: spoons s1072, s1261, s515 (not sure), s1386 (probably), s1240; bangle 31 = s3070 / gold
  3070, the same number as Дантела голяма; fan set s952 / s953 / s954; wave ring s633. Not on the old site: the fork
  and sets 28 and 29 (no weight).
- `weights.csv` holds 14K weights only (owner, 2026-11-26), so a silver weight is turned into a 14K estimate by the
  metals' density (14K ≈ 13.3 g/cm³, 925 silver ≈ 10.4, ×1.28), marked „изчислено“ with the silver figure in
  „откъде“. Rows use working names (no products yet); the price script lists them as matching no product until the
  products exist and the names are set. Bangle 31 takes the gold 3070 figure, 17.3 g.
- Way back: delete the rows marked „работно име“.

## 2026-12-01 — Certificate QR code made **(owner)**

Owner: make the QR code now, connect the domain later. `docs/certificate/cullinan-links-qr.svg` (segno 1.6.6, error
level L, version 3, 29 × 29 modules) encodes `https://2fp38p-az.myshopify.com/pages/links`: the store's permanent
address, which Shopify redirects to the primary domain once one is connected, so printed cards keep working. On the
certificate canvas's new backs (3.5–6 cm) it replaces the dashed box; modules 0.36 mm on the 3.5 cm card, 0.62 mm on
the 6 cm; every module of the rendered 3.5 and 6 cm backs checked against the data (0 mismatches). Until launch it
opens the password page; after the theme is published choose template `links` on the page. Way back: delete the file;
the canvas keeps the old backs.

## 2026-11-30 — Links page: background, working „Пишете ни“, call button on phones only **(owner)**

Owner: „Обадете се“ and „Пишете ни“ "can't open"; "add something in the background". A `mailto:` link does nothing
without a mail app (the owner uses Gmail in the browser) and `tel:` has nothing to dial on a computer. Now „Пишете ни“
opens the contact page (its form works everywhere) and the address is shown as text under the buttons; „Обадете се“
shows only on touch devices (`(hover: hover) and (pointer: fine)` hides it). Background: a full-screen soft blush that
fades into warm greige (scheme-2 #F2E4DE → scheme-6 #F5F3EF → white), white buttons on it. Way back: revert f04643e2.
- Same day (owner: "add colors to the buttons"): Instagram, Facebook and Pinterest are filled in their brand colours
  (the footer's: gradient #833AB4→#E1306C→#FD1D1D, #1877F2, #E60023), white labels; filled because phones have no
  hover. Shop stays black; call and e-mail stay white. Way back: revert 152e542f, 1fa8898c, 4d7ef3e3.
- Same day, luxury pass (owner: "does it look luxury ... if not change it"): the three full brand fills were the least
  premium thing on the page (it read as a generic link-in-bio page), so the brand colour now stays only in the icons
  (Instagram #C13584, Facebook #1877F2, Pinterest #E60023) on the white buttons. **This reverses part of the owner's
  "add colors"**; way back: revert 28344d3c (the fills return). Same commit: the name set as the brand, as in the
  footer and on the certificate (CULLINAN in Bodoni Moda 500, 0.2em; JEWELRY small, 0.42em), and a 4.8rem hairline
  in the logo's rose #B76E79 under the line.

## 2026-11-30 — New CJ on the website; the links page stands alone **(owner)**

- Owner approved the certificate canvas's new CJ ("change the logo in the website"): thin lines Bodoni Moda opsz 14
  (were the automatic, much thinner ones), J 52/100 instead of 44, moved left and down so its top bar sits midway
  between the C's arms (x 39, y 82; was 44, 80). New `assets/cj-logo.png` (188 × 240, transparent, made from white and
  black renders) and `assets/cj-favicon.png` (on white); `width` attributes 199 → 188 in header, footer brand and
  links page. Way back: the previous PNGs are in git history (commit before this one); put back 199.
- Links page (`page.links`): no announcement bar, header or footer (`layout/theme.liquid` skips both section groups
  when `template.suffix == 'links'`). Owner asked; agreed: people arrive from the certificate to choose where to go,
  and the page's own logo and „Онлайн магазин“ button replace the header. Way back: remove the two `unless`.

## 2026-11-30 — „Връзки“: the page the certificate QR code opens **(owner)**

Owner: a page inside the website that everyone can open with the QR code, "and there would be everything". New
`sections/cj-links.liquid` + `templates/page.links.json` (+ `assets/section-cj-links.css`): CJ logo, shop name, one
line, then full-width buttons: Онлайн магазин, Instagram, Facebook, Pinterest (from Theme settings → Social media),
Обадете се (+359 88 287 4895), Пишете ни (cullinanjewellery.bg@gmail.com). Page „Връзки“ created in admin, handle
`links`, visible, default template (the published theme has no `page.links`; same as Отказ от договора): on this theme
it shows with `?view=links`. After this theme is published: choose template `links` on the page, then the QR points to
`https://<domain>/pages/links`. Domain: owner wants cullinanjewellery.com or similar (not bought yet); the QR is made
only after it is connected. Way back: delete the page in admin and revert these commits.

## 2026-11-30 — Natural stones on request: „Цена по запитване“ **(owner)**

Owner: some pieces can also be made with real stones, but their price always changes, so ask instead of a price.
Pieces chosen by the owner carry a product tag „Естествен рубин“, „Естествен изумруд“ or „Естествен диамант“: Жар
(рубин), Корона (рубин, изумруд), Коледна звезда (рубин, изумруд), the white-stone rings (диамант); 13 products.
- Product page (`snippets/cj-natural-stones.liquid`, `assets/cj-natural-stones.js`, „Natural stones“ in
  `assets/cj-stone-tiles.css`): extra stone tiles marked „по запитване“ (Shopify allows only three options, so they are
  not variants). Choosing one hides the price, the buy row, the free-delivery bar and the delivery line, shows „Цена по
  запитване“, a short note and „Изпратете запитване“, which opens the existing question form with the stone filled in.
  Nothing natural can reach the cart. Choosing the piece's own stone goes back (the click handler matches only the tile
  buttons: the state attribute also sits on <product-info>, which first made every click inside it re-pick the stone).
- The pieces were added to Рубини (6), Изумруди (3), Диаманти (7) and their sub-collections; there the card shows
  „Цена по запитване“ and opens the piece with that stone chosen (`?natural=`; `snippets/card-product.liquid`).
- Main menu, Камъни: „Рубини“ and „Изумруди“ added at the end (the admin's reorder did not respond; move them by hand
  if wanted).
- Way back: revert 1c2d80a8 and the capture-phase fix; remove the tags and those collection memberships; delete the two
  menu items.

## 2026-11-30 — Stones named as what they are: „цирконий“, colour groups, a line on the product page **(owner)**

Owner: our coloured stones look like ruby / emerald but are synthetic (owner thinks coloured zircons, i.e. cubic
zirconia); they should be found with the ruby- and emerald-like stones while the stone field and description say what
they are, „like moonmagic, glamira“. Research (CIBJO Gemstone Book 2022 §4.3.3–4.3.5; ЗЗП чл. 68д; glamira.bg's
„Синтетичен цирконий“ group; Pandora's „red cubic zirconia“): only a real ruby or emerald (natural or lab-grown
corundum / beryl) may be called „рубин“ / „изумруд“, with „синтетичен“ as prominent as the name; a coloured cubic
zirconia is named as zirconia, and „в цвят рубин“ only describes its colour. Owner chose (2026-11-30): red and green
as „Червен / Зелен цирконий“, found under colour groups „Червени камъни“ / „Зелени камъни“ (Рубини, Изумруди kept
for real ones); and „Цирконий“ instead of „Циркон“ everywhere (циркон is a natural mineral).
- Shopify data (Admin API): 31 products — custom.stone „Цирконий“ / „Червен цирконий“, descriptions („циркон(и)“ →
  „цирконий / цирконии“, „Червен камък в цвят рубин“ → „Червен цирконий в цвят рубин“), tag Циркон → Цирконий, tags
  „Червени камъни“ (Жар ×3, Корона, Коледна звезда ×2) and „Зелени камъни“ (Корона, Коледна звезда ×2), the Камък option
  values of Корона and Коледна звезда → „Бял / Зелен / Червен цирконий“. Collections: „Циркон“ → „Цирконий“,
  „… с циркони“ → „… с цирконий“ and their descriptions; handles unchanged, so links still work.
- Theme: `sections/main-product.liquid` — a piece with a Камък option shows the chosen stone as its „Камък“ row; under
  the specs a zirconia gets „Цирконият е камък, създаден в лаборатория, с ярък блясък.“ plus „Червеният цирконий е в
  цвят рубин.“ (green: изумруд, blue: сапфир). `snippets/cj-menu-stone.liquid` — handles червени-камъни / зелени-камъни
  get the ruby / emerald picture, meaning and colour. Homepage stone tile „Циркон“ → „Цирконий“.
- Shopify admin: new automatic collections „Червени камъни“ (tag Червени камъни, 6 pieces) and „Зелени камъни“ (tag
  Зелени камъни, 3 pieces), on the Online Store; Main menu „Камъни“: Рубини → Червени камъни, Изумруди → Зелени камъни,
  Циркони → Цирконий; „С циркони“ under Обеци and Комплекти → „С цирконий“. `cj-menu-stone.liquid` also fixed: a menu
  link typed as a plain URL took the current page's stone meaning (Shopify's global `handle`).
- Way back: the data before the change is in `docs/archive/data/*-before-zirconium-2026-11-30.json` (re-apply with
  productUpdate / collectionUpdate); the theme parts by git revert. To be checked with the accountant / a lawyer with
  the other legal texts.

## 2026-11-29 — Hero words in the Christmas theme's sizes **(owner)**

Owner: "i like in the christmas theme how the size for the text are made". `assets/crown.css` „Hero words“: the
experiments theme's hero text rules copied to main (heading 36 / 52 / 64px, line under it 16 / 19px, eyebrow
12.5 / 14px, faint text shadow, wider button tracking). Text only; the button's size is unchanged. Way back: delete
the block.

## 2026-11-29 — Комплекти on a phone: one swipe row per set **(owner)**

Owner: the sets on the Комплекти page "look somehow bad" on a phone, "make it how you think is better". Seen at 390px:
each set was about two screens tall (one large photo plus two), names wrapped beside the circles, Комплект Жар's six
circles broke onto two rows, prices fell under names, and the „Купувайте спокойно“ tile took half the row with an empty
gap. Now, phones only (`assets/section-cj-sets.css`): the set's name on its own line, the metal and the circles under
it in one row; the pieces in one swipe row (each 78% wide, the next peeking in, square photos), so a set is about one
screen; the trust tile takes the whole row on this page. `assets/cj-set-card.js`: changing metal keeps the piece in
view. Computer unchanged. Way back: restore the phone block of `section-cj-sets.css` and `pick()` in
`cj-set-card.js` from git before this entry.

## 2026-11-29 — Silver with rhodium: +€2 per gram **(owner)**

- Owner: "for the silver with rhodium i want for every gram to add two euro because the rhodium cost a lot". New row
  `родий (добавка);0;1000;2` in `tools/prices/rates.csv`; `update-prices.mjs` adds it to silver's euro per gram for a
  variant whose value names „родий“ (on the gold weight, as all silver), then rounds up as before. Applied: 18
  variants (e.g. 1,4 g €31 → €34, 5,8 g €70 → €82); a re-run shows 0 changes. Plain silver and patina unchanged.
- Way back: delete the row and run `node tools/prices/update-prices.mjs --apply`.

## 2026-11-28 — Header: the CJ alone, bigger, in the centre **(owner)**

- Owner: "remove the text cullinan jewelry in the menu and make the logo bigger and in the center". The shop name in
  the header is now only for screen readers (`visually-hidden`); the CJ is 5.4rem on computers, 4.4rem on phones
  (was 3.8 / 2.8 beside the name), centred in the bar. The footer keeps the CJ with the name.
- Way back: revert this commit (the previous one has the CJ beside the name).

## 2026-11-28 — CJ monogram in the header, the footer and the browser tab **(owner)**

- Owner chose the certificate's CJ (Bodoni C with a smaller italic J tucked in) in our colours, black C and rose gold
  J #B76E79, and asked for it on the website, "in the footer too". New `assets/cj-logo.png` (drawn from Bodoni Moda
  600 in a browser, transparent, 199 × 240). Header: before the shop name (`sections/header.liquid`, both logo
  positions); phones: 2.8rem and the name's size gives up the monogram's width so it still never breaks. Footer:
  monogram over the name, centred, above the bottom row (`snippets/cj-footer-brand.liquid`). Favicon
  `assets/cj-favicon.png` is now the CJ on white (was a „C“ on blush). Styles: `crown.css` „CJ monogram“.
- Trademark: TMview check and certificate notes in `docs/legal/certificate-requirements.md`.
- Way back: revert this commit (the old favicon is in git history).

## 2026-11-27 — Material cards for plain silver and silver with patina **(owner)**

- Owner said yes to cards for the other two silvers. `snippets/cj-material-card.liquid`: „Сребро“ (white picture;
  „Сребро, проба 925“, „С проба на всяко бижу“, „Прецизна изработка“) and „Сребро с патина“ (new
  `assets/cj-material-patina.jpg`, the white picture with only the metal darkened locally; „Потъмнено с патина, която
  подчертава формата“); dark grey dot `.cj-material--patina` in `crown.css`. No shine promise for plain silver.
- Way back: revert this commit.

## 2026-11-27 — Black bar only at the top of the page; the header always stays **(owner)**

- Owner: the black bar disappears when scrolling down and shows at the start of any page; the menu (white header)
  must not disappear. `sections/announcement-bar.liquid`: any scroll sets `cj-scroll-up` (bar slides away, header at
  the very top), back at the top nothing (both show); the header no longer slides away scrolling down. CSS in
  `crown.css` „Top bar and sticky header“ unchanged. Replaces 2026-11-03 (down: only the bar; up: only the header).
- Way back: revert this commit.

## 2026-11-27 — Product cards: gold circles and gold price; price filter from the cheapest gold piece **(owner)**

- Owner: remove the silver circles under the card photos, keep the gold ones; silver prices showed as the card price
  („От €26“ on Детелина); show the silver price when the white gold circle is picked. `snippets/card-product.liquid`:
  silver values are not circles; the card price is the picked (first) gold circle's variant (`snippets/price.liquid`
  takes a `variant`); a product with silver has „Сребро: €X“ (its cheapest silver) under the price, shown while white
  gold is picked (`assets/card-swatches.js`, style in `crown.css`).
- Price filter (owner chose "Start at the cheapest piece"): the slider starts at the collection's lowest gold price
  (`custom.gold_price_min` on each collection, the shop's on /collections/all), written by
  `tools/prices/update-prices.mjs --apply`; `snippets/facets.liquid`, `snippets/price-facet.liquid`,
  `assets/collection-filters-desktop.js`. With a price chosen, a piece whose gold prices are all outside the range is
  left out of the grid (`sections/main-collection-product-grid.liquid`), since Shopify matches any variant, silver
  included. The product count above the grid is still Shopify's (it can count such a piece).
- Way back: revert the two commits of this entry; the collection metafields can stay (unused).

## 2026-11-26 — Silver on the product page: white gold's photos and a rhodium material card **(owner)**

- Owner: on silver the gallery showed one big photo, "not like the others", and no material card for silver with
  rhodium. Silver has no photos of its own; every extra photo is marked by alt text for one metal, so only the main
  photo was left. `snippets/cj-metal-photo.liquid`: a silver variant also shows the photos marked for white gold (the
  silver photo is the white gold one, owner 2026-11-25). `snippets/cj-material-card.liquid`: „925 сребро с родий“ gets
  a card on the white gold picture, words „Сребро с родий“, „Сребро, проба 925“, „Бяло родиево покритие, което пази
  блясъка“, „Прецизна изработка“. Plain silver and patina still have no card.
- Way back: revert this commit.

## 2026-11-26 — Silver priced on the gold weight **(owner)**

- Owner: "i don't want for the silver the weight ... make the price through the weight of the gold". Silver variants
  now take the 14K weight of the same piece and size, with the silver rates (rates.csv unchanged). `weights.csv` has
  no silver column; the script writes no weight to a silver variant. The 37 silver weights written earlier the same day
  (old-site s-numbers on Богородица голям медальон, Детелина, Жар ×3, Дантела голяма) were deleted, so silver variants
  show no weight. 55 silver prices on 12 products updated, e.g. Спаси и съхрани €70, Куршум €54, Вяра голям €31,
  Дантела голяма €208; every silver option now has a price. Only Корона and Листопад – обеци have no weight.
- Way back: `tools/prices/prices-before-2026-11-26.csv` (before both runs); the deleted silver weights are listed in
  the entry below.

## 2026-11-26 — Prices by weight; price table and one-command update **(owner)**

- Owner's rates (per gram, rounded up to the whole euro as chosen on 2026-11-18): 14K gold up to and including 1.2 g
  €140/g, above €130/g (replaces 1.00 g of 2026-11-18); silver under 1.5 g €22/g, 1.5–2 g €15/g, over 2 g €12/g. All
  14K colours one price; all three silvers one price. 18K is not an option on any product (none had one); the site
  already says we work in 14K and 18K (About, homepage facts, FAQ, collection tile), so no text changed.
- `tools/prices/`: `rates.csv` (the bands, owner edits), `weights.csv` (every product's 14K and silver weight with its
  source), `update-prices.mjs` (shows every change and writes `preview.csv`; `--apply` writes prices and fills only
  missing `custom.weight_g`). Weights entered in Shopify are 14K gold and are never changed (owner: "if i add the
  weight of the jewelry it is on gold and don't change that if it is missing add it"). Runs through Shopify CLI
  (`shopify store auth`, `shopify store execute`), no app or key.
- Weights: the owner's figures (`docs/weights-and-sizes.md`) first; missing ones from the old site
  studio-cullinan.com by item number (all 2,038 pages read: „Артикулен №“, „Тегло“). Silver from the old site's
  „s“ + number: Дантела голяма 15.5, Богородица голям медальон 2.9, Детелина 1.05, Жар 2.9 / 3.5 / 1.1 g. s759 and
  s1201 are different pieces (checked by picture), not used. A picture comparison of every piece against the 817 old
  silver photos found no other match, so no product gained a silver option.
- No weight anywhere: Корона, Листопад – обеци; silver of Дантела малка, ЧК двойна линия, ЧК дълъг кръст, Куршум,
  Спаси и съхрани, София, Вяра. These keep their price (€0 for those silvers).
- **Applied 2026-11-26** (owner's OK; Shopify CLI 5.1.0 installed, owner signed in with read/write products): 583
  variant prices and 241 missing weights written on 84 products; a second run finds nothing left to change. 357
  variants already had the owner's weight in Shopify and kept it. Some earlier prices fell to the rule (e.g. zodiac
  openwork about €250 → €176–210, Вихър €200 → €161, София €300 → €219). A product weight with two numbers
  (Плочка „0,85 / 1,05“) is not read; its sizes take 0.85 and 1.05 g from weights.csv.
- Way back: `tools/prices/prices-before-2026-11-26.csv` lists every variant's price before the run (column „цена сега“).

## 2026-11-25 — Роза brooch: new main photo uploaded **(owner)**

The owner's new main photo replaced the `01` file of the Роза brooch in yellow, rose and white gold in Shopify Files
(Replace keeps the name, alt text, product link and gallery position); silver variants use the white photo. The `03`
worn photos are unchanged. Checked on the storefront: the product serves the three new files in the same order.
Way back: Replace each file again with the old `01` from `Роза/чернови/преди новата снимка 2026-11-25/`.

## 2026-11-25 — Silver in three kinds; item numbers; sizes for ЧК широки рамена **(owner)**

- Owner: some pieces can be made in silver, „normal“, with white rhodium, or with patina. Added in Admin (one variant
  at a time with „Add variant“, so no unwanted combinations): „925 сребро“, „925 сребро с родий“, „925 сребро с
  патина“, colour „сребро“, the piece's item number as SKU, price €0 (owner: until they send prices), image = the
  white gold main photo (owner: for rhodium; used for plain and patina too until their own photos exist). On:
  Детелина, Богородица – голям медальон, Вяра (only Голям), Жар висулка, обеци, пръстен (every size 53–60, 24
  variants), Куршум, София, Спаси и съхрани, ЧК дълъг кръст, ЧК кръст с двойна линия.
- SKUs: ЧК кръст с камък 2744 (had none); ЧК кръст с широки рамена 3284 (was „3284gg“) and a new option Големина
  Малък / Голям like Вяра (Голям variants €0, own metal's photo). Dimensions not given.
- Theme: `main-product.liquid` names the kind in „Метал“ (Сребро / Сребро с родий / Сребро с патина) and in the
  material sentence (plain silver says only „Сребро 925 проба.“: no finish claimed); `cj-metal-swatch.liquid` draws
  rhodium a brighter cool white and patina a dark grey gradient, plain keeps its grey.
- Not done: silver weights (the description's gold weight is already hidden on silver); own photos for plain and
  patina silver.
- Way back: delete the variants in Admin (Products → piece → variant → Delete); revert this commit for the theme.

## 2026-11-25 — Роза brooch: the owner's new photo as the main photo, in every metal **(owner)**

- The owner's new photo (yellow rose and leaves, rhodium crescent with small stones) replaces `01` in all four metals;
  the old `01` files moved to `Роза/чернови/преди новата снимка 2026-11-25/` (not deleted), the new source kept in `чернови`.
- The photo's paper had a pink cast that `bg-soft.cjs` kept as pink patches round the shadow (sat > 12 counts as the
  piece): a smooth per-channel gain made the paper neutral first (brightness kept), then gold-standard F (yellow,
  rose, white, `--keep-sat`), bg-soft, frame `c` (76%), check-photo: all pass. Rose and white take the yellow's
  background exactly (only the metal mask changes) and its crop (`--like`); the crescent and its stones keep their
  bytes. Silver = white. Made locally, no credits. `03` worn photos unchanged. Upload copies remade.

## 2026-11-25 — „Как се ражда едно бижу“: photos for slides 2–4 (AI, owner's choice) **(owner)**

Owner sent 20 atelier photos (polishing wheel, bench, resin 3D printer). Picks: slide 2 the printed models in front of
the printer, slide 3 finishing a ring at the wooden bench, slide 4 the flower ring at the polishing wheel (photo „D“,
owner's choice, zoomed). Local grade first; owner then asked for AI and the most luxury look possible, explicitly
accepting that the jewellery, hands and scene may change ("i don't care if the jewelry gets different"). One Nano
Banana 2 edit each at 2k (6 credits; balance 543): printer without its brand name, warm taupe wall; clean hands, linen
sleeve, warm bench lamp (the ring came out warmer gold with five stones); steel and charcoal polishing machine instead
of the blue, cream wheel. Owner: "i like them". Uploaded to Files as `kak-se-razhda-02-3d-print.jpg`,
`-03-finishing.jpg`, `-04-polish.jpg` (2048 px); `templates/index.json` slides 2–4 `image`. These are atelier scenes,
not product photos: the product-photo rules (never change the jewellery) do not apply to them by the owner's choice.
Sources and AI files: `Claude outputs/workshop/`. **Way back**: remove the `image` lines from slides 2–4.

## 2026-11-25 — Newsletter emails as drafts in Shopify Messaging **(owner)**

Owner asked for the newsletter emails to be made and uploaded. Four „Code your own“ drafts in Messaging, same card as
the notifications (logo, gold line, black button, blush footer with a Bulgarian „Отпишете се“; Shopify's required
English `{{ unsubscribe_link }}` is kept but hidden): „Добре дошли в {{ shop.name }}“ (three collection tiles),
„Ново от ателието: Луна“ (pendant, earrings, ring), „Идеи за коледен подарък“ (six pieces), „Благодарим ви, че
избрахте {{ shop.name }}“ (cleaning and repair, two pieces). No prices (most products are €0). Generator
`tools/newsletter-emails.mjs`, copies in `docs/email/newsletter/`. Nothing sent or scheduled; the sender address is
still unverified. Welcome and thank-you are drafts, not automations yet (turning them on is the owner's call).
**Way back**: delete the four drafts in Messaging → Drafts.

Then (owner: „can you just go and do all of this“): the **Recover abandoned checkout** email was rewritten in our look
and Bulgarian (subject „Бижутата ви още ви чакат“, logo header, heading, a line on the handmade piece, box and
certificate, button „Завършете поръчката“, blush footer, English unsubscribe line hidden). Editing turned it into a
**draft**, and „Set to active“ is refused: Messaging sends only from a verified sender, and a Gmail address cannot be
verified (Settings → Notifications: Gmail is shown to customers as store+107185537364@shopifyemail.com). The store has
no custom domain (only 2fp38p-az.myshopify.com), so no Messaging email (automation or the four newsletters) can be
sent until the owner buys or connects a domain and authenticates it. Store is private, so nothing is lost meanwhile.
**Way back**: on the flow page edit the automation and „discard changes“ to return to Shopify's English default.

## 2026-11-25 — „Как се ражда едно бижу“, step 1: the 3D model screenshot **(owner)**

Owner's own screenshot of the ring in the CAD program (four views: top, front, right, perspective) is the photo of
slide 1 „Наш собствен дизайн“. The slide's frame is square (cover), so the 1919×1026 screenshot was cut locally to a
1026×1026 square from x 178 (the viewports' left edge): all four views with the whole ring stay in, the side panels
and the program's name are out. Uploaded to Files as `kak-se-razhda-01-3d-model.jpg`; `templates/index.json` slide_1
`image`. Slides 2–4 unchanged (text-only). **Way back**: remove the `image` line from slide_1.

## 2026-11-25 — All notification emails in the one-card layout; subject lines in plain Bulgarian **(owner)**

Owner liked the new order confirmation: "do the same for the other emails". Every email Shopify sends is now built by
`tools/email-templates.mjs` (cj-brand v2, one file per email in `docs/email/<slug>.liquid`, pasted whole into the
template): shipping confirmation, shipping update, out for delivery, delivered, cancelled, refund, order edited,
account activation, welcome, password reset, newsletter confirmation, contact customer, and the staff new-order
email; the order confirmation was regenerated from the same script. Same card as the order email: logo, gold line,
centred title, black button, one list of pieces (no Shopify delivery groups or pickup), totals on the right with
delivery written once, the blush footer inside the card („Само за екипа на Cullinan“ for staff). Shipping emails say
the whole order left in one parcel, show the courier's number and a „Проследете пратката“ button when the courier
gives a link. Refund shows the refunded amount once (Shopify's Bulgarian title said „Поръчката ви е доставена“ for a
full refund; fixed); Shopify's „up to 10 days“ line was dropped (not a fact we confirmed). Cancelled names only the
customer's own request, an unavailable piece or a declined payment as a reason, never "staff error". Staff email:
customer, e-mail, phone, note, each piece with SKU and „Налично / За изработка“, button to the order in admin.
Shopify refuses to save the activation and contact emails without a plain `{{ custom_message }}`; both have it.
Subject lines replaced where Shopify's translation was garbled or stiff (e.g. „Доставена е пратка от поръчка #9999 е
на път“ → „Поръчка #9999 е на път“); order confirmation, staff and contact subjects kept. Every preview checked in
admin; test shipping email sent to the shop inbox. `tools/email-brand.js` (v1) is superseded.
**Way back**: per email, „Revert to → Default“ on its preview page (also resets its subject).

## 2026-11-25 — Order confirmation email rewritten as one card **(owner)**

Owner on the test order email: too many things shown, a pickup/shop delivery that does not exist (only Econt and
Speedy), „Безплатно“ under every item, prices and totals sitting on the left, the pink footer outside the email, and
pieces must not look as if they come one by one ("they will come in one day when they are all ready"). The template
(Settings → Notifications → Order confirmation) is now our own Liquid, kept in `docs/email/order-confirmation.liquid`:
one 560px white card on #F5F3EF, logo and gold line, order label, title, intro, black button; one list „Вашите бижута“
with photo, name, variant, price right-aligned (no Shopify delivery groups, no pickup sections, no per-item free);
full-width totals with „Доставка: Безплатна“ written once when shipping is 0, taxes only above 0; a grey note
„Всички бижута от поръчката пристигат заедно, в една пратка.“, with „Срок за доставка: 3–5 / 10–15 работни дни“ only
when Shopify tracks stock (10–15 if any piece is made to order); „Доставка до“ and „Опаковка“ side by side, stacked on
phones; the blush footer inside the card. Inline styles so mail apps keep them. Checked on the admin preview at
desktop and 375px width; test email sent to the shop inbox. Pickup and local delivery are Off in Shipping settings
(the pickup lines were Shopify's sample data). Not changed: the other emails still use the v1 look (footer as a full
band, Shopify's item layout); Shopify's "Automated dates" delivery estimates at checkout (a checkout setting, ask first).
**Way back**: on the template's preview page „Revert to → Default“, then run `tools/email-brand.js` (v1) again.

## 2026-11-25 — Emails in the Cullinan look; logo with the diamond **(owner)**

Owner: "i want it to look cool and luxury" for customers, and the same for the emails to us. Mockup approved first
(`docs/email/email-mockup.html`); owner's changes: intro „Получихме поръчката ви. Ще ви пишем отново, когато пратката
тръгне към вас.“ (not „вече се грижим за нея“), diamond lines thicker, growing inwards only, same outer size.
- Logo: the owner's PDF wordmark (vector) with an outlined diamond above it, as on Instagram, gold #B08D57
  (`docs/email/cullinan-logo-gold.svg/.png`, black version too). Uploaded in Settings → Notifications → Customize
  email templates (`cullinan-email-logo.png`, size 180); accent colour #000000 (was Shopify blue).
- Customer emails (order confirmation, shipping confirmation, shipping update, out for delivery, delivered, cancelled,
  refund, order edited, account invite/welcome/reset, contact customer, marketing confirmation): edited with
  `tools/email-brand.js` (marker `cj-brand v1`): Jost with Helvetica fallback, logo centred, gold hairline, gold
  spaced label „Поръчка #…“, centred title and intro, square black buttons with spaced capitals, no Shop app button
  and no „или Посетете нашия магазин“, blush footer band (Ръчна изработка от 1991 · Ателие във Велико Търново ·
  reply to this email · Instagram / Facebook) in place of Shopify's contact line.
- Order confirmation only: „Благодарим ви, <име>“; the intro sentence above; „Всяко бижу пристига в кутия, с
  индивидуален сертификат.“; under each piece „Налично · 3–5 работни дни“ / „Изработва се · 10–15 работни дни“ when
  Shopify tracks the variant's stock (quantity ≥ 0 after the order = was in stock). **Not yet seen on a real order**
  (Shopify's sample has no stock data).
- Shipping emails: the main button is „Проследете пратката“ to the courier's tracking link when there is one, else
  „Вижте поръчката“; the tracking-number line kept. Whether Shopify follows Econt / Speedy for „out for delivery“ and
  „delivered“ is not checked.
- Staff „New order“: our logo, „Нова поръчка · #…“ with the customer and total, black buttons, blush band „Само за
  екипа на Cullinan“ in place of Shopify's logo and Ottawa address.
- First try of the shipping email replaced the tracking-number line by mistake (the first `disclaimer__subtext`);
  reverted to Shopify's default and redone (the script now only touches the footer row).
- Tests of order confirmation, shipping confirmation and new order sent to the store email.
- Way back: each template's „Revert to → Default“ in its preview page (Shopify's Bulgarian default); logo „Remove“
  and accent colour #1990C6 in Customize email templates.

## 2026-11-25 — The zoomed and replaced photos uploaded to Shopify **(owner)**

The owner's finished photos from `_за качване` (list: `docs/photos-ready.md`) are on the store, unedited.
- 207 replaced through Files → Replace, which keeps the file name, alt text, product references and gallery position
  (uploading a file with the same name only makes a copy with a code in its name): crosses 06–09 `03`, zodiacs `01`
  and `03`, the new pendants `01` and `03`, the pearl pendant `03`, the leaf ring `01`, all 42 red-thread bracelet
  `01`, the brooches `03`.
- 42 new `03` worn photos (Детелина, Колибри and every piece of sets 15–18, three metals each) uploaded and added at
  the end of their 14 products' galleries, alt text the metal („14К жълто злато“, „14К бяло злато“, „14К розово
  злато“, Cyrillic К) so the theme shows each only for its metal.
- Silver skipped: no silver files exist in Shopify (silver shows the white photo) and the 69 silver copies are
  byte-identical to white.
- One stray copy from a first try, `06-krast-s-kant-byalo-03-noseno_<code>`, is in Files, used nowhere; delete only
  with the owner's OK.
- Way back: the old photos are in each piece's `чернови` folders; Files → Replace puts any of them back.

## 2026-11-24 — Rings Жар and Капка: white and rose on the hand, made locally **(owner)**

The two set rings (15 red stone, 18 stone in a bezel) had their hand photo only in yellow: the gold is the colour of
the skin, so the automatic mask failed. Now made locally, no credits: the ring outlined with GrabCut from a hand-drawn
area round it (plus hand-marked band ends), stone left out; brightness moved 35% towards the ring's own white / rose
01 metal (quantile match), colour from those photos (white one neutral colour at every brightness). Silver = white.
New files `03 на ръка - {бяло злато,розово злато,сребро}.png`; nothing overwritten. Owner stopped a Higgsfield try
for the same (two 3-credit jobs were already submitted): colour versions are always made locally.

## 2026-11-24 — Small pieces and worn photos enlarged for the phone **(owner: "you choose")**

Owner: the knot tree at 65%; for the other small pendants and the worn photos I choose what to enlarge so the pieces
can be seen. Free, crop and Lanczos resize of the current files, same crop in every metal (silver included).
- **01 main photos under 60% raised to 65%** of the larger side (the knot tree's size): Богородица малък медальон (37%),
  the ten zodiac coins (40%; earlier deliberately smaller, owner 2026-10-27, now 65%: still smaller than the 76% pieces,
  so the small/big difference stays), Пчела (42%), Дърво със сърца (43%), Детелина (50%), Дърво с възел (52%),
  Колибри (55%). Openwork zodiacs (62%) and every piece at 66% or more unchanged.
- **Worn photos zoomed ×1.5 round the piece** (brooches ×1.4): all neck photos of crosses, zodiacs, new pendants and
  set pendants, the set earrings on the ear, the two brooches (47 photos per metal). Centre found where the white
  photo differs from the yellow; 26 (Скорпион ажурен) and 43 (pearl pendant) centred by hand.
- **Not zoomed:** rings on the hand (owner 2026-10-16: the whole hand with all five nails shows) and the bracelets on
  the wrist (the bracelet already reads clearly).
Way back: `<piece>/чернови/преди увеличението 2026-11-24/<metal>/`. The owner uploads the new photos in Shopify.

## 2026-11-24 — Two sizes for Вяра and Дантела; new item numbers **(owner)**
- Owner (screenshots with numbers): Вяра 3214 малък / 3216 голям; Дантела 3072 малка / 3070 голяма, 3070 also in silver; Заедно 2161, Капка – обеци 2612 (was 1884R), Корона 3377, Куршум 1574, Листопад – обеци 2591, Роза 15126р. "the weight change so the price too": a choice of size with its own price.
- Admin: a third option **„Големина“** (Малък / Голям on Вяра, Малка / Голяма on Дантела), not „Размер“, because the theme switches on the ring-size table and the ring-size FAQ for any „размер“ option. New variants got their metal's photo. SKUs set on every variant (bulk editor). Дантела got one silver variant (925 сребро / сребро / Голяма, SKU 3070, white-gold photo like other silver pieces, **price €0: silver price not given**).
- Prices by the owner's 14K rule (≤1 g × 140, above × 130, rounded up): Вяра €140 / €182 (was €340 for the one size); Дантела €1,560 (12 g, owner's weighing) / €2,249 (17.3 g). Weights: the old site (3214 1 g, 3216 1.4 g, 3070 17.3 g), the owner's 12 g for the small bangle; lengths 23.9 / 29 mm (owner, folder 08). Written into the descriptions' „Детайли“ as „1 / 1,4 г“, „23,9 / 29 мм“, „12 / 17,3 г“, which the theme already splits per option value. Variant metafields „Тегло (г)“ filled too (the small bangle's says 11,9, the old site's figure; the shown 12 comes from the description).
- Theme: `snippets/product-variant-picker.liquid` prompts „Изберете големина“ for a „големина“ option; `sections/main-product.liquid` leaves the description's „Тегло“ row out for a silver variant (every written weight is 14K gold).
- Way back: admin, delete the „Големина“ option on both products (keeps the first value's variants), price Вяра €340, SKUs back to the old ones in docs/item-numbers.md history; revert the two theme commits.

## 2026-11-24 — Red-thread bracelets: zoomed to the edge **(owner)**

Owner: zoom the red bracelets close to the edge, every part seen, nothing cut. All 14 pieces' 01 main photos, in yellow,
white and rose, re-cropped from the current files: the whole bracelet now fills 95% of the width (2.5% margin left and
right, was about 8%), centred, one crop per piece for all three metals. No credits. Wrist photos unchanged. Way back:
`<piece>/чернови/преди увеличението 2026-11-24/`. The owner uploads the new 01 photos in Shopify.

## 2026-11-24 — Дърво с възел: clean openings **(owner)**
- Owner's phone note „Оправяне на жълтите петна“: yellow and lilac blotches between the branches. The 01 photo in
  every metal was remade free from the AI original, as the Ангел and the openwork zodiacs were. Way back:
  `Дърво с възел/чернови/преди чистите отвори 2026-11-24/`. Owner: "make the spots disappear more": the openings
  between the branches were made plain paper, then (owner: that removed the shadow) a smooth grey of their own shading:
  the soft shadow stays, the blotches and the gold glow are gone (outline found by BiRefNet; metal untouched).

## 2026-11-24 — Червен конец – две сърца: version D **(owner)**
- Owner chose D of the saved versions ("D is the perfect one do the colors"): bigger plain hearts, four equal beads.
  Rebuilt free from its AI original (aeff0905) in yellow, white and rose; the wrist photo already shows this design.
  Way back: `01 Две сърца/чернови/преди версия D 2026-11-24/`.

## 2026-11-24 — Cart without „С включени данъци“; two junk collections deleted **(owner)**
- The company is not VAT-registered, so the cart note no longer starts with „С включени данъци.“ (`taxes_included_shipping_at_checkout_*` in `locales/bg.json` and `en.default.json`). Way back: put the prefix back in both keys.
- Admin: deleted the test collection „asdasdasdas“ and the empty duplicate „Kомплекти с диаманти“ (Latin K, id 728171217236, 0 products, not in any menu). The real Cyrillic „Комплекти с диаманти“ stays. Way back: recreate them in Products → Collections (nothing linked to them).

## 2026-11-24 — Leaf ring (set 16): main photo rebuilt **(owner)**
- Owner: the left side looked blurred and cut. Higgsfield's original was clean; a later background clean-up had
  softened the band's end, the left leaf's edge, and painted white into the plain gold leaf. The 01 photo in every
  metal was rebuilt free from the AI original (gold standard F, soft background, frame c). A scan of every photo the
  2026-11-20 clean-up touched found no other photo with this damage. Way back:
  `Пръстен/чернови/преди размазания ляв край 2026-11-24/`.

## 2026-11-23 — Collection extras, second round **(owner)**
- Owner: a line at the end like moonmagic's under „Видяхте всички бижута…“; the strip of three across the whole page
  ("make the size for the hole page like moomagic did it"); „Качество във всеки детайл“ in the centre like the other
  tile. Done: a hairline under the end note; the strip moved after the section's padded box, full width on greige,
  items kept to the page width; the dark tile after the 12th piece (middle column on a computer, a full row on a phone)
  instead of the 10th. Way back: git history of `sections/main-collection-product-grid.liquid` and `assets/crown.css`.

## 2026-11-23 — Collection extras: two tiles, an end note, a strip of three **(owner)**
- Owner sent moonmagic's collection grid (a light and a black promise tile among the products, „You've seen all
  products“ with a button, a band of three) : "can we add things like that ... in every collection make our better if
  you can make them luxury art and cool".
- `snippets/cj-collection-extras.liquid`, rendered in `sections/main-collection-product-grid.liquid`:
  „Купувайте спокойно“ (soft blush: certificate, 14 days return or exchange, look and try before paying, warranty)
  after the 4th piece, or after the last in a collection of 4 or fewer; „Качество във всеки детайл“ (espresso and
  gold: gold 14K/18K and silver 925, stones appraised by an HRD-qualified specialist, handmade since 1991, every piece in
  a box) after the 10th; page 1 only; one product's place on a computer, the full row on a phone (moonmagic's phone
  version could not be measured: their tiles render late). „Видяхте всички бижута от тази колекция.“ + „Разгледайте
  всички бижута“ (/collections/all) on the last page; a greige strip of three (free delivery over €500, handmade in our
  atelier since 1991, a certificate for every piece) at the foot. Only facts from CLAUDE.md. Look: `assets/crown.css`
  „Collection extras“. Way back: delete the snippet, its renders and the CSS block.

## 2026-11-23 — Worn photos of sets 15–18, Детелина, Колибри in every metal **(owner)**
- Owner approved the 14 worn drafts: "all of these are good for use make the colors". Yellow promoted to the metal
  folders; white, rose and silver (= white) made free from them. The rings of sets 15 (red stone) and 18 (stone in a
  bezel) are yellow only for now: their gold is the same colour as the finger, so the free method cannot separate it.

## 2026-11-23 — Cart drawer lighter, new „Може да харесате също“, smaller delivery bar, description „Прочетете повече“ **(owner)**
- Owner: remove the note under „Към плащане“ and move the button "a little bit down"; remove the three lines above
  „Общо“; more space between the pieces and „Може да харесате също“ ("don't over do it"); "i don't think i like
  design for може да харесате също"; the free delivery bar "to big for both phone and computer"; the description:
  "the first sentence apear then ... прочете повече"; "make the text for the description smaller".
- Drawer (`snippets/cart-drawer.liquid`, `assets/cullinan-cart.css`): tax note and the reassurance list no longer
  rendered (settings cart_trust_1..3 kept); the button's foot 52px above the panel's foot (87px with the note); 20px
  between the last piece and the strip.
- `snippets/cj-cart-recs.liquid`, second design after moonmagic's bag: one white framed card at a time (84% wide, the
  next peeking), picture 84px left, name, price and a small black „Разгледайте“ right, two square arrows beside the
  heading (disabled at the ends); lilac ground #F7EFF5 kept.
- Free delivery bar (`assets/crown.css`): text 14.5 → 13px, note 12 → 11px, badge 32 → 26px, bar 6 → 4px, box padding
  13/15 → 9/12px.
- Description: first sentence, then „Прочетете повече“ (the polite form the site uses; the owner wrote „прочете“),
  „Покажи по-малко“ when open (`assets/cj-description-more.js`, `sections/main-product.liquid`); text 14 → 13px.
- Way back: git history of these files.

## 2026-11-23 — „Може да харесате също“ on soft lilac pink **(owner)**
- Owner: the strip's background "purplepink but whiter and soft or choose a cooler that would fit better": #F7EFF5
  (was #FAF8F5), hairline #EADBE6; the empty picture square is the photos' own #FCFBFC so photos sit cleanly on it.
  Name 10.9:1, labels 7:1 on it. Way back: the two colours in `assets/cullinan-cart.css` „.cj-cart-recs“.

## 2026-11-23 — „Към плащане“ placed like moonmagic's CHECKOUT **(owner)**
- Owner: "към плащане now is to much at the end and make it like moonmagic (just where it is placed)". Measured live:
  moonmagic's bag ends total → CHECKOUT → payment logos, the button's foot about 85px above the screen's foot. Ours:
  total → „Към плащане“ → the tax and delivery note (moved from above the button, centred, 11px), 36px below it, so
  the button sits about 85px up (46px under the note). No payment logos: no payment method is set up yet. Way back: the note back into
  `.cart-drawer__footer` in `snippets/cart-drawer.liquid`, delete the last block of `assets/cullinan-cart.css`.
- Owner: the zodiac pendants are gold only. Checked: none of the 22 has a silver variant and no zodiac text mentions
  silver; the homepage band („Висулки от злато“) stays.

## 2026-11-23 — Cart drawer: total and button at the foot, „Може да харесате също“ **(owner)**
- Owner saw the free delivery bar mocked in the drawer and on /cart: "to big ... don't do it" (it stays on the product
  page only). Then: "move at end of the вашата количка the button към плащане with the things that are with him also
  we can add you may also like ... the place there is small so make everything fit good and when we add a product it
  should be looking good to".
- **Reverses 2026-10-05** („Checkout reach“: footer right under the pieces): the reassurances, total and „Към плащане“
  are pinned at the foot again; the pieces and the strip scroll above them. The pinned block is tighter (paddings,
  12px reassurances, 20px total, 52px button): about 250px instead of 334px.
- `snippets/cj-cart-recs.liquid`: Shopify's related recommendations for the newest piece in the bag, minus pieces in
  the bag, at €0 or sold out, at most 8, as a sideways strip of 12rem cards (picture, name, price) on #FAF8F5 under the
  pieces; hidden when empty; links only (no quick add: most pieces need a metal). Rendered in
  `snippets/cart-drawer.liquid`; look in `assets/cullinan-cart.css` (end). `.drawer__contents` gets min-width 0 so
  the strip scrolls on its own.
- Judge.me's cart widget was an empty 90px box under the pieces (no reviews yet): hidden only while empty (`:has()`),
  so it returns by itself with content.
- Checked on the draft: computer and phone (375×667), one and two pieces, no sideways scroll.
- Way back: `#CartDrawer cart-drawer-items` back to `flex: 0 1 auto`, delete the last blocks of cullinan-cart.css and
  the render.

## 2026-11-23 — Ангел pendant: clean openwork **(owner)**
- Owner: the spots in the openings were too big; "do the thing that we did on the zodiac signs ажурни". The three 01
  photos were remade free from the AI original as the zodiacs were (gold standard F with --keep-sat, soft background,
  the approved photo's exact frame), and the rhodium angel's lilac cast in yellow and rose made neutral. Way back: the
  old files in `Ангел/чернови/преди чистите отвори 2026-11-23/`.

## 2026-11-23 — Checkout delivery: free from €500 **(owner)**
- Owner: "Checkout still has the old rate: fix that". Admin → Markets → Bulgaria → Shipping → „Стандартна“: prices
  switched from BGN to the store currency EUR; price лв.8.99 → €4.60 (the same amount at 1.95583, since the owner has
  given no price below €500); free shipping minimum лв.70 → €500. 3–5 business days unchanged. Checkout now matches
  the free delivery bar. Way back: the same screen, „Set prices in“ BGN, 8.99 and 70.

## 2026-11-23 — Free delivery bar in ruby **(owner)**
- Owner: "change the color that will look good and we make the eye see it also if you think you can make that thing
  better than moomagic design make it happen". The bar takes the site's ruby #D62246 (hero button, trust row) on the
  trust row's ruby wash; amount in ruby #C41D3F. Beyond moonmagic: a round ruby badge whose parcel turns into a check
  at €500, a second line „С Еконт или Спиди до офис или адрес“ (a stated fact), „€500“ written at the end of the bar,
  a soft shine along the fill (off under reduced motion). Way back: git history of the crown.css block and the snippet.

## 2026-11-23 — Free delivery bar counts only the cart **(owner)**
- Owner, with an empty cart: "it should be zero there why is there money i don't have anything in the shoping car".
  The bar no longer adds the piece on screen (moonmagic's way); it shows only the cart: empty cart = empty bar,
  „Остават ви €500“; it moves after „Добави в количката“. Way back: git history of `snippets/cj-free-delivery.liquid`.

## 2026-11-23 — Free delivery bar on the product page **(owner)**
- Owner sent moonmagic.com's „You're €105,05 away from your Free Birth Chart“ bar: the same for free delivery over
  €500. moonmagic counts the piece on screen as if added (€235,95 − €129,95 = €105,05); ours does the same, plus the
  cart, the piece counted once if already in the cart.
- `snippets/cj-free-delivery.liquid` (custom element, updates on variant-change and cart-update), rendered under the
  price in `sections/main-product.liquid`; look in `assets/crown.css` „Free delivery bar“: greige box, square
  corners, parcel icon in gold, „Остават ви **€X** до безплатна доставка“ (X rounded up) / „**Безплатна доставка** за
  вашата поръчка“, a 4px bar from espresso to gold.
- Reminder: Shopify admin's shipping rate is still leva 8.99, free from 70 leva (docs/tasks.md A2); the owner must set
  it to free from €500 so checkout matches the bar. Way back: delete the render, the snippet and the CSS block.

## 2026-11-23 — „Злато“ and „сребро“ in bold black **(owner)**
- Owner: wherever a text says the pieces are made in gold or silver, those words bold and black, "just be seen
  better".
- `snippets/cj-metals.liquid` wraps „злато/златото/сребро/среброто“ (also capitalised) in `strong.cj-metal`;
  `assets/crown.css` „Metals in bold black“ (600, #000, above the collection colour). Rendered in: collection
  descriptions (main-collection-banner), homepage category intro (category-mosaic), workshop facts (atelier), gift and
  faith bands (cj-gift-guide), about page lead and text (split-story), product page drop-downs (main-product, e.g.
  „Истинско злато ли е?“). Not in: product titles, option values, the material card, menus, prices, meta text.
  Design system §8 lists it with the other pure-black places. Way back: delete the CSS block and the renders.

## 2026-11-23 — Collection colour for the dots and the bold words **(owner)**
- Owner: dot colours linked with each collection (zodiacs too), and the bold words of the description in the same
  colour, still bold.
- `sections/main-collection-banner.liquid` sets `--cj-stone-colour` per collection; `assets/crown.css` „Collection
  colour: dots and bold words“ colours `strong` in descriptions that have qualities (plain categories keep the ink).
- Every colour reads as text on the greige (≥4.5:1 on #F5F3EF); the sign colours of the morning that were too light
  were darkened in their own hue: Телец #4f7f4b→#4a7747, Близнаци #c9a227→#856b1a, Рак #8fa1b5→#616d7b,
  Лъв #d97b29→#a15b1e, Дева #8a7f3a→#776d32, Везни #d08ea0→#8d616d, Водолей #2f86b0→#287397, Риби #3f9488→#347970
  (Овен, Скорпион, Стрелец, Козирог unchanged). New: Богородици #2f4f8a (Marian blue), Вяра и закрила #88692d (icon
  gold), Кръстове #7d2a35 (Orthodox crimson), Червен конец с кръст #b0242f (the thread). Stones
  (`snippets/cj-menu-stone.liquid`, also the meaning beside a stone's name): Перли #8f7a5e→#7e6b53, Циркони and
  Диаманти #5f7689→#596f81; the „с перли“ / „с циркони“ collections take their stone's colour.
- Checked on the draft theme (every handle carries its colour; phone view of Близнаци, Везни, Богородици, Червен
  конец с кръст). Way back: revert commit 936a48e8.

## 2026-11-23 — Qualities in one row on every collection **(owner)**
- Owner: the three qualities in one row wherever they are. Computers showed them in two columns beside the text on
  stone, faith and red-thread collections (the 2026-10-21 moonmagic layout); now every collection uses the zodiac
  layout, one row under the text (`assets/crown.css`, „Zodiac collections: heading“ lost `.cj-hero--zodiac` in its
  base and 990px rules; commit 7d927de4). Checked on the draft theme at 1440 and 375 (Кръстове, Перли, Циркони,
  Богородици, Червен конец с кръст, Пръстени с циркони): one row, no sideways scroll. Way back: revert 7d927de4.

## 2026-11-23 — Collection descriptions rewritten like the zodiacs; Пръстени without its picture **(owner)**
- Owner on the first set: should read like the zodiacs, built on the collection's own title; no 3D model or Veliko
  Tarnovo (kept „Дамски пръстени“ minus the 3D sentence); evocative and for women, as moonmagic.com writes its
  collections („Earrings for Every Mood“), and for men where a piece is for men; I choose where the three qualities
  go; metal never gold alone, silver too.
- The 29 texts (Shopify admin, collection Description) are now „[Title] е/са **…**. One sentence.“; three qualities
  only where the collection has a meaning (Богородици, Вяра и закрила, Кръстове, Червен конец с кръст and the
  „с перли“ / „с циркони“ collections, using Перли's and Циркони's qualities); categories and sets have none.
  Аксесоари speaks to her (brooch) and him (tie pin). Every text is kept in `docs/collection-descriptions.json`
  (collection id → HTML) so it can be restored or reused; the first set of the same day is superseded.
- Пръстени: its collection image (a pink marble picture, admin thumbnail 8cada0f5da411a64e756606bb036f1ed) removed in
  admin, so its heading is the greige band like every other collection. Way back: add an image to the collection.
- Checked on the draft theme, phone 375 (Пръстени, Кръстове, Обеци с перли, Аксесоари) and computer: no
  sideways scroll, qualities in one row; storefront data: no description mentions 3D or Велико Търново.

## 2026-11-23 — A description for every collection; zodiac dots in each sign's colour **(owner)**
- Owner: descriptions for all collections, existing ones kept; fix the text position and check phones; the three
  quality dots a different colour for every zodiac sign.
- Admin (not in git): 29 collections with products and no description got one (texts in the scratchpad file
  `coldesc.json` of this session; each only from the facts in CLAUDE.md and the pieces actually in the collection).
  The 14 with a description (12 signs, Перли, Циркони) and the empty stone collections were not touched; `frontpage`
  (internal) and „Най-продавани“ (one piece, the shop has no sales yet) left without one. Way back: empty the
  Description in admin.
- `sections/main-collection-banner.liquid`: zodiac dot colours via `--cj-stone-colour` (only the dots use it on a
  sign): Овен #b3362f, Телец #4f7f4b, Близнаци #c9a227, Рак #8fa1b5, Лъв #d97b29, Дева #8a7f3a, Везни #d08ea0,
  Скорпион #6e1f3c, Стрелец #6b4194, Козирог #6a5444, Водолей #2f86b0, Риби #3f9488 (the colours usually linked
  with each sign, toned to the palette). Way back: delete the `case` block.
- `assets/crown.css`: the zodiacs' phone layout (centred, 15px text with balanced lines, qualities in one centred
  row) now holds for every collection heading. Checked on the draft theme at 375 (Висулки, Пръстени, Циркони,
  Скорпион) and on a computer (Висулки, Риби): no sideways scroll, qualities in one row. Way back: in commit
  75bc8713.

## 2026-11-23 — Collection heading on warm greige down to the filters **(owner)**
- Owner asked whether the title and description should have a background reaching exactly to the filters; I proposed
  the stones band's warm greige `#F5F3EF` (not blush: the footer is blush); owner: "use the thing you wrote".
- `assets/crown.css` „Collection heading on warm greige“: every collection without a heading picture (zodiacs,
  stones, Висулки, Обеци, Всички бижута …) has the greige behind title, description and qualities, edge to edge,
  ending on the filter bar's top line; the grid's top gap (24px / 18px phones) is now inside the band (bottom padding
  3.2rem computers, 2.4rem phones). Пръстени (heading picture) unchanged.
- Checked on the draft theme: computer (Овен) and phone 375 (Овен, Рубини, Пръстени, all): band bottom = filter bar
  top, no sideways scroll. The lightest stone word colour (#8f7a5e) is 3.7:1 on greige (4.1:1 on white).
- Way back: delete that block (commit 8a5a3ddf).

## 2026-11-23 — Zodiac headings in one row; „зодия“ instead of „знак“ **(owner)**
- Owner: on every zodiac collection the three qualities (e.g. Смелост · Енергия · Начало) in one row, also on phones;
  the phone heading text was too big and badly placed; „знакът“ wording replaced with „зодия“ everywhere; the
  homepage band „Вашият знак“ → „Вашата зодия“; the sentence „Знакът, под който сте родени, винаги близо до сърцето.“
  disliked.
- Theme (commit 8da26612): `sections/main-collection-banner.liquid` adds `cj-hero--zodiac` on „Зодии“ and the twelve
  sign collections (handles listed there); `assets/crown.css` „Zodiac collections: heading“: qualities never wrap
  (one row), phones centre the heading, text 1.5rem / 1.6, qualities 1.1rem; under 360px tighter spacing; computers
  put the row under the text. Stone collections unchanged. Checked on the draft theme at 320, 375 and 1440: one row,
  no sideways scroll.
- Homepage band (`templates/index.json`, gift_guide): eyebrow „Вашата зодия“, text „Висулки от злато за всяка от
  дванайсетте зодии – за вас или за подарък.“
- Admin (not in git): the twelve sign collections' descriptions say „зодията на …“ (Овен also „Родените в тази
  зодия“); all 22 zodiac pendants: „със знака на X“ → „със зодия X“, „Знакът на X –“ → „Зодия X –“, „Знакът стои в
  средата“ → „Символът на зодията стои в средата“, „Личен знак и красив подарък“ → „Лично бижу и красив подарък“.
  Checked on the storefront: no „знак“ left in those 22 products, the 12 collections or the homepage.
- Left as they are: „знак“ in non-zodiac pieces (red-thread bracelets, Пчела, Детелина, Дърво, Богородица, Надежда),
  where it means a sign or symbol, not a zodiac.
- Way back: remove the class line and the crown.css block; the old homepage texts are „Вашият знак“ and
  „Знакът, под който сте родени, винаги близо до сърцето.“; the old product wordings are listed above.

## 2026-11-23 — „Вяра и закрила“ menu: Богородици and Гривни с червен конец; Висулки order **(owner)**
- Owner asked for crosses, Богородици and the red-thread bracelets under „Вяра и закрила“, asked whether the tree of
  life belongs there, and whether crosses and zodiac signs should leave „Висулки“; my advice was accepted („do all of it“).
- Two new automated collections (admin data, not theme code): **Богородици** (title contains „Богородица“, 4 pieces) and
  **Гривни с червен конец** (title contains „Червен“, 14 pieces; the admin's condition field splits on a space, so one
  word; no other title has it). New pieces with those words join on their own.
- Main menu, „Вяра и закрила“: „Всичко във Вяра и закрила“ (was „Всичко в вяра и закрила“), Кръстове, Богородици,
  Гривни с червен конец. Also „Дамкси“ → „Дамски“ under Пръстени.
- Not changed, on purpose: the three „Дърво“ pendants stay out of „Вяра и закрила“ (tree of life = life and family,
  not faith); Ангел stays only under „Всичко“; crosses, Богородици and zodiac signs **stay in „Висулки“** (a shopper
  who opens Висулки expects every pendant). Instead „Висулки“ is now sorted **manually**: zircon pendants first, then
  Дърво, Пчела, Колибри, Детелина, Богородици, Ангел, crosses, zodiac signs last (crosses moved from after the zodiac
  signs to positions 20–26). Zodiac signs keep their old order (Риби → Овен).
- Verified on the real preview: menu links, 4 and 14 products, Висулки order; Богородици page at 375 px (no overflow).
- Way back: delete the two collections and their menu items in admin; Висулки sort back to „Most relevant“.
- **Same day, owner: only the red-thread bracelets with a cross belong in „Вяра и закрила“.** The red-thread collection
  got a second condition (all conditions: title contains „Червен“ **and** „кръст“) → 7 bracelets; renamed „Червен
  конец с кръст“ (collection and menu label; handle still `гривни-с-червен-конец`) so the name says what is inside.
  The manual „Вяра и закрила“ collection lost the other 7 (цвете, стъпки, безкрайност, сърце, плочка, дърво на
  живота, две сърца): 26 → 19 pieces. All 14 stay in „Гривни“ (15 with Дантела). Verified on the preview. Way back:
  remove the „кръст“ condition and rename; add the 7 back to „Вяра и закрила“ in admin.
- **Same day, owner: zodiac signs in calendar order** (Овен, Телец, Близнаци, Рак, Лъв, Дева, Везни, Скорпион,
  Стрелец, Козирог, Водолей, Риби; монета before ажур) in three places: „Висулки“ (positions 27–48), „Зодии“ (switched
  from „Most relevant“ to manual; it was Риби → Овен) and the twelve sign links under „Зодии“ in the main menu (were
  in no clear order). Verified on the preview. Admin notes: the collection „Move → To the end“ per sign works from a
  script; the menu only reorders with keyboard drag (space, Up, space) and needs ~2 s between keys, or presses are
  lost; one „Зодии“ save left two pieces one place off, fixed with „Move → To position“ and checked after a reload.
  Way back: „Зодии“ sort back to „Most relevant“; reorder by hand.

## 2026-11-23 — Item numbers from the old site; missing weights **(owner)**
- Owner: find each piece's number on studio-cullinan.com by its picture, put it in Shopify's field for an item number
  or the description; add weights (and stone sizes) only where ours are missing, never change the ones we have.
- All 2,038 old products scraped (code, photo, „Артикулен №“, „Тегло“); our 87 photos matched by eye with side-by-side
  sheets, every pair checked. 80 pieces matched; list with old names and weights: `docs/item-numbers.md`.
  Not matched, left blank: Корона, Заедно (closest old rings are other designs), Куршум, Роза (not on the old site),
  Листопад – обеци (no match), Червен конец – кръст с камък (2469 without the stone), Орбита – обеци (2687 has a
  lever-back, ours differ). Zodiac pendants: the old site has one code per series (ажур 1919, монета 1870).
- The code is in every variant's **SKU** (Shopify's item number; it also prints on orders), typed in the bulk editor and
  checked on the preview (all 513 variants match). `sections/main-product.liquid` shows it as the last row of
  „Качество и детайли“, „Артикулен номер“, from the selected variant.
- Weights: the old weights agree with ours within about 0.2 g on the 49 pieces that had both, which confirms the
  matches. Added „Тегло: … г“ to the description list of the 14 pieces without one (Игла 5,50; Листопад – висулка
  0,90; Розетка – обеци 1,30; Капка – пръстен 2,75; Богородица – с ореол 1,70; Листопад – пръстен 1,65; Жар – пръстен
  3,40; Вяра 0,77; Надежда 0,60; Любов 1,05; Искра 1,80; Вихър 1,15; Роса 0,86; Съзвездие 1,40). Not added: zodiac
  (series weight, not per sign) and Червен конец – плочка (two plate sizes, one old weight). The `weight_g` metafield
  was not filled for these (the page reads the description list). Stone sizes: the old site gives none.
- Not yet in `tools/products-csv.py` (a reimport would drop SKUs and these weights; take them from `docs/item-numbers.md`).
- Way back: clear the SKU column in the bulk editor; delete the „Тегло“ line in those descriptions; remove the
  `cj_sku_row` capture in `main-product.liquid`.
- Owner's answers (same day): Орбита – обеци are 2687 (SKU added). Червен конец – кръст с камък is not 2469 (left
  blank). Zodiac codes 1919/1870: the owner will check. Плочка: its weights were already in the description
  („0,85 / 1,05 г“, my check missed them); the owner wants the figure to follow the chosen plate, so a details value
  written „a / b“ or „a или b“ now shows only the selected option's figure (18 мм → 0,85 г and 18,3 мм; 21 мм → 1,05 г
  and 21,3 мм). Only that piece has such values. Way back: remove the `cj_parts` block in `main-product.liquid`.

## 2026-11-22 — Every piece in its stone and theme collections **(owner)**
- Owner: "i said twice that i want every jewelry to be in his collection why aren't they in". The kind collections
  (Пръстени, Обеци, Висулки, Гривни, Комплекти) were full, but the stone and theme ones missed pieces. Added in admin
  (Products → Add to collection): Обеци с циркони +5 (now 6), Пръстени с циркони +4 (11), Камъни +30 (32, every piece
  with a stone, pearls included), Вяра и закрила +25 (26: the red-cord bracelets, Богородица, Ангел and the crosses);
  earlier the same day Циркон (28), Комплекти с циркони (17), Висулки с циркони (7). Zircons only where the owner
  confirmed them (photo sheets 16–25).
- Checked on the preview with `/collections/<handle>/products.json`: all 87 products are in at least one collection;
  the 7 in only one are plain pieces without stones (Дантела, Дърво ×3, Пчела, Колибри, Детелина).
- Not added: Роза (stone type not known: in Камъни, not Циркон); Розетка's green stone (unknown). Diamond, ruby,
  sapphire, emerald, opal, onyx, topaz, citrine collections and Мъжки пръстени stay empty: no such pieces yet.
- Way back: admin → Collections → the collection → remove the product (or Products → select → Remove from collection).
  Red-cord bracelets in „Вяра и закрила“ were my reading of them as protection talismans; remove them there if not wanted.

## 2026-11-22 — Орбита: metals in the same order as every piece, yellow first **(owner)**
- Owner: "i want them to be in the same order not to start with the light if there are more product like this make
  them that way". Checked all 87: only the three Орбита pieces started with white (84 go жълто, бяло, розово; Искра too).
- Admin, the three Орбита products: metal option now „14К жълто и бяло / 14К бяло / 14К розово и бяло злато“, the
  hidden Color „жълто / бяло / розово злато“, and the photos yellow-and-white first, so cards, the product page, the
  set card and the default variant open on yellow-and-white. `tools/products-csv.py` makes them in that order too.
- Way back: drag the values and photos back in each product's admin page.

## 2026-11-22 — Two-tone gold circles **(owner)**
- Owner on Орбита's card (three grey circles): "why is this ring only with this colors". „14К жълто и бяло злато“ and
  „14К розово и бяло злато“ contain „бяло злато“, so `snippets/cj-metal-swatch.liquid` drew them as white gold.
  First tried a split yellow/white gradient circle; owner: "don't add things like that i want them to be the same as
  the other colors". Now yellow-and-white uses the yellow gold circle picture and rose-and-white the rose gold one
  (main and fluid-sizes).
- Way back: delete the two „и бяло“ branches at the top of the snippet.

## 2026-11-22 — Card colour circles work again; tablet photo size **(owner)**
- Owner: "most of the pieces can't change the colors and the quality is bad". Since the CSV import the card circles
  come from the material option, and Shopify's `value.variant` pairs a material with the first Color value, a variant
  that does not exist: every circle but the first had no variant or photo. `snippets/card-product.liquid` now takes the
  first variant of that material with a photo (main and fluid-sizes). Checked: all 69 cards on the preview, each circle
  its own photo; clicking cycles yellow/white/rose. Product pages and set cards were already switching.
- Quality: the uploaded copies match the originals (2048 px, PSNR above 50 dB) and desktop/phone fetch photos at least
  the size shown. One fault found: at 750–989 px the gallery's `sizes` said half the page while one photo fills the
  column, so the browser fetched ~70% of the size shown; `snippets/product-thumbnail.liquid` now says the column width.
- Way back: remove the "Circles drawn from the material option" block; restore `calc((100vw - 11.5rem) / 2)`.

## 2026-11-22 — Set collections and each set piece's „Комплект“ **(owner)**
- Owner: "you need to put them in their collection you forgot that". The menu's collections were already filled after
  the import; what was missing was each set's own collection, which „От същия комплект“ on the product page and the
  set cards on „Комплекти“ read through the product metafield `custom.komplekt`.
- Admin only, no theme change: seven automatic collections „Комплект Жар / Капка / Листопад / Луна / Орбита / Розетка /
  Цвят“ (condition: title contains „<Name> –“), and the 20 set products' „Комплект“ field set in the bulk editor.
- Checked on the preview: all 20 product pages show „От същия комплект“; „Комплекти“ shows 7 set cards (20 pieces),
  phone and desktop.
- Noticed, not changed: there are two diamond-set collections, „Kомплекти с диаманти“ (Latin K) and „Комплекти с диаманти“.
- Way back: clear the „Комплект“ field in the bulk editor and delete the seven collections.

## 2026-11-22 — „Детайли“ moved into „Качество и детайли“; description with „Покажи повече“ **(owner)**
- Owner: "детайли ... should be качество и детайли ... i don't want it to be seen there" and "the text in the
  description should be with show more because it is too much". The description block prints only the text before
  `<p><strong>Детайли</strong></p>`, cut to three lines with „Покажи повече“ / „Покажи по-малко“
  (`assets/cj-description-more.js`, button only when the text is longer). The product_specs panel reads that list:
  "Label: value" lines become rows under Метал and Проба, the others a short list; the gold line is skipped (Метал
  and Проба say it) except a two-colour one; while the list exists the metafield rows other than metal and proba are
  not printed. Two-colour gold now reads „Жълто и бяло злато“ / „Розово и бяло злато“ in Метал.
- The product data is unchanged (the list stays in the description in Admin).
- Way back: revert this commit.

## 2026-11-22 — All ready products uploaded to Shopify, new names and descriptions **(owner)**
- Owner: "upload them", "not as drafts, delete the old ones", descriptions "like in moonmagic". The 30 old products were
  deleted and 87 imported as active from `tools/products-csv.py` (CSV import, photos from Shopify Files by CDN URL,
  alt text = the material value so the theme's metal photo switching works). Old prices kept; new pieces at €0 until
  the owner gives prices. Backup of the old products (ids, prices, collection membership):
  `docs/archive/products-before-2026-11-22.md`.
- CSV overwrite of an existing product failed silently (and a test showed it would reduce variants to one), so
  overwrite was not used. Linking "Color" to `shopify.color-pattern` also made the import fail; Color is plain.
- Only "Пръстени" is an automatic collection (Category = Rings); every other collection is manual and was filled by
  hand (type, tag and the old picks: Home page, Камъни, Най-продавани, Вяра и закрила). "Пръстени с диаманти" was not
  given Заедно again: its stones are zircons.
- Without swatches the Color row came back on every product page. `snippets/product-twin-option.liquid` now also takes
  an option named Color/Colour/Цвят as the hidden colour when no option has swatches. Way back: remove the
  `unless hidden_option` block.
- Way back: delete the imported products and import the old ones again from the backup table (photos are local).

## 2026-11-22 — Product names: one word that pictures the design **(owner)**
- After comparing Ole Lynggaard, Pomellato and Van Cleef & Arpels: families named by an image, the title adds the kind
  („Луна – висулка“). Full list in `docs/product-names.md`; rings and zodiacs lose their 2026-10-28 virtue names
  (way back: that file's „Earlier names“ table). Crosses Вяра/Надежда/Любов/София unchanged.
- `tools/upload-copies.cjs`: Shopify upload copies of every finished photo (Latin names, ≤2048 px, JPEG 92, colours
  measured identical) in `pictures for the website/_за качване/`.

## 2026-11-21 — Promise band: first line „Благородни метали за ежедневно носене.“ **(owner)**
- Owner's pick from the offered lines. Before: „Само благородни метали, приятни за носене всеки ден.“

## 2026-11-21 — Promise band: first line tied to its heading **(owner)**
- Owner: the line should connect to „Нежни към кожата“. Now „Само благородни метали, приятни за носене всеки ден.“

## 2026-11-21 — Promise band: first heading „Нежни към кожата“ **(owner)**
- Owner: the heading „Благородни метали“ becomes „Нежни към кожата“ (or a better text of my choice); the line under it is now „Истинско злато 14 и 18 карата и сребро 925.“ so the two do not repeat. Way back: heading „Благородни метали“, line „Истинско злато и сребро, нежни към кожата.“

## 2026-11-21 — Promise band: „нежни към кожата“ back **(owner)**
- Owner asked for the first promise's line back: „Истинско злато и сребро, нежни към кожата.“ (home and product page).

## 2026-11-21 — FAQ sensitive skin: no nickel, no "ask us" **(owner)**
- Owner: nothing about nickel on the site, and no invitation to ask about allergies ("i am not a doctor"). The answer is now: noble metals (585, 750, 925); every skin is different and can react in its own way; we cannot foresee every skin's reaction and take no responsibility for it.

## 2026-11-21 — FAQ sensitive skin: ligature without nickel, no responsibility for skin reactions **(owner)**
- Owner: the gold is alloyed with a ligature that contains no nickel; and "we don't take responsibility" for a skin's reaction (explicit instruction after being told such a sentence cannot remove legal liability). FAQ answer now says both. Way back: the previous answer is in the entry below.

## 2026-11-21 — Promise band „A“: espresso and gold; skin wording **(owner)**
- Owner: make the band (home and product page) "more luxury and cool"; chose A of two mockups. `section-promise-band.css`: espresso #2A1E1A band, gold line icons, ivory tracked capitals with a short gold hairline under each, warm-ivory line (9:1), gold dividers between columns, gold swipe line on phones; `promise-band.js` fades the three columns up one after another on first view (not with reduced motion, nothing hidden without JS). Way back: delete the 2026-11-21 block at the end of the CSS and `reveal()` in the JS.
- Wording (owner: remove the nickel line, say every skin is different): band „Истинско злато и сребро, нежни към кожата.“ → „Злато 14 и 18 карата и сребро 925.“ (a promise about skin was not confirmed); FAQ „Подходящо ли е при чувствителна кожа?“ now says every skin can react in its own way and to ask before ordering. The owner also asked for a "no responsibility" sentence: not added, it is legal text (ask first; under consumer law it cannot remove liability), waiting for the owner/accountant.

## 2026-11-21 — Side panels: no focus ring on the ✕ when a panel opens **(owner)**
- Owner (phone): opening „Доставка и връщане“ showed a framed, shadowed ✕ until the next tap. `showModal()` focuses the first button and the phone drew Dawn's focus ring. `snippets/cj-side-panel-script.liquid` now focuses the panel itself (tabindex -1); `crown.css` `dialog.cj-drawer:focus` has no outline. Tab still reaches the ✕ with its ring. Way back: remove the two added lines.

## 2026-11-21 — Shopify admin: payments, checkout, company, fields, Google texts **(owner)**
- Owner approved the audit plan (tasks N). Done in admin: cash on delivery; phone required at checkout; business details (ЕООД, ЕИК, seat); 7 product + 4 variant metafield definitions matching the keys the specs block reads (no stone weight, no cut); home page title and meta description in the big brands' pattern (name, what we make, craft); share image A (blush, logo lettering, „БИЖУТА ОТ ЗЛАТО И СРЕБРО · ОТ 1991“) made at 1200×630, waiting for upload. Way back: each setting can be changed back in the same admin page.

## 2026-11-21 — Product page: tax and shipping line removed **(owner)**
- `sections/main-product.liquid` price block: the line „С включени данъци. Доставката се изчислява при плащане.“ is gone (owner: "i don't want that to be written"; the company is not VAT-registered). The cart drawer's own line and `featured-product.liquid` are unchanged. Way back: restore the `product__tax` div from git history (commit before this one).

## 2026-11-21 — Openwork zodiacs remade from the AI originals; owner's fix list **(owner)**
- Owner: redo the 12 openwork zodiacs from the original AI photos, "how at the first time", with no colour between the holes. Each sign's original in `чернови` (the one matching the approved model) re-run through `gold-standard.cjs` with the new `--keep-sat`: pixels much less saturated than the metal at the same brightness (the floor of the channels, shadows) keep their own colour, so the floor no longer turns gold. Then `bg-soft.cjs` and framed to the approved photo's exact size and position. Yellow, rose, white; silver = white. Рак: only the inner disc taken from the approved photo (its original was already framed). The rhodium figures' pink-magenta cast neutralised. Copies before: `<sign> - ажурен/чернови/преди отворените канали 2026-11-21/`. The neck photos were not changed.
- Rings 04 and 05: the cream patches on the white gold (white, silver 01) removed; ring 05 keeps a faint lighter shape (brightness only). Copies: `чернови/преди кремавите петна 2026-11-21/`.
- Bracelets (19): dust specks on the paper removed from 22 main photos (only small specks away from the piece; the cord untouched). Copies: `чернови/преди праха 2026-11-21/`.
- Православен кръст: silver folder added (copy of white gold, 01 and 02).
- Owner answers: the `.1.jpg` files are their Shopify-size copies (keep, upload those); 22 is the right ring; the bullet pendant has no white beads (photos right).
- Set 21: worn photos made (ring on the bare hand 4223debe, earring on the ear, pendant on the neck; Nano Banana 2.1, 4k), waiting for the owner's OK. Sizes estimated from the photos and weights, not given.
- `docs/weights-and-sizes.md`: every weight and size given so far, for the Shopify product fields, and what to ask.

## 2026-11-20 — Second spot pass; photos-ready list **(owner)**
- Owner: "check all of the jewelry again … if we are going to be profesionals", "not over do", but done "corectly … like ring A C, even if i zoom". Second pass on 101 studio shots (`photography/spot-clean-2/`): spots and shadow blotches on the paper; jewellery pixels byte-identical (checked on every file). Copies before it in each piece's `чернови/преди петната 2 2026-11-20`.
- 12 openwork zodiacs: opening the Greek-key channels (owner chose "Yes, open them") is **not done**. Three local methods were tried (watershed, colour of the pre-F photo, one key unit placed on all 8); each left ragged edges or slivers of the gold-painted floor at 2× zoom, because the AI drew the floor fading softly into the walls. The zodiacs got the ordinary spot pass only. Options for the owner: an AI edit per photo in Higgsfield, or keep them as they are.
- Пчела: grey smudges beside the legs in the wing openings removed, wing-vein shine kept, body untouched.
- Not applied to the 14 red-cord bracelets: the pass turned the cord's soft pink shadow into a hard grey edge, so they stay as they were.
- Seen, not changed (owner to decide): a pinkish tint on the rhodium figures in the yellow and rose zodiac photos; cream patches on the white gold of rings 04 and 05.
- `docs/photos-ready.md`: which pieces' photos are finished for the Shopify upload session, and which are not (21, 22).

## 2026-11-20 — Spots on the backgrounds removed, every metal **(owner)**
- Owner: tinted spots on the paper (the bee had big yellow ones) after the gold F recolouring; "the only thing that you are touching is the jewelry", and white and rose spots too. `photography/spot-clean.py` outlines the jewellery from the AI original and neutralises any tint outside the outline (same brightness, paper's grey); no jewellery pixel changes. 389 studio photos checked, 221 fixed in every metal; copies before the fix in each piece's `чернови/преди петната 2026-11-19`.
- Роза brooch: small gold specks left beside the stem were replaced with the surrounding paper, only outside the metal (about 1,000 px per photo); copies in `чернови/преди точките 2026-11-20`. Dots touching the stem's edge were left, as they are part of its outline.
- Checked only for faint tint (no usable AI original to outline from): 23 Кръст с шарка, 23 Разпятие 01, 21 Обеци. 13 Дърво с бели листа keeps a thin gold band that may be the leaf's edge.

## 2026-11-19 — Homepage five boxes: emerald words, gold outlines (main) **(owner)**
- Owner: "make for the main the same thing you made for christmas" for these boxes. Words emerald #1F3D33, outline champagne gold #D9B77E, warm gold lift shadow, on top of the gold circles and no wash. The ruby stays on the buttons and elsewhere. Way back: delete the last block of assets/section-icon-benefits.css.

## 2026-11-19 — Homepage five boxes: polished gold circles, no wash **(owner)**
- Owner: "make the red circles yellow ones but polished and remove in the boxes the background". The ruby circles are now polished yellow gold (gradient from the gold standard with a highlight and edge shade; icon white with a faint shadow); the blush wash inside each box is gone. Ruby outline, ruby words and the lift unchanged. Block at the end of assets/section-icon-benefits.css; way back: delete it.

## 2026-11-19 — Every product-page row opens from the right **(owner)**
- Owner: "make the others open from the side too". Доставка и връщане, Грижа за бижуто, За камъка and Често задавани въпроси (all collapsible_tab blocks in main-product) now open the same side panel as Качество и детайли; the opening script moved to snippets/cj-side-panel-script.liquid, rendered by each panel block and run once. Texts unchanged.
- Way back: revert this commit (the rows unfold in place again).

## 2026-11-19 — „Качество и детайли“ opens from the right; smaller text **(owner)**
- Owner: "i like how it is open at the right side in moon magic". The row now opens a panel from the right (native <dialog>; measured on moonmagic: half the screen on a computer, whole width on a phone, dark veil, spaced capital title with a cross, 14px text, 0.3s slide). Escape, the cross and a click on the veil close it. Text in the panel 14px (owner: the gold text smaller). The handmade/3D model/certificate paragraph removed (owner: "i don't want that").
- Stone and stone size rows already exist (custom.stone, custom.stone_size); they show once filled per product.
- Way back: revert this commit (the block becomes an in-place accordion again).

## 2026-11-19 — „Качество и детайли“ for the exact piece **(owner)**
- Owner: the section should describe the exact piece and change when the metal (or stone) changes, like moonmagic (their panel: the selected metal first, then the piece's stone, size, cut, ct and metal weight, then shared quality text).
- Metal and proba now come from the selected variant's material option („14К жълто злато“ → „Жълто злато 14 карата“, 585) when no metafield gives them; weight, stones and dimensions still come from the metafields (shown only when filled). Below the list one paragraph for the chosen metal only (14K or 18K line; white = rhodium last; yellow/rose = polished and made to keep the shine; silver = 925 with rhodium), then handmade in the atelier from our own 3D model, hallmark and individual certificate; the HRD Antwerp line only on pieces with stone data. The template's general text (585 or 750, silver, HRD) is emptied, since it named every metal at once.
- Way back: revert this commit and put the old text back in templates/product.json („specs“ block content).

## 2026-11-19 — The remaining studio photos on gold F, premium stones **(owner)**
- Owner: "if there is no original just do it on them"; 17/21 "do on the edit ones"; brooches from the AI originals he sent; 15 ring rose and white too; 14 pearl spots again and check the pearl; stones "like I wanted them". All local, no credits.
- Recoloured from the approved yellow finals (gold-standard.cjs yellow/rose/white from one source, bg-soft, glow-clean; silver = white): set 25 all six parts, 17 and 21 earrings and pendant (rhodium layout kept), 15 ring rose and white (its AI original had tile panels and another stone), both brooches. The owner's brooch AI originals (saved in each brooch's чернови/AI оригинал от собственика 2026-11-19) lack the approved Роза crescent and pin tip, so the finals were used. Панделка's pink shadow made neutral grey.
- Clear stones on these photos: stone-polish.cjs (mild, oval box inside each stone, once on the source, so every metal matches); stone-look.cjs would need a paid edit. Red and green stones and the Роза crescent's small stones kept their bytes.
- 14 pearl ring and pendant: glow-clean with the pearl protected, pearl-clean on the pendant's rose and white.
- Backups: чернови/преди злато F 2026-11-17, or чернови/преди злато F2 2026-11-19 where the first already held the file.
- Audit of every 01 main photo (354 files): off the standard and not fixed yet — paper 249,249,251 at the top corners of eight red-cord bracelets; gold low in blue on 13 Дърво с бели листа and Пчела (yellow ~103 blue), 19/01 Две сърца (211,169,113), 15 Висулка borderline.
- Same day, the audit outliers fixed **(owner: "yes fix them too")**: paper of bracelets 03, 04, 05, 10, 12, 13, 14 brought to 251,251,253 with the piece's pixels copied back (cord and metal byte for byte); gold F from the approved finals on 19/01 Две сърца, 15 Висулка, 13 Дърво с бели листа and Пчела. The bee's white came out flat (its dark reflections lifted), so its previous white and silver were put back (the new one is in чернови/не избрана - бяло F 2026-11-19). Ring 11's corner is its shadow, left. check-photo still reads red cord and red stones as metal on 19/01 and 15 Висулка; measured without them they are within tolerance.

## 2026-11-17 — Yellow gold standard „F“; photos rebuilt from the AI originals **(owner)**
- Owner: after many stacked edits the gold differed in colour, brightness and polish, and free recolours sometimes coloured the area round the piece. Cause: the old scripts (gold-match.cjs and others) moved only the mean colour, and their weighting reached pixels next to the metal.
- New `photography/gold-standard.cjs`: a gradient map on the metal only (brightness at percentiles 2/10/50/90/99.5 → five fixed gold colours), always run on the Higgsfield AI original; a pixel outside the metal that changes stops the script (spill check). On ring A and ring B it gives the same gold (218, 185, 128 and 218, 183, 125).
- The owner compared options C, F, H, M on rings A and B next to Tiffany, Cartier, Bulgari, Mejuri and moonmagic, asked for a second opinion and chose F. The luxury brands' gold measures about 219, 187, 133 (`reports/Luxury gold photo standard.md`).
- New `photography/bg-soft.cjs`: bg-even.cjs cut most of ring A's soft shadow and left a ragged end; bg-soft brings the paper to exactly 251, 251, 253 with a smooth gain and keeps the whole shadow.
- `check-photo.cjs` yellow target 218, 185, 128 (tolerance 8), shine at least 222.
- Ring A is redone first, one photo at a time with the owner's OK; the finished files are replaced only after approval.
- Same day, rose and white **(owner: "the rose and white gold can we do them too")**: `gold-standard.cjs --metal rose|white` maps the same yellow AI original with five rose or white colours (rose ≈ 220, 162, 128 by check-photo, like ring A's and ring B's approved rose; white = the red ring's approved white, ring A measures 204, 202, 203 against its old 207, 203, 203). `frame-photo.cjs --like <yellow>` gives every metal the yellow's crop. Hand photos: ring outline from the AI yellow/white difference, yellow `--turn -6`, rose and white `--keep-light` (brightness against yellow as in the studio photos). Ring A's nine photos replaced (silver = white); old ones in `чернови/преди злато F 2026-11-17`. No credits.
- Same day, every other piece **(owner: "you can do all of them")**, with `rebuild-piece.cjs` from each photo's AI original, same crop, saved only when the design, stones and background matched the approved photo. Replaced in every metal: rings B, 10, 22 (all three stones) main photos; crosses 06, 07, 23 Разпятие; 20 of 22 zodiac main photos; 12 of 14 red-cord bracelet main photos; bangle 20 main and top; sets 14 (pendant, ring), 15 (pendant, earrings; ring yellow only), 16, 17 and 18 (pendant, ring; 16 and 18 earrings too), 21 ring. Partly: 13 pendants (yellow and rose main, yellow neck; rose neck on five), crosses' neck photos and ring 04's hand in yellow only. Kept on the old gold, with the reason: no AI original on disk (rings 03, 04, 05, 11 main; 10, 11 hands; set 25), the AI original lacks an approved fix (ring 03 rhodium-off, 05 two waves, Скорпион bar, Рак legs, bracelet 01 heart, brooches, 17 and 21 earrings/pendant rhodium layout), Nano Banana tile panels bg-soft cannot remove (crosses 08, 09, 23 Православен and Кръст с шарка, 13 Детелина and Колибри, 26, 27, 14 earrings, bracelet 06), and worn photos whose metal outline cannot be cut from skin (zodiac neck, bracelet wrists, bangle wrist; rose/white of most neck photos). Older finals found with gold left in rose/white (Овен монета bail, Ангел chain, some bracelet beads, 14 neck chain). The crosses' AI originals were copied from an old scratchpad into each cross's `чернови/AI оригинали (копие от старата папка)`. No credits.
- 2026-11-18, owner's points 1 and 2 (free, "don't use higgsfield"): `bg-tiles.cjs` (run by bg-soft) evens Nano Banana's tile panels (30–60 px ramps found on paper away from the piece; ring A unchanged byte for byte); `rebuild-piece --outline` (hand-drawn metal for worn photos); studio crops padded with paper. The rings' missing AI originals were downloaded from the owner's Higgsfield assets (free) into each ring's `чернови/AI оригинали от Higgsfield`. Now replaced: every ring's main photo in every metal (03 with rhodium-off, 11 with the approved Glamira stones copied back, 04/05 with the approved stone look); crosses 08, 09 main; Колибри, 26, 27 main; hand photos 03, 04, 10 (yellow, white), 11 (yellow); neck photos of crosses 06–09, all 13 pendants (yellow; most rose and white), four zodiac coins, set 14 (yellow, rose); bracelet 01 wrist, 02 wrist beads. Kept: Детелина, 23 Православен and Кръст с шарка, 14 earrings, bracelet 06 (tiles under the piece or real light bands); rose on the hand photos (the AI's dark orange gold turns copper); 16 zodiac and 12 bracelet worn photos (shadowed skin has the gold's hue).
- 2026-11-18, the seven kept main photos **(owner: "do the think you suggest")**: Детелина, 23 Православен, Кръст с шарка, 14 earrings, bracelet 06, Скорпион монета, Рак ажурен are recoloured to F from their current approved finals (not the AI originals), so the clean backgrounds and approved fixes stay; white with a spill clean-up round the metal; pearls masked out of the earrings. Православен's panels step 10 levels, so `bg-tiles.cjs` gained `BG_TILES_MAX` (default 9, used 14 there). Silver = white where a silver folder existed (not for Православен or bracelet 06). Old files in each `чернови/преди злато F 2026-11-17`.
- 2026-11-19, the yellow spots **(owner: "fix this things the yellow spot ... check all the jewelry")**: the AI paints gold light on the paper next to the metal (inside openings, round two-tone figures, at shadow edges); bg-soft keeps those pixels as part of the piece and the recolour turned them gold. New `photography/glow-clean.cjs` fills them from the surrounding paper and shadow (found on the yellow, the same mask used for rose and white; strong gold and rhodium are never touched). `pearl-clean.cjs`: the yellow gold's reflection in the 14 earrings' pearls becomes the pearl's own tint in white and rose (softened to 60% in yellow). Run on the seven main photos and on 41 other studio photos where the scan found glow (worn photos have no paper and were not scanned; the 14 pearl ring and pendant were left, the scan hit the pearl). A first rose pass that also searched the rose photo on its own trimmed light metal edges; `rose-edge-restore.cjs` put those pixels back from the same photo's yellow, and rose now uses the yellow's mask only.
- Way back: yellow target 209, 167, 111 in check-photo.cjs and gold-match.cjs as before; the old finals stay in each piece folder until replaced, then in `чернови`.

## 2026-11-19 — „Отказ от договора“ in the footer **(owner)**
- The owner created the page (default template, since the published theme has no `page.withdrawal`) and made it visible. Footer column „Поръчки и условия“, link 6: `/pages/отказ-от-договора?view=withdrawal`, so this theme shows the form. After this theme is published: choose the template withdrawal on the page and drop `?view=`. Way back: empty link 6.

## 2026-11-19 — Favicon and page descriptions
- Audit of what is missing (owner: "see if we miss something"): the site had no favicon (Shopify's default showed) and no description for Google or shared links on any page.
- `assets/cj-favicon.png` (180 px): a „C“ in Bodoni Moda 500, the shop name's font, espresso #2A1E1A on soft blush #F2E4DE; `layout/theme.liquid` uses it while Theme settings → Favicon is empty. Way back: delete the else branch, or set a favicon in the editor.
- `layout/theme.liquid` sets `cj_description`: Shopify's own description first; otherwise collections and products get „<name> от <shop>: … изработени на ръка в ателие във Велико Търново, където работим от 1991 г.“, every other page the shop line (gold 14/18K, silver 925, handmade, since 1991, Econt and Speedy). `snippets/meta-tags.liquid` uses it for og/twitter. Way back: restore `{% if page_description %}` and drop the parameter.
- Not changed: share image (needs photos), menu texts (admin Navigation), the withdrawal page (legal, owner creates it).

## 2026-11-19 — Password page in Bulgarian
- The page visitors see while the store is private said „Opening soon / Be the first to know when we launch.“ Now „Скоро отваряме“ / „Оставете имейла си и ще ви пишем, когато онлайн магазинът отвори.“ (templates/password.json). Way back: revert the commit.

## 2026-11-18 — 14K prices from weight; price calculator **(owner)**
- Owner's rule for 14K (18K later): up to and including 1.00 g, weight × 140 €; above 1.00 g, weight × 130 €; rounded **up** to the whole euro (owner chose B after a check of brand price endings: Tiffany rounds to 50, ASTO Gold whole euros, Pandora ends in 9, nobody uses .99). The owner may change the rates and the 1.00 g limit.
- Shopify cannot price by weight: the owner works out each variant's price in the calculator artifact https://claude.ai/artifact/XLSwt6wWQwJdQHrd4omRUQ (source: "Claude outputs/price-calculator/", not in git) and types it into the variant. Nothing in the theme changed.

## 2026-11-16 — „Разгледайте по категория“: Комплекти and Обеци swapped on phones only **(owner)**
- Phones follow the block order, now Пръстени, Обеци, Висулки, Аксесоари, Гривни, Комплекти. Computers keep Пръстени, Комплекти, Висулки, Аксесоари, Гривни, Обеци through „Position on computers“ (desktop_position 1–6 on every tile). Way back: block order t1, t6, t3, t9, t4, t2 and empty positions.

## 2026-11-16 — Policy pages redesigned **(owner)**
- Owner: the policies looked empty and badly placed. assets/cj-policy.js (loaded only on /policies/, right after the content, so no flash) rebuilds Shopify's plain text into: a blush band with „Поръчки и условия“, the title and „Последна актуализация“; a table of contents (sticky on computers, drop-down on phones; the section in view marked); sections with headings (numbered ones with a small gold number), rose-gold bullet lists, gold-numbered steps, linked emails and websites; a closing „Имате въпрос?“ box (greige, black button to Контакти) and links to the other policies. Jost throughout, theme colours. Spec at the top of assets/cj-policy.css. Without JavaScript the page stays Shopify's own.
- /policies/legal-notice (where the owner pasted the warranty) is titled „Гаранция“ (layout replace in title and h1).
- Way back: remove the policy lines from layout/theme.liquid and the two assets.

## 2026-11-16 — Shipping policy title: „Политика за доставка“
- Also twitter:title. The owner put the Гаранция text into Shopify's Legal notice policy: the footer column „Поръчки и условия“ links it as „Гаранция“ (/policies/legal-notice), so the bottom row no longer lists it.
- The owner renamed the other policy titles in Edit default theme content; Shopify offers no field for the shipping policy title. layout/theme.liquid replaces „Правила за извършване на доставка“ with „Политика за доставка“ in the page title and in the content of /policies/ pages only; meta-tags.liquid does the same for og:title. Way back: revert the commit.

## 2026-11-16 — Footer: no follow block; a „Поръчки и условия“ column; homepage „Вижте работата ни“ back **(owner)**
- I misread the previous request: the owner wanted the follow block out of the **footer**, not the homepage section. Homepage social_follow enabled again; footer show_social off (the „Още от нашите бижута“ block on cart, search and other pages and „Ще ни намерите и там“ on Контакти are gone). The round icons under the newsletter stay.
- New footer column „Поръчки и условия“ (second): Доставка, Връщане и замяна, Общи условия, Поверителност. The bottom row skips any policy a column already links to, so it keeps Информация за контакт, Правна информация and Предпочитания за бисквитките. On computers four columns and the newsletter fit one row (gap 4.8rem, columns 20rem).
- Privacy draft: the cookie choice can be changed from „Предпочитания за бисквитките“ (Shopify's banner is already on).
- Way back: show_social true, remove the orders block, revert footer.liquid and the crown.css rule.

## 2026-11-16 — „Вижте работата ни“ hidden on the homepage **(owner)**
- Owner: does not want the section („Над 2000 души вече следят…“) above the footer anywhere. The homepage social_follow section is disabled ("disabled": true in index.json), not deleted. The footer's own social block on other pages (cart: „Още от нашите бижута“; Контакти: „Ще ни намерите и там“) is unchanged. Way back: remove the disabled line.

## 2026-11-16 — The physical shop off the site; rings not resizable; consent cookies in the privacy text **(owner)**
- Owner: the shop at бул. Васил Левски 21 is not theirs; only its address stays in the footer, no note. Removed: footer hours and the „Магазин във Велико Търново“ link; the shop card on Контакти (email and phone remain); the About FAQ „Мога ли да видя бижутата на живо?“; the product FAQ question of the same kind. The phone and the 1991 story are the owner's and stay.
- Rings cannot be resized later (owner, replacing 2026-11-11): product FAQ and terms say so.
- Owner agreed to statistics and advertising cookies: the privacy draft says Google and Meta cookies are used only with consent. Before publishing it: Shopify cookie banner on, Google & YouTube and Facebook & Instagram apps connected by the owner.
- Way back: revert the commit (the removed blocks are in git history).

## 2026-11-16 — Policy drafts: physical shop removed, last brackets closed **(owner)**
- Owner: nothing in common with the physical shop (бул. Васил Левски 21). Removed from every policy draft and the warranty page: the shop address, opening hours, "visit us in the shop", complaints in the shop, pickup from the shop. Contact is email and phone; the legal address is the company seat.
- Invoice lines and the analytics-cookie sentence removed for now (no Google Analytics or Meta Pixel installed; invoices are the accountant's call). Add them back from git history when needed.
- Paste-ready copies (text only) written to "Claude outputs/policies/" (not in git). The site itself (footer, FAQ, About, Контакти) still mentions the shop: next step, after the owner says what stays.
- Way back: revert the commit.

## 2026-11-16 — Policy drafts: the owner's nine answers applied **(owner)**
- Not VAT-registered: the VAT brackets are gone; terms say prices carry no VAT; contact information says so too.
- Payments: cash on delivery and card online. The card lines (terms, refund by card, privacy payment provider) go into Shopify only once card payment is really enabled.
- Deposit for high-value and personalised pieces; on cancellation only the cost of work done and materials is kept.
- Reviews: only verified buyers, positive and negative shown under the same rules (the owner's practice of keeping unverified good reviews and removing bad ones is not allowed; told to the owner).
- Resizing: some models can be resized later, for a fee. Account line kept.
- Still bracketed: invoice lines (accountant), analytics cookies (owner deciding), physical-shop mentions (waiting on the owner before removing them site-wide).
- Way back: revert the commit.

## 2026-11-16 — Policy drafts: company details, date, delivery times and free delivery filled in **(owner)**
- From the owner's registry printout: „Кулинан Джулари“ ЕООД, ЕИК 208990435, seat in Велико Търново (docs/legal
  returns, privacy, terms, shipping, contact information). Date 16.11.2026; delivery 3–5 / 10–15 working days (was
  3–20); free delivery over 500 €. Warranty was already 14 days. Still blank: VAT, card payment, deposit, invoices,
  customer accounts, analytics cookies, pickup in the shop, review checks. The owner pastes them into Shopify.

## 2026-11-16 — Pinterest button on computers only **(owner)**
- Owner: three buttons on a phone look bad; two there. Below 750px the Pinterest button is hidden in „Вижте работата ни“,
  the Контакти footer block and the product page's social band; the second-row rule is gone. The round Pinterest
  icon under the newsletter stays on every screen. Way back: revert the commit.

## 2026-11-16 — „Вижте работата ни“: Pinterest button in Pinterest red **(owner)**
- A third button beside „Харесайте ни“ (Facebook) and „Последвайте ни“ (Instagram): „Вдъхновете се“ with the Pinterest
  logo, the same box, outlined in Pinterest's own red #E60023 and filled red with white on hover (crown.css, homepage
  only, like the other two). On phones the third button starts a second row at the same size (also in the product
  page's social band, which lists the same links). Way back: revert the commit; empty the Pinterest link to hide it.

## 2026-11-16 — Footer: Pinterest icon **(owner)**
- Theme settings → Social media → Pinterest: https://www.pinterest.com/cullinanjewellerybg/ (the owner's pin.it link,
  without its invite tracking). The round icons under the newsletter show a bare „p“ (assets/icon-pinterest-p.svg,
  our own drawing) that fills Pinterest red #E60023 on hover. Way back: empty the Pinterest link in theme settings.

## 2026-11-15 — Phone category row: words on the photos; Обеци and Комплекти swap everywhere **(owner)**
- Owner: on phones the text on the pictures like on computers, no „Вижте …“, the same size as now; and the swap on
  phones too. The slide is one link (the photo) with the name 2.4rem and line 1.5rem in white over the espresso shade;
  „Очаквайте скоро“ as the computer's corner label. Block order t1, t6, t3, t9, t4, t2 (both screens); the computer
  positions were cleared (the setting stays for later). Way back: revert commit edd103ce.

## 2026-11-11 — Two delivery times: in stock 3–5 working days, made to order 10–15 + up to 2 **(owner)**
- Replaces „Доставка: 3–20 работни дни“ everywhere. The line above the button (delivery_note) now has an in-stock pair
  („В наличност: доставка 3–5 работни дни“) and a made-to-order pair („Изработка по поръчка: 10–15 работни дни +
  доставка до 2 дни“), chosen from the selected variant's stock (tracked and above 0 = in stock; untracked counts as
  made to order, the safer promise) and swapped on variant change (DeliveryNote id in product-info.js). Delivery tab,
  FAQ „Готово ли е бижуто…“, About page FAQ and the cart line (setting default, „до 5 … до 17“) say the same.
- Assumed: the owner's "10–15 days" are working days. Way back: revert both commits (section, then template).

## 2026-11-11 — Owner's answers: free delivery over €500, box, resizing, stones, hallmark **(owner)**
- FAQ tab gains „Колко струва доставката?“, „Идва ли бижуто в кутия?“, „Естествени ли са камъните?“, „Подходящо ли е при
  чувствителна кожа?“, „Може ли размерът на пръстена да се промени по-късно?“, and the hallmark line in „Истинско злато
  ли е?“. The promise band (home and product page) says „при поръчка над 500 €“ instead of „при по-голяма поръчка“;
  the delivery tab says it too.
- Not done as asked: the owner wanted „не предизвикват алергии“; it is a health claim they are unsure of (white gold
  can contain nickel), so the answer says noble metals and "ask us if you are allergic". Way to the owner's wording:
  replace that answer in templates/product.json → faq_tab once the atelier confirms nickel-free alloys.
- Return exclusions (owner: yes) wait for the published returns policy. Way back for all: revert the commit.

## 2026-11-11 — Product page: „Често задавани въпроси“ tab **(owner)**
- Owner: find what people ask most on the Bulgarian sites and the global brands and put it on the product page. Research (two agents, 9 Bulgarian and 9 global sites): the topics most asked are delivery, ring size, returns/exchange, certificate/real gold, warranty, payment and cash on delivery with inspection, gift packaging, care, resizing, made to order, engraving, the shop. Kirkorian, BeOrnare and Hestia put a product FAQ on the product page. New `collapsible_tab` block `faq_tab` after „За камъка“ in `templates/product.json`, ten questions answered only from the facts list (size, ready or made to order with 3–20 days, cash on delivery with inspection, 585/750 gold and 925 silver, certificate and warranty, return/exchange within 14 days, another stone/metal/size, engraving, cleaning and repair, the shop). Not answered until the owner confirms: gift box, resizing after purchase, nickel-free alloys, natural or lab stones per piece, hallmark stamp, delivery price and the free-delivery amount, return exclusions (engraved and made-to-measure pieces, to add when the returns policy is published). Way back: remove `faq_tab` from the template.

## 2026-11-11 — Нашият дизайн: the hover look plays by itself on touch screens **(owner)**
- Owner liked the hover and wants it on phones without touching, every 3 seconds. `(hover: none)`: each circle turns pink with its ring closing in for about 3 s, one after another (CSS animation, delay by `--point-index`, cycle 3 s × points); none under reduced motion. Computers unchanged. Way back: delete the „Touch screens“ block and the two keyframes in `section-cj-design-points.css`.

## 2026-11-11 — За нас: „Нашата история“ new lead and text **(owner)**
- Owner: keep the title, change the rest, "something like a symbol for a start". The ring as a circle without beginning or end; only true facts (1991, Велико Търново, the atelier); the garage line removed at the owner's wish. Before: „Бижуто може да пази спомен за цял живот.“ / „През 1991 година един гараж във Велико Търново стана нашата първа работилница. Днес в ателието ни се раждат … със същото внимание, с което започнахме.“

## 2026-11-11 — За нас: „Нашият дизайн“ as four points, after moonmagic's „Our Designs“ **(owner)**
- Owner: remove ours and make it like moonmagic's, with our things and design. Their section measured at 1440: centred 50px heading, 2 × 2 grid, 130px line icon beside a 20px title and 18px text. New `sections/cj-design-points.liquid` + `section-cj-design-points.css` replace the `split-story` „design“ panel (text beside an empty picture slot): heading and lead kept, four points from the facts list only (own 3D model; handmade in Велико Търново since 1991; stones appraised by an HRD-qualified specialist, gold 14/18K; certificate, warranty, cleaning and repair after purchase), our line icons in a white circle on the blush band (blush on blush did not show; checked on the preview) with a fine ring that closes in and turns pink on hover, reveal on scroll. New `model-3d` icon in `icon-benefit.liquid`. Way back: put the `design` split-story back in `page.about.json` (git history) and drop `design_points`.

## 2026-11-10 — Зодии and Вяра и закрила bands: the shade only behind the words **(owner)**
- Owner: "make the shadow be just to the text". The band-wide gradient (70% of the band from the words' side; phones from the bottom) is replaced by a soft radial glow behind the words and the button, fading out just beyond them; the rest of the photo is clear. `section-gift-guide.css`. Way back: revert this commit.
- Same day, owner: "a little darker on phone": phones 0.68 / 0.56 (computers stay 0.55 / 0.45).

## 2026-11-10 — Зодии and Вяра и закрила bands: white button, outline on hover **(owner)**
- Owner: the button white, and the current look (white outline) only on hover; phones the same. `section-gift-guide.css`: filled white with espresso letters at rest; outlined on hover (mouse only) and while pressed. Way back: revert this commit.

## 2026-11-09 — product page trail follows the main menu **(owner)**
- Owner: „Начало › Дамски Пръстени › dasd“ is missing Пръстени; every product, from any collection, should be like that. The menu's top words are groups, not collections, so the old lookup found nothing. `main-product.liquid` now finds the collection in the menu: group › collection › piece; a group's first collection („Всички …“) gives one level. Opened directly, the first group in menu order that holds the piece, then its sub-collection; **this reverses 2026-10-05's „none when it belongs to several“**, which left most pieces without a category now that pieces sit in many collections. `cj-set-tile.liquid` links through Комплекти. Way back: revert this commit.

## 2026-11-09 — set cards: second photo on hover, for the chosen metal **(owner)**
- Owner: hovering a piece in a set should change its photo like the other products, with the chosen colour. `cj-set-tile.liquid` picks the second photo by card-product.liquid's rule per metal; it fades in (0.4s) on the tile under the pointer, mouse only. A piece with no free photo has no change. Way back: revert this commit.

## 2026-11-09 — set cards: metal circles in the head, „Вижте комплекта“ removed **(owner)**
- Owner: remove the link and put the colours in its place. The circles left the column at the right of the photos and sit in a row at the right of the set's name; the photos gain the column's width. The set's name stays the link to the whole set. Way back: revert this commit.

## 2026-11-09 — sets: the photo follows the metal on products with a Color option **(owner)**
- Owner added colours to the test set and the photos did not change. Those products have a Color option as well as the material (nine variants), with the photos on Color; the set code took the first variant of the material, always yellow Color. `cj-set-tile.liquid` and `cj-set-picker.liquid` now use `product-twin-option` / `product-twin-match` as the product page does. Checked on the real preview with a real pointer on the rose circle and by changing the metal on the product page: photos and links change on all pieces.

## 2026-11-09 — Комплекти page: smaller, in the normal grid with filters, pink hover **(owner)**
- Owner: "way too big", wants the filters and the same page as the others, and on hover no lines round the white box but our pink. The set cards moved from their own section (`cj-sets`, deleted) into `main-collection-product-grid`: same filter sidebar, sort bar, count and three columns; card 308 × 447 px at 1440 (was 660 wide, 813 tall); one per row on phones, 464 px tall. Tile hover is `#E6BAB9`, no outline; the photo itself keeps its own ground, so the pink shows round it and behind the name and price, and the gold is not tinted.
- Products without a set now stay as ordinary cards on the page. The buy-box rows on the product page keep their black outline on hover: the owner spoke about this page. Way back: `git revert` of this commit and of 7813de4e.
- Checked on the real preview at 375 and 1440 px: filters and sort present, sorting redraws the cards and their circles still work, real hover gives the pink with no outline, no overflow.

## 2026-11-09 — Комплекти page: one card per set, metal circles change the whole set **(owner)**
- Owner: the ring above, the earrings and pendant, the colours at the right, changing every piece of the set from there; "think of something cool". New section `cj-sets` before the grid in `templates/collection.json`: greige card per set, ring large on top, two pieces under it, each with its own name and price; metal circles in a column at the right switch photos, prices and links of all pieces together, with the metal's name under the set's name. No set total (no set price for now).
- Nothing new in the admin: sets are read from each product's `custom.komplekt`. The ring is found through Product type or a title with „пръстен“. Way back: remove `sets` from `templates/collection.json`; the normal grid returns.
- Checked on the real preview at 375 and 1440 px: grid hidden only on Комплекти, three pieces per card, switching metals by click and by pointing, photos, prices and links per metal, no overflow, other collections unchanged. Metals tested with a temporary template on real rings, since removed; a set with real earrings, pendant and ring in several metals does not exist yet.

## 2026-11-09 — sets: „От същия комплект“ moved into the buy box, new design **(owner)**
- Owner: under „Попитайте за това бижу“, something like moonmagic's option rows, "make it cool". New `set_picker` block (`snippets/cj-set-picker.liquid`): greige panel, small-capitals label, „Вижте целия комплект“ at the right, one white row per other piece with a 66px photo, name, kind of piece, metal circle and name, price and arrow. The rows follow the metal chosen on the page (`assets/product-info.js`). No set total (no set price for now) and no add button (each piece needs its own metal or size).
- Replaces the row section under the buy box (2026-11-05, in May like's design). Way back: remove `set_picker` from `templates/product.json` and restore the `set` section entry (see commit 959230d5); `sections/cj-set.liquid` is still in the theme.
- Checked on the real preview at 375 and 1440 px: place in the buy box, photos, prices, links, no overflow, and the switch from yellow to white gold changing every row (photo, link, circle, metal name), with a temporary template, since removed. Not seen with real data: the kind of piece, because the products used have no Product type yet.

## 2026-11-09 — sets: first set connected in Shopify, row checked on the real preview **(owner)**
- The owner made the `custom.komplekt` definition and a first test set of three products. „От същия комплект“ shows the other two pieces on each of the three, at 375 and 1440 px, no overflow, link to the set collection correct. Not tested: keeping the chosen metal, because these test products have no metal options. No theme code changed.

## 2026-11-09 — Terms draft: fuller paragraph on photos **(owner)**
- `docs/legal/terms-draft.md`, section 3: now also covers size on screen, 14K and 18K shown in one shade, stones differing from the photo, and a sentence saying some photos are edited or made with computer programs from the real piece. Based on how Pomellato, Tiffany, Van Cleef & Arpels, Ole Lynggaard, Jessica McCormack, Moon Magic and Kirkorian handle this; our own wording. Still a draft for the accountant, not on the site. Way back: `git revert` of this commit.

## 2026-11-08 — CAD: new model from the owner's own AI image, V cut into a chevron heart **(owner)**
- New folder `cad/heart-notch/`; the two earlier models were not changed. Hers 4.0 wide, five 0.8 stones, 4.07 g; his 5.0 wide, five 0.93 stones, 5.64 g, finished in 14K. Top edge cut in a sharp V, chevron pocket following it, 16° fold with a crease to the bottom edge, 9 prongs, countersunk holes, inner channel away from the heart. Print files ×1.0638 (6% estimate). Not printed yet.
- Reverses my earlier refusal to run the V into the heart: the owner says this image is their own AI design. Way back: `cad/heart-top-v/` is the version that stops above the heart.

## 2026-11-08 — CAD: new model, slim bands with a bevelled heart of six stones **(owner)**
- New folder `cad/heart-pave/`, a separate model; `cad/heart-top-v/` was not changed. Hers 4.8 wide, stones 0.8; his 5.6 wide, stones 0.93; 10 shared prongs; inner channel; 4.51 g / 5.87 g finished in 14K. Print files scaled ×1.0638 (6% estimate). Not printed yet.
- The reference pin folds the band's top edge into the heart; this model keeps both edges straight, the same line as the earlier pins.

## 2026-11-08 — CAD: lighter rings, built as masters for a rubber mould **(owner)**
- `cad/heart-top-v/`: open channel inside the band, wall 1.0, rails 0.8, solid under the heart and at the bottom; inner face flat across the middle so the size holds. Finished weight in 14K: hers 4.77 g (was 5.48), his 6.21 g (was 7.22).
- Files are now `*-final-size.stl` (true size, for checking) and `*-PRINT.stl` (scaled ×1.0638 for 6% shrinkage through print, master, rubber, wax and final casting). 6% is an estimate from published figures until the atelier measures its own chain; `SHRINK` in `build.py`. Not printed yet. Way back: set `WALL` to the band thickness and `SHRINK` to 0.
- `cad/JEWELLERY-CAD-BASICS.md`: new section on master models for rubber moulds.

## 2026-11-08 — CAD: real prongs, slightly bigger heart, basics guide **(owner)**
- New `cad/JEWELLERY-CAD-BASICS.md`: minimums and prong rules from Stuller's CAD/CAM standards, RhinoArtisan and others; to be followed on every model.
- `cad/heart-top-v/`: the six balls are now posts rooted 0.3 mm in the metal, low dome from table height, overlapping the girdle (seat cuts at most 23% of the prong). Prongs 0.64 (centre 0.70) hers, 0.75 (centre 0.82) his. Stones stand 0.12 higher, pavilion just resting on the seat. Heart 4.06 × 3.83 hers (was 3.80 × 3.64), 4.74 × 4.47 his (was 4.43 × 4.25). Band width unchanged. Not printed yet. Way back: `git log cad/heart-top-v/build.py`.

## 2026-11-08 — CAD: stone holes as in the owner's own file **(owner)**
- Measured the owner's `newRing4.stl`: a straight hole 0.49 mm wide, about half the seat (about 0.96 mm), meeting the seat cone near the stone's tip. `cad/heart-top-v/` now does the same: hole 50% of the stone (0.75 / 0.88 mm), no funnel. Not printed yet.

## 2026-11-08 — CAD: V in the top edge only, smooth band **(owner)**
- `cad/heart-top-v/`: owner saw flat patches on the outside and did not like the V on the bottom edge. The band is now generated as a fine grid (95% of bends under 1.7 degrees); bottom edge straight, soft V in the top edge only. Hers 5.0 mm, his 5.8 mm all round, so the heart fits under the V. The V stops above the heart (0.43 / 0.50 mm of polished band between them); the Pinterest ring's V running into the heart was deliberately not modelled. Not printed yet.

## 2026-11-08 — CAD: finer print mesh for the V bands **(owner)**
- Owner compared with their own STL: mine had visible flat strips. `cad/heart-v/build.py` now exports at tol 0.002 / 0.04 rad: about 1.7M and 1.9M triangles, 95% of curved-surface bends under 3.2 degrees (9.4 before). A finer setting gave a 386 MB file and was dropped.

## 2026-11-08 — CAD: open backs under the stones **(owner)**
- `cad/heart-v/`: each seat is now a 41-degree bearing, a hole 70% of the stone and a countersink widening towards the finger (hers 1.05 to 1.60 mm, his 1.22 to 1.94 mm; 0.45 mm of metal between openings). STL files hold the gold only. Not printed yet.

## 2026-11-08 — CAD: V-shaped heart bands **(owner)**
- `cad/heart-v/`: stones 1.5 / 1.75 mm (owner). The whole band bends into a soft V at the front, both edges together; no cut in an edge and none running into the heart, at least 0.4 mm of polished band between each edge and the heart. Hers 3.5 to 5.2 mm, his 4.5 to 6.0 mm (wider so the bigger heart fits). STL only. Not printed yet.

## 2026-11-08 — CAD: print mesh fixed (wedge in the heart)
- Owner spotted a wedge inside the heart. MeshFix had closed a tessellation gap with a sloped patch; watertight and volume checks passed. `cad/meshtools.py` now makes the print mesh by Manifold booleans and compares the top with its mirror image. Both heart pairs rebuilt; the test ring passes the new check.

## 2026-11-08 — CAD: heart bands that swell at the front **(owner)**
- `cad/heart-swell/`: hers 3.5 to 4.6 mm, his 4.5 to 5.8 mm, stones 1.3 / 1.6 mm, six beads (owner asked for six and bigger stones). The V-shaped edge running into the heart from the Pinterest picture was deliberately not modelled: it is what identifies that ring. Not printed yet.

## 2026-11-08 — CAD: pair of bands with a three-stone heart **(owner)**
- `cad/heart-bands/`: hers size 54 / 3.5 mm, his size 62 / 4.5 mm, 14K yellow, 1.6 mm thick; own measurements for a common motif seen on a Pinterest pin (no photo, name or text of the other seller to be used). Defaults chosen because the owner did not give sizes. Not printed yet.

## 2026-11-08 — free 3D modelling set-up and a test ring **(owner)**
- Owner wants jewellery models from free software only. Installed Python 3.12, Blender 4.5 LTS, FreeCAD 1.1; `cad/.venv` has CadQuery, trimesh, pymeshfix (not in git, nor `cad/*/out`).
- `cad/test-ring/`: `build.py` (parametric ring, STL + STEP), `render.py` (Blender preview), `meshcheck.py`. Size 54, 14K yellow, Elegoo Saturn 4 Ultra 16K with BlueCast X-Wax. True size, no shrinkage allowance yet: measure the first print and casting. Not printed yet.
- Nothing on the site changed. Way back: delete `cad/`.

## 2026-11-05 — sets: „От същия комплект“ row on the product page **(owner)**
- Owner chose option B: each piece of a set (earrings, pendant, ring) is its own product, bought on its own; the set links them. No set price or discount for now. "The deliver can be free" for sets: an idea, not configured (it is a shipping setting: ask first).
- New `sections/cj-set.liquid`, added to `templates/product.json` under the buy box (before „Може да харесате“). It reads the product metafield `custom.komplekt` (a collection with the set's pieces) and shows the other pieces in May like's row design, each with its price, opening in the metal chosen on the page when the piece has it; link „Вижте целия комплект“ to the set collection. Hidden when a product has no set, so nothing shows until the owner enters sets.
- Tested on the main preview with a temporary template (test collection „циркони“), desktop and 375 px: three cards, photos, metal kept in the links, no overflow. Template removed.
- The „Комплекти“ menu link stays although its collection is still empty (owner: "no it should stay"); flagged in `docs/tasks.md` §E.
- Way back: remove the `set` entry from `templates/product.json`, then delete the section.


## 2026-11-03 — withdrawal form, ring size page, new policy clauses **(owner)**
- After the research on Bulgarian jewellers (`docs/legal/research-2026-11-03.md`), owner: "start with 2 to 4".
- New `sections/cj-withdrawal.liquid` + `templates/page.withdrawal.json`: online withdrawal form (EU Directive 2023/2673, from 19 June 2026), modelled on Selina's; Shopify contact form, subject „Отказ от договора“. Not reachable until the owner creates the page in admin (after the return policy is published) and it is linked.
- New `sections/cj-size-guide.liquid` + `templates/page.size-guide.json`: the ring size table and instructions as a page (Palladium, Selina, Silenti have one). The product popup is unchanged.
- Drafts: terms get the weight clause (Palladium), size made as chosen with a bracketed "some cannot be resized", a full deposit clause in brackets (Victoria Gold); shipping and returns ask for a courier damage report (not a condition: the risk is ours until delivery); returns ask for good packing and mention the online form.
- Warranty page: text in `docs/legal/warranty-page-draft.md` for the owner to paste as a Shopify page, only together with the return policy (its terms may not be on the site before, CLAUDE.md).
- Way back: delete the two sections and templates; the drafts' previous text is in git.

## 2026-11-03 — draft privacy policy (Bulgarian, GDPR) for the accountant **(owner)**
- `docs/legal/privacy-policy-draft.md`: Shopify's automatic privacy policy rewritten with what the GDPR requires (legal basis per use, named recipients: Shopify, Econt, Speedy, the accountant, Google; retention periods; КЗЛД complaint; one-month reply). Card data, UK sections and cross-site advertising removed; cookies for statistics/ads in brackets. Not in Shopify: the owner pastes it. Way back: delete the file.
- `docs/legal/contact-information-draft.md`: trader details for Shopify's Contact information policy (company, shop, hours, email, supervisory bodies; phone left out).

## 2026-11-03 — delivery time 3–20 working days **(owner)**
- Owner: some pieces are already made, so delivery takes 3–20 working days depending on the piece (was 5–20, making and delivery). Changed in the terms and shipping policy drafts and the CLAUDE.md facts. On the owner's OK the site follows: product page note („Доставка:“ „3–20 работни дни“), product delivery accordion and About page („Доставка: 3–20 работни дни.“, with „по поръчка“ / „Всяко бижу се изработва по поръчка.“ removed because it is no longer true for every piece), cart line 2 default. The owner did not want a sentence about ready pieces added. Way back: „Изработка и доставка: 5–20 работни дни“ and the removed words, in `templates/product.json`, `templates/page.about.json`, `config/settings_schema.json`.

## 2026-11-03 — draft shipping policy (Bulgarian) for the accountant **(owner)**
- `docs/legal/shipping-policy-draft.md`: Shopify's automatic shipping policy rewritten (Bulgaria only, Econt and Speedy, 5–20 working days, inspection before paying, refused parcels, lost parcels at our risk, cancellation). UK/EU customs and "1 working day" removed. Delivery price and free delivery left in brackets (not confirmed). Not in Shopify: the owner pastes it. Way back: delete the file.

## 2026-11-03 — draft terms of service (Bulgarian) for the accountant **(owner)**
- `docs/legal/terms-draft.md`: Shopify's automatic Общи условия rewritten for a Bulgarian made-to-order jeweller (trader details, order and contract steps, cash on delivery, risk passing on receipt, 5–20 working days, links to the return policy). Shopify's clauses that do not hold for EU consumers were removed. Not in Shopify: the owner pastes it after the accountant's check. Way back: delete the file.

## 2026-10-30 — brighter yellow gold, further from rose **(owner)**
- All finished yellow photos moved from ring A's gold (208, 165, 114) to 212, 172, 104 (owner chose option A of a test on the spiral ring): the old yellow and the rose looked almost the same. Main photos with `gold-match.cjs`, worn photos with the new `photography/gold-only-merge.cjs` (only the gold changes, found by comparing with the white version; gold-match alone turned worn gold lemon and spotted the skin). White, rose and silver unchanged. Checker, gold-match default, prompts and workflow use the new value.
- 2026-11-07: standard yellow gold moved to 210, 169, 109, halfway between ring A's 208, 165, 114 and 212, 172, 104 (owner, on the red ring). Way back: set the defaults in `photography/gold-match.cjs`, `check-photo.cjs`, `gold-only-merge.cjs` to 212, 172, 104. Earlier pieces not yet moved.
- 2026-11-12: yellow gold 209, 167, 111 (between ring A's 208, 165, 114 and 210, 169, 109) and white gold 3% darker, about 209, 204, 204 (owner, on the red ring, from 3/6/9%: white was "too bright"); rose unchanged. All finished photos moved (122 yellow, 62 white product photos, 62 silver; worn whites and ring A's hand untouched), metal pixels only (found by comparing each yellow with its white). Defaults in gold-match, check-photo, gold-only-merge, rhodium-off, rhodium-to-gold, polish-curve, prompts, workflow; `white-neutral.cjs` DARKER 0.97 **(owner)**. Way back: copy each piece's `чернови/преди цветовете 2026-11-12` back; set the defaults to 210, 169, 109 and DARKER to 1.
- 2026-11-07: rose gold 5% darker, 202, 152, 122 (owner: "a little bit too bright"). Way back: `RING_A.rose` in `photography/metal-swap.cjs` to 213, 160, 128 and the checker's rose to 218, 160, 136. Earlier pieces not yet moved.
- 2026-11-07: white gold standard = the red ring's white, made with the new `photography/white-look-match.cjs` on every ring's white main and lying photos (silver copied from it); worn photos unchanged **(owner)**. Way back: copy the files in each ring's `чернови/преди белия цвят 2026-11-07` back to `бяло злато` and `сребро`.
- 2026-11-07: crosses 06–09 moved to the new yellow, rose and white (colours only; owner: their frame stays, only rings share one size) **(owner)**. Way back: copy back `чернови/преди цветовете 2026-11-07` in each cross folder.
- 2026-11-07: `photography/recolour-piece.cjs` (one-step colour pass) and the `photo-checker` agent (`.claude/agents/photo-checker.md`) added **(owner)**; whites of pieces with rhodium parts are made with metal-swap from the look-matched yellow (lesson 71). Way back: delete both files.
- 2026-11-07: white gold redone on every finished piece (rings, crosses, zodiac, pearl ring, red ring) with metal-swap from the look-matched yellow + `white-neutral.cjs` (rings: neutral only, on their matched white); zodiac pendants moved to the new yellow and rose; silver = white everywhere **(owner)**. Way back: `чернови/преди белия цвят 2026-11-07` and `чернови/преди цветовете 2026-11-07` in each piece folder.
- Way back: every previous yellow file is in its piece's `чернови/преди по-жълтото злато`; copy it back, and set 208, 165, 114 in `check-photo.cjs` and `gold-match.cjs`.

## 2026-10-27 — gift guide band in place of the zodiac section **(owner)**
- Owner: the homepage zodiac section changed to one like moonmagic's „Moon Magic's GIFT GUIDE“ (measured: a 570px
  photograph band across the width; white two-line heading 65px, sentence 22px, outlined white button 485 × 72 on the
  left). New `sections/cj-gift-guide.liquid` + `section-gift-guide.css`: the same band in Jost, a soft shade on the
  left, an espresso band until a photograph is set; phones 4:5 with the words over the lower part. Copy (editable):
  „Cullinan / Идеи за подарък“, „Ръчно изработени бижута от злато и сребро за рожден ден, имен ден, годишнина и всеки
  специален повод.“, button „Изберете подарък“ → all products. The zodiac section is kept but disabled
  (`templates/index.json` "disabled": true); way back: enable it and remove gift_guide from the order.

## 2026-10-22 — phone categories as a vertical gallery **(owner)**
- Owner: the phone categories should scroll down, not sideways, and catch the eye. The mosaic grid is now the phone
  layout too (the sideways slider is hidden): wide 16:10 boxes for Пръстени, Вяра и закрила and Аксесоари, pairs of
  squares between them; name (and the line, on wide boxes) over the soft shade; a white round arrow on boxes that
  link; „Очаквайте скоро“ on empty ones (also on computers), not links; a slight press on tap. Each box rises 24px
  and fades in as it scrolls into view, the second of a pair a beat later (`assets/cj-reveal.js`); nothing moves
  with reduced motion. Computers keep eight tiles; the ninth is phone-only. `section-category-mosaic.css` „Phones: a
  vertical gallery“. Way back: delete that block and the cj-reveal script tag.

## 2026-10-22 — smaller category boxes; every category in the phone slider **(owner)**
- Computers: 52px from each screen edge, about 254px squares at 1440px (owner: "a little bit smaller").
- Phones: all nine categories in the slider (owner: "i want all of them there"). One without products yet shows its
  name and „Очаквайте скоро“ in place of the button and is not a link (no link to an empty collection); it gets its
  button by itself with its first product. `sections/category-mosaic.liquid`, `section-category-mosaic.css` end.

## 2026-10-22 — category boxes arranged, with a line under each name **(owner)**
- Owner approved: tall boxes for Пръстени (left) and Вяра и закрила (right, in place of Гривни, which is empty);
  Обеци / Гривни, Висулки / Комплекти, Камъни / Зодии in the squares; Аксесоари stays phone-only. A short line under
  each name, as moonmagic's: За всеки ден и за специалния повод; Фини акценти, които се носят цял ден; Малки бижута с
  голямо значение; Кръстове и символи на вярата; Всеки камък има своето значение; Деликатни гривни за всеки ден;
  Бижута, създадени да се носят заедно; Бижу с вашия знак (`templates/index.json`, editable in the theme editor).

## 2026-10-22 — bigger category boxes, edge to edge **(owner)**
- Owner: the boxes of „Разгледайте по категория“ bigger, as moonmagic's (measured: an edge-to-edge band, 12px gaps,
  347px squares in four columns). Ours on computers: the same edge-to-edge band and 12px gaps; five columns for eight
  categories give about 275px squares at 1440px (249px before). `section-category-mosaic.css` „Bigger boxes“.
  Then (owner: too big and too close to the screen's edges): 32px from each edge, about 262px squares.

## 2026-10-22 — „Разгледайте по категория“: the menu's categories **(owner)**
- Owner: the categories from Пръстени on, Аксесоари only on phones; on computers two more boxes, one above the other.
  Computers: eight tiles in five columns (`section-category-mosaic.css`, :has 7th tile): Пръстени (tall), Обеци /
  Комплекти, Висулки / Камъни, Гривни (tall), Зодии / Вяра и закрила; Диаманти became Камъни (its parent). Phones: the
  same in the slider plus Аксесоари (a ninth block, shown only there; max_blocks 9).
- A tile whose collection has no products is shown on computers but is not a link, and is left out of the phone
  slider, until the collection has a product (no link to an empty collection; checked live, nothing to update).

## 2026-10-22 — phones: tap the photo to open; tinted ring on the chosen colour **(owner)**
- Owner: on a phone a tap on a card's photo should open the piece. In the product rows the second photo appeared on
  :hover, which a phone applies to the first tap (since 2026-10-06), so the first tap only swapped the photo. The
  preview now needs a hovering pointer (`@media (hover: none)` keeps it hidden); a tap opens the product.
- Owner: the chosen colour circle's ring should have colour, as moonmagic's: their outer disc is filled
  rgba(208,205,205,0.28) inside the #C1C1C6 ring. Ours: a 4px #F2F1F1 halo inside the 1px #C1C1C6 ring.

## 2026-10-22 — trust row cards filled **(owner)**
- Owner: the three cards under the hero (Наложен платеж, Доставка с Еконт и Спиди, Гравиране и грижа) looked empty;
  "make it look cool". Each card now has a soft ruby wash (#FDF3F4 → #F8E1E5) inside its ruby outline, the icon in a
  solid ruby circle in white, and lifts 3px with a soft ruby shadow on hover on computers (none with reduced motion).
  Text stays ruby. `section-icon-benefits.css` „Filled cards“. Way back: delete that block.
- Owner: the same lift on phones while swiping. `benefits-slider.js` marks the card in view (.is-current, the one
  whose dot is filled); it rises 3px with the ruby shadow; the row has 0.6rem above and 2rem below so the lift and the
  shadow are not cut off. None with reduced motion.
- Owner: on computers the cards lift by themselves, one at a time, every 4 seconds, back and forth (1, 2, 3, 2, 1 …),
  as if hovered (.is-lifted, `benefits-slider.js`); pointing at the row pauses it; not on phones (the card in view
  lifts), not with reduced motion, not while the row is off screen.
- Owner: phones move the same way: every 4 seconds the row slides to the next card, back and forth (1, 2, 3, 2, 1 …),
  and the card in view lifts; a touch pauses it for 8 seconds; none with reduced motion or off screen.

## 2026-10-22 — the chosen colour circle as moonmagic **(owner)**
- Owner: the ring that appears round a colour circle on hover should look like moonmagic's. Theirs (measured): a 1px
  light grey ring #C1C1C6, 6px clear of a 22px picture. Ours: the same ring 4px clear of our 18/20px circle, in place
  of the tight dark double ring; circles 1.4rem apart (crown.css „Colour circles: the chosen one as moonmagic“).

## 2026-10-22 — sharper colour circles **(owner)**
- Owner: the colour circles looked low quality. `snippets/swatch.liquid` asked Shopify for a 50px-wide picture (shorter
  still for a wide one), enlarged on 2-3x screens; now a 160px square cut around the focal point. Checked in code only:
  the preview link had expired. Way back: `width: 50` in that line.

## 2026-10-21 — search like moonmagic, with a first view **(owner)**
- Owner: the search „like theirs“ (moonmagic.com, measured at 1440px and 375px: the page dimmed 46%, a white sheet from
  the top, icon + a 30px underlined input across the width + „CLEAR | ✕“, then „Popular searches“ left and the
  products as full cards, four in a row; phones two). Ours (`snippets/header-search.liquid`, `assets/cj-search.css`):
  the same sheet in Jost normal letters, „Изчисти“ and the cross; results (`sections/predictive-search.liquid`,
  rewritten) show Shopify's suggestions and „Популярни търсения“ left, the site's own product cards right (up to
  eight: `predictive-search.js` asks for 8), „Вижте всички резултати за „…““ under them, a sentence when nothing is
  found. Dawn's details-modal and predictive-search elements stay (Esc, arrows, live region).
- Owner: "add all the products" to the popular searches and show something before typing ("don't keep it like
  theirs"). „Популярни търсения“ is built from the header menu: every collection it links to that has products
  (`snippets/cj-search-popular.liquid`). Before typing the panel shows those and the bestsellers (the homepage
  row's collection „all“, first 8) as cards: `sections/cj-search-start.liquid`, fetched on first open by
  `assets/cj-search.js`, so pages do not carry the cards. Way back: revert this entry's commit.

## 2026-10-21 — collection heading picture above the text on phones **(owner)**
- Owner: on a phone the heading text covered the whole picture. Under 750px a collection's heading picture is now a
  full-width 4:3 band above the text, no veil, and the name, meaning, description and qualities sit under it on white
  in their usual colours (crown.css „Collection heading picture on phones“). Computers unchanged (picture behind the
  words). Way back: delete that block.

## 2026-10-21 — no „Начало › …“ trail on collection pages **(owner)**
- Owner: remove „Начало › Циркони“ above a collection's title, for more room for the title and text and for a heading
  picture. Removed from `sections/main-collection-banner.liquid` (all collection pages); the title now starts at the
  banner's top padding (its 1.2rem top margin under the trail is 0). Product pages keep their trail. Way back: the
  render line in the banner (since 2026-10-05).

## 2026-10-21 — the shop name in Bodoni Moda **(owner)**
- Owner, an hour after Cinzel: Bodoni Moda (option 4 of the logo comparison) with "a little bit more space between
  the text": 500, 0.18em tracking (the comparison showed 0.12em). Self-hosted `assets/font-bodoni-moda-latin.woff2`
  (15 KB, Google Fonts, SIL OFL, Latin only), preloaded; `font-cinzel-latin.woff2` removed. Way back: the font-family
  line in crown.css „The shop name“.

## 2026-10-21 — the shop name in Cinzel **(owner)**
- Owner chose option 3 of the logo comparison (https://claude.ai/artifact/HLYsi2wciKSRFpQyyqEAiC): Cinzel, classic Roman
  capitals like a hallmark. Self-hosted (`assets/font-cinzel-latin.woff2`, 15 KB, Google Fonts, SIL OFL; Latin only,
  the name is Latin) and preloaded in `snippets/theme-fonts.liquid`; crown.css sets it on the header name at 500 with
  0.14em tracking (Jost 0.22em for an hour before, Prata until today). Way back: the font-family line in crown.css
  „The shop name“.

## 2026-10-21 — headings in „Само Jost“ (normal letters) **(owner)**
- Owner, later the same day: "make every heading in Само Jost" (option Б of the comparison: Jost 500, normal letters).
  The forced capitals, 0.06em tracking and --font-heading-scale 0.88 of the entry below are removed; every heading
  keeps the case its section gives it (sentence case for titles and names, spaced capitals only for small labels such
  as the trust row and the footer columns), Jost 500, no stroke. The shop name stays in Jost capitals (its own rule).
  Way back to the capitals: restore that rule from the entry below (commit 90917fa3).

## 2026-10-21 — all headings and names in Jost capitals („moonmagic Jost“) **(owner)**
- Owner, after a four-way font comparison (artifact https://claude.ai/artifact/HLYsi2wciKSRFpQyyqEAiC): Prata is "ugly";
  every heading and name in option В, Jost 500 in capitals with 0.06em tracking — section titles, collection titles,
  zodiac names, workshop steps, product names (product page, rows, cart), the product page drop-downs and everything
  like them; the italic meanings stay Jost Italic in normal letters. Done centrally: the heading font in
  `snippets/theme-fonts.liquid` is Jost 500 (was Prata 400, since 2026-10-04 direction C), and crown.css „Headings in
  Jost capitals“ adds the capitals and tracking with !important over the sections' Prata-era `text-transform: none`,
  removes the Prata stroke, sets --font-heading-scale 0.88. Kept: the shop name in the header in Prata (logo) — then the same day the owner asked for it in Jost too (500,
  its own 0.22em tracking; Prata no longer preloaded);
  small text in heading tags (top bar, filter count, captions, cart total label); the empty-filter sentence. The phone
  menu's category words take the desktop panel's Jost 400, no stroke. Way back: delete those blocks and set Prata 400
  in theme-fonts.liquid.

## 2026-10-21 — stone collection pages: meaning beside the name, text under it **(owner)**
- Owner: like moonmagic.com's Moonstone page („MOONSTONE“ *Intuition* and a short paragraph), with the owner's own
  text pasted in Shopify. A stone collection's title now carries its meaning beside it in italic, in the stone's colour
  (диаманти/циркони #5F7689, сапфири #2B4C9B, рубини #A8243B, изумруди #1F7A4D, перли #8F7A5E; white over a heading
  picture), from `snippets/cj-menu-stone.liquid` part „hero“. The text is the collection's Description in Shopify admin
  (already shown by the banner); styled 1.7rem / 1.6, at most 66rem, bold kept (crown.css „Stone collections: meaning
  beside the name“). Not done: moonmagic's stone picture on the right.
- Owner: the three qualities as moonmagic's, written by the owner as a bulleted list under the text in the Description:
  small capitals after a dot in the stone's colour; right of the paragraph from 990px, under it on phones (crown.css
  „Stone collections: the three qualities“; the stone colour now sits on the whole heading, part „colour“). The owner typed the qualities as lines starting with „•“ on all six stones; the banner
  turns such lines into the list itself (`sections/main-collection-banner.liquid`), so either way works.

## 2026-10-21 — stone meanings: name over meaning, also in the menu **(owner)**
- Owner: in „Всеки камък има значение“ the small word above the name was unclear; like moonmagic.com („MOONSTONE“ /
  *Intuition*) the name now comes first in bold capitals and the meaning under it in italic
  (`sections/stone-meanings.liquid`, `section-stone-meanings.css` end). New meanings, the owner's OK: Диамант *Вечна
  любов*, Сапфир *Мъдрост и вярност*, Рубин *Страст и любов*, Изумруд *Надежда*, Перла *Чистота и нежност*, Циркон
  *Яснота и блясък* (were Завинаги, Дълбочина, Страст, Рядкост, Класика, Блясък; `templates/index.json`).
- The same meanings in italic under each stone in the desktop panel and the phone drawer, as moonmagic's menu
  (`snippets/cj-menu-stone.liquid` part „meaning“; crown.css „Menu stones: the meaning under the name“). The words
  live in two places (the template and the snippet): change both together.

## 2026-10-21 — menu stone pictures sharp on phones **(owner)**
- Owner: the stone pictures looked blurry on a phone. `image_tag` had offered only a 30px file for the 30px spot; now 60,
  90 and 120px with `sizes: 30px`, so 2× and 3× screens load a sharp one (`snippets/cj-menu-stone.liquid`). Same
  pictures, same size on screen.

## 2026-10-21 — menus: stone pictures and a pink hover on sub-links **(owner)**
- Owner: stone pictures in the menu like moonmagic's „By Gemstones“ (a 30px round stone before the name, 8px gap,
  measured there at 1440px), on the desktop panel and the phone drawer. New `snippets/cj-menu-stone.liquid` finds the
  homepage stone tiles' own pictures in Shopify Files by collection (диаманти, сапфири, рубини, изумруди, перли,
  циркони); other links get none.
- Owner: sub-links turn pink on hover, underlined in pink and 5% bolder, as moonmagic's (theirs `#E6BAB9`); ours rose
  gold `#B76E79`, the navigation trail's pink, stroke 0.01em, on desktop and phone (replaces the 0.035em hover stroke
  of the desktop sub-links). crown.css „Menu sub-links: stone pictures and the pink hover“. Way back: delete that block
  and the cj-menu-stone renders.

## 2026-10-20 — phone menu: sub-menu header like moonmagic; social box back **(owner)**
- Owner: the opened category's back button should be like moonmagic.com's. Measured there (375px): 47px row, the name
  centred, uppercase, 15px, weight 500, letter-spacing 1.4px, a thin „‹“ at the left. Ours now the same on Jost and our
  ink, the chevron at the 3rem link column (`snippets/header-drawer.liquid` chevron instead of Dawn's ←; crown.css
  „Phone menu: sub-menu header as on moonmagic.com“).
- Owner: the box behind the flag and the Facebook/Instagram icons is back, in the colour it had on the greige drawer
  (#EFEDE9); earlier today it had been made transparent with the white drawer. Way back: delete that crown.css block.

## 2026-10-20 — phone menu in the desktop menu's colours **(owner)**
- Owner: the opened menu should look the same on a phone as on a computer. The phone drawer moves from scheme-6 greige
  `#F5F3EF` to scheme-1 white (`header-group.json` `menu_color_scheme`), loses the tinted strip under its links, its quiet
  links take the desktop's 0.85 ink and its dim layer the desktop's black at 50% (crown.css „Phone menu drawer: the
  same colours“). Way back: delete that block and set `menu_color_scheme` to scheme-6.

## 2026-10-20 — menu panel: no automatic „Всички …“ line **(owner)**
- Owner: the desktop menu panel showed its own „Всички пръстени“ above the sub-collections, doubling the link the owner
  manages in Shopify Navigation. Removed from `snippets/cj-desktop-menu.liquid`; the right column now lists exactly the
  Navigation's links. The label under the menu picture (header „Mega menu image panel“ blocks) is unchanged. Way back:
  revert this entry's commit.

## 2026-10-20 — card hover photo follows the chosen metal **(owner)**
- Owner: on a card, picking the rose circle and then hovering showed the yellow hand photo. The second photo is now the
  first free (not variant-linked) photo whose alt text names the metal of the shown variant, and each swatch carries its
  own metal's second photo (`snippets/card-product.liquid`, `assets/card-swatches.js`). Free photos marked with another
  metal are never the second photo; products without such alt texts work as before. Way back: revert this entry's commit.

## 2026-10-19 — ring C has no rhodium **(owner)**
- Owner: ring C („Пръстен с камъчета“) is made without rhodium; remove it with the free edit and keep the hand photo
  already made. New `photography/rhodium-off.cjs` turns the white setting round each stone into the photo's own gold
  (stones and everything else unchanged); ring C's main photo and hand photo redone in every metal. Its piece sheet no
  longer asks for white cups (the 2026-10-14 "rhodium clearly seen" rule stays for pieces that have rhodium). Rhodium
  versions kept in ring C's `чернови`. Lesson 41. Free.
- Ring E: the two edits to make the grooved arm two waves instead of three did not work (6 credits); not used.

## 2026-10-18 — one background for every product photo **(owner)**
- Owner saw "a square behind" some crosses and backgrounds not matching the rings. `photography/bg-even.cjs` v2:
  every main photo (rings B–E in every metal, all crosses) now has ring A's background (251, 251, 253) edge to edge,
  with the soft shadow kept and no rectangle round the piece; ring A unchanged. Lesson 40. Previous ring files in
  each ring's `чернови/преди общия фон 2026-10-18`. Hand photos (linen) not touched.

## 2026-10-16 — a new hand for the hand photos, from ring B on **(owner)**
- Owner: a lot more feminine hand, a visible but not long manicure, the ring smaller and elegant, zoomed out so the
  whole hand and all five nails show; then: the ring smaller still, white nails that do not catch the eye, the zircon
  crystal clear like a diamond, a hand model's hand. Ring A keeps its own hand photo.
- Ring E's new hand photo approved ("i like it"); the same hand without a ring is now the hand reference
  (Higgsfield job 4223debe): rings B and D remade on it and kept; ring C left for now (the model draws two beads
  between its stones, it has three). Old hand photos kept in each ring's `чернови/стара ръка`. Prompt and rules:
  `photography/prompts/03-yellow-hand.md`, CLAUDE.md „Product photo standard“.
- Owner: white and rose on the hand with the free colour change too. Rings E, B and D now have the hand photo in
  every metal (silver = white), made from the yellow with `metal-swap.cjs --hand --hue --relative` (lesson 39).
  Ring B's old-hand white, rose and silver hand photos moved to its `чернови/стара ръка`.

## 2026-10-14 — five photos per piece; photo budget **(owner)**
- Budget per piece set by the owner: about 18 credits, finals at 4k, then five photos instead of nine: yellow gold
  standing, lying flat and on the hand; white and rose gold standing only; silver = the white photo. About 11.5
  credits (Nano Banana 2.1 4k for yellow, GPT Image 2.5 medium 4k for the metal swaps; tested at 2k on ring C).
  CLAUDE.md „Product photo standard“ and photography/README.md.
- Product page: when white or rose gold is chosen, the gallery shows only that metal's photo and the material card
  (owner's choice; this is what snippets/cj-metal-photo.liquid already does from each photo's alt text). No code
  change. Rings A, B and C keep their full nine-photo sets.

## 2026-10-13 — hero on phones: words and button on the photograph **(owner)**
- Owner: "a button and the text on the picture and remove the thing under the picture, maybe make it bigger" (phone).
  templates/index.json hero `show_text_below` true → false, so Dawn lays the words over the picture; the clay panel
  under it (since 2026-09-14, after moonmagic's stacked phone hero) is gone.
- crown.css „Hero on a phone“: the picture is 4:5 (375 × 469 at 375px; was a square plus the panel), cut from the
  lower part of the portrait (object-position 50% 100%) so the bell pendant sits just above the middle and the dark
  leather fills the bottom; words centred at the bottom in marble white over an espresso gradient from the bottom
  (on .banner__media::after, as Dawn hides .banner::before on phones); ruby square button 260px+ × 48px.
- Computers unchanged. Not yet checked on a preview: the preview link expired (asked the owner for a new one).
- Way back: delete the crown.css block and set show_text_below back to true.

## 2026-10-13 — ring C („Пръстен с камъчета“) photo set **(owner)**
- From raw photos 21–34 of 11 October (thin band, beads on the upper half, three small white stones in white-metal
  bezels, plain lower half). Folder `03 Пръстен с камъчета - номер предстои`, 4K sources in чернови/4K.
- Made by the new rules: piece created by Nano Banana 2.1 at half height, colour edits by Nano Banana 2 directly at 4K
  (no upscale step), every photo framed by photography/frame-photo.cjs (standing 81% high, lying flat 78% wide, hand
  not cropped). Yellow gold measured against ring A (212, 164, 116 vs 208, 165, 114), rose against ring A's rose.
- Took several corrections, recorded for next time: the first gold fix overshot to copper; white gold came out
  champagne twice and needed an explicit "every bead silver-white, no beige" edit; one lying-flat edit added a band and
  a white patch to the background; a rose edit given the standing photo as colour reference returned the standing
  ring instead of the lying-flat one (give colour edits only the photo being edited, describe the colour in words).
- Left as is (credits ran out, 2 left): faintly lighter rectangles in the lying-flat backgrounds, the white gold
  lying-flat beads very slightly warm.

## 2026-10-13 — ring B version 3; a fixed photo frame **(owner)**
- The owner liked ring B's first, uncropped Higgsfield pictures (the ring at about half the height looked fine; the
  cropped versions looked "fat"), but not their gold; wants ring A's gold every time, ring A's size, and a finer ring
  on the hand. Asked: size like ring A now (80.7% of the height); base = those two pictures.
- Version 3: the two pictures got a gold-only edit with ring A's main photo as the colour reference (ring unchanged,
  outline identical to 0.002); white (neutral, no reference) and rose (ring A's rose as reference) from them; the hand
  re-edited to a finer, real-sized ring with ring A's gold, white and rose from it. Then cropped by the new
  `photography/frame-photo.cjs` to ring A's frame (01: 80.9% high, centre 0.500/0.514; 02: 78.0% wide, centre
  0.500/0.508); hand photos cropped by hand to ring A's hand framing. Version 2 kept in чернови/версия 2 (от днес),
  4K sources in чернови/версия 3 - 4K, a sheet with ring A in чернови.
- The frame, the "generate small, crop to the frame" rule, the fine ring on the hand and "ring A's gold every time" are
  in CLAUDE.md („Product photo standard“) and photography/README.md; frame-photo.cjs is tracked (.gitignore).

## 2026-10-13 — white gold without the yellow cast; "never change the jewellery" **(owner)**
- The owner: "I did not say to change the jewelry"; written into CLAUDE.md („Product photo standard“) and
  photography/README.md: an edit changes only what was asked; the piece stays exactly as in the photo being edited.
- White gold looked yellowish on both rings (the owner sent ring B's and ring A's lying-flat white). Measured: blue
  13–20 below red on the metal in all white photos, ring A's included (the earlier note that ring A's white has a
  "warm champagne undertone" to be matched is withdrawn). All six white photos (both rings, 01–03) re-edited in
  Higgsfield with only the photo itself as reference: "change only the colour of the metal … clean, neutral, bright
  white, no yellow". After: blue within 2–5 of red; rings unchanged. Silver copies refreshed. The yellowish versions
  are in each ring's чернови/бяло злато с жълт оттенък.

## 2026-10-13 — product photo standard written down; ring B redone **(owner)**
- The owner: every photo must look like ring A („Пръстен с топчета“): background, colour, shadow. Written into
  CLAUDE.md („Product photo standard“, short) and photography/README.md („Product photos: the ring A standard“, with
  the exact Higgsfield prompts, measurements and checks).
- White gold: every ring must match ring A's white gold (owner). Ring B's lying-flat white had come out lighter and
  colder. From now on each metal is made with ring A's photo of that metal as the colour reference; ring A's white
  has a faint warm undertone the edits tend to lose.
- Ring B („Пръстен с гранулация“) redone in all nine photos with ring A as the only style source and its real design
  (7 balls, granules between, plain lower part) from the owner's raw photos. Old set kept in чернови/предишна
  версия; a side-by-side sheet with ring A in чернови. Lesson recorded: ring A's on-hand photo used as a colour
  reference leaked its beads into ring B's white on-hand; that one uses ring B's own white photo instead.
- Not uploaded to Shopify: the owner replaces the product photos in admin.

## 2026-10-13 — desktop menu: hovered and open category 10% bolder **(owner)**
- The open (clicked) category also 0.02em (was 0.035em), keeping its underline. Checked on the real preview at
  1440: Пръстени open, 0.35px stroke, underlined.
- Then "make it 10%": 0.02em, the same as „Меню“'s 10%. Supersedes the 5% below. Checked on the real preview at
  1440: hovering Обеци gives a 0.35px stroke.
- The category under the cursor gets a 0.01em stroke (about 5%; it had the open category's 0.035em). The open
  category, its underline and everything else in the panel are unchanged.
- Checked on the real preview at 1440: hovering Обеци gives a 0.175px stroke (17.5px text), the open Пръстени
  keeps 0.61px.

## 2026-10-13 — no focus outline on the question popup after a tap **(owner)**
- On an iPhone a box (the focus outline) appeared round „Затвори“ when the popup opened and round „Попитайте за
  това бижу“ after it closed: showModal() focuses the first button, and the script put focus back on the link.
  Now (sections/custom-request.liquid) a tap or click focuses the dialog itself (tabindex -1, no outline) and
  nothing is refocused on closing; opened from the keyboard (click detail 0) it behaves as before, for keyboard
  users. The browser restores focus to the opener just after the close event, so the release runs a tick later.
  Not changed: the size guide popup, which has its own script.
- Checked on the real preview: tapping the link focuses the dialog (no outline), Затвори leaves nothing focused;
  Enter on the link focuses Затвори and closing returns focus to the link.

## 2026-10-13 — material card in the zoom viewer **(owner)**
- The owner: the gallery shows four tiles but the opened viewer only three; the material card was missing. It was
  only ever rendered in the gallery. Now snippets/product-media-modal.liquid renders it as the viewer's last slide
  (`cj-material-card` with `modal: true`, data-media-id „cj-material-<key>“), the largest centred square the
  stage allows; the gallery tile is wrapped in a modal-opener so clicking it opens the viewer on the card. Metal
  changes swap it with the rest of the viewer's content (product-info.js).
- Its thumbnail had the video play mark (any slide that is not an <img> got it); assets/product-modal.js now
  leaves the card out of that. Checked on the real preview (Пръстен с топчета): 1440 four thumbnails, the card
  opens from its tile, 720px square, no play mark; 375 after choosing 14К бяло злато the viewer's last slide is the
  white gold card (rhodium line), full width, progress bar with four steps, no sideways scroll.

## 2026-10-13 — heart grows when a piece is saved **(owner)**
- Saving to „Любими“ (card hearts and the buy-box heart) makes the pressed heart grow to 1.35× and settle back in
  0.45s (assets/wishlist.js adds .cj-wish--pop; crown.css „Heart pop“). Removing does not animate; none with
  reduced motion. The header heart is unchanged.
- Checked on the real preview (375, collection page): saving adds the class and the heart animation runs 450ms,
  1.35× at its peak, back to 1×; removing does not pop. The pane was in the background, so the motion was
  stepped through by script rather than watched.

## 2026-10-13 — header always on screen; black bar only at the top **(owner)**
- Owner: on scrolling down and up only the white header shows; the black bar appears when back at the top. The
  bar is no longer sticky (scrolls away with the page); the header sticks at top 0 and no longer hides while
  scrolling down. Reverses 2026-09-15 (both bars slid away scrolling down, came back scrolling up). The bar's
  script now only measures --announcement-bar-height / --header-height. Way back: git history of crown.css
  „Sticky top bar and header“ and the script at the end of sections/announcement-bar.liquid.
- Checked on the real preview: 1440 header at top 0 at 800, 2500 and back up at 1500 (bar off screen), bar and
  header back at the top at 0; 375 the same, the menu drawer opens right under the header mid-page.

## 2026-10-13 — flag and menu links on phones; top bar every 4 seconds **(owner)**
- Top bar on phones and tablets: a 25 × 15 flag inside each message, just before the words, centred with them
  (large-up-hide; computers keep the one between the arrows and the message).
- The messages change every 4 seconds (header-group.json `change_slides_speed` 6 → 4).
- Phone menu drawer (snippets/header-drawer.liquid): „Вход / Регистрация“ gets the account icon; new „Магазин“
  with the map pin, to Google Maps in a new tab (as in the desktop panel; shown on tablets too); За нас /
  Контакти unchanged. The flag at the right end of the Facebook / Instagram row.
- Checked on the real preview: 375 and 320 flag before each message, centred, one line, bar 35px, data-speed 4;
  drawer icons 20px, Магазин opens a new tab, flag right edge on the links' gutter (345 at 375, 290 at 320), level
  with the social icons; no sideways scroll. 1440: only the flag between the arrows.

## 2026-10-13 — Bulgarian flag in the top bar **(owner)**
- A 20 × 12 flag after За нас / Контакти, inside the links' <nav> (sections/announcement-bar.liquid), so it stays
  at the far right whatever links are added. Computers only, like the links. Way back: delete crown.css „Top bar
  flag, 2026-10-13“ and the <svg>.
- Checked on the real preview: 1440 flag right of Контакти, its right edge on the page gutter, bar still 35px;
  375 hidden with the links, no sideways scroll. **(superseded the same day, next line)**
- Moved (owner: "a little bigger and put it on the left side of the text we are changing"): now 25 × 15, between
  the arrows and the rotating message (flex order 3; the message 4). The links on the right are back as before.
  Checked on the real preview: 1440 arrows, flag (x 122–147, centred in the 35px bar), then the message; nothing
  after Контакти. 375 flag hidden, messages one line, no sideways scroll.

## 2026-10-13 — shop name in the header black **(owner)**
- "make the logo black": the header's shop name (text since the owner removed the logo picture) is `#000`
  instead of Dawn's link ink, espresso at 75%. Way back: delete crown.css „Shop name in the header, 2026-10-13“.

## 2026-10-13 — Магазин to Google Maps; black top bar **(owner)**
- „Магазин“ in the desktop menu opens Google Maps in a new tab (the contact page's „Как да стигнете“ link) instead
  of the contact page.
- Top bar: background black `#000` (was scheme-3 espresso; the 2026-09-13 note "not the reference's #000" is
  reversed), messages 11px → 12.5px, arrows bolder (0.5 stroke on the caret's outline, 7.5px tall instead of 6px).
  Only the bar changes; scheme-3 elsewhere stays. Way back: delete crown.css „Top bar, 2026-10-13“.
- Checked on the real preview: 1440 black bar 35px, 12.5px messages, arrows 0.5 stroke, Магазин → Google Maps in a
  new tab; 375 and 320 each message on one line, bar 35px, no sideways scroll (arrows hidden on phones as before).

## 2026-10-13 — desktop menu panel, fourth pass **(owner)**
- „Магазин“ with a map-pin icon (assets/icon-map-pin.svg) after Вход, as Swarovski's „Stores“; it goes to the
  contact page, which has the shop's address, hours and directions.
- За нас / Контакти back to the same ink as Любими and Вход (the lighter ink of the second pass undone).
- The dimmed page behind the panel is black at 50% (was espresso at 35%). Read "the thing we put over the
  navigation" as this layer: the top bar is already espresso, which the owner calls black.
- Categories and sub-collections 16px → 17.5px, arrows 8px → 9.5px („don't overdo it“).
- Checked on the real preview at 1440: Магазин (pin icon, /pages/contact) between Вход and За нас; all five links
  in the same ink; dim layer black 50%; categories 17.5px.

## 2026-10-13 — desktop menu panel, third pass: one column until a category opens **(owner)**
- The owner sent swarovski.com's closed and open menu: closed, only the categories column shows (461px there);
  a click slides a second column of the same width out beside it. Ours now does the same: 46rem closed, 92rem
  (at most 100vw − 8rem) with a category open. The panel keeps its full width and is clipped with clip-path, so
  the columns never reflow while moving and the hidden half takes no clicks (the dimmed page there still closes).
- Each time the panel opens, every category is closed again (before, the last one stayed open).
- The line above „България“ runs edge to edge of the column, as on Swarovski.
- Checked on the real preview at 1440: closed 460px with the page dimmed beside it (a click there closes); Пръстени
  opens the second column (920px in all), a second click slides it back; closing and reopening starts with all
  categories closed.
- Way back: delete crown.css „third pass“ and the `has-sub` lines in assets/cj-desktop-menu.js.

## 2026-10-13 — desktop menu panel, second pass **(owner)**
- Button: the three burger lines are equal (26 × 2px, 18px tall overall), „Меню“ 17px with a 0.02em stroke (~10%
  bolder; 0.04em on hover).
- Every category starts closed; a click opens its sub-collections, a second click closes them. Hover no longer
  opens anything. The open category is bold and underlined (1px line, 5px below). Supersedes „hovered or chosen one
  a touch bolder“ below.
- За нас / Контакти line up with Любими and Вход (under the icons, not the text) and use a lighter ink (60% of the
  text colour).
- Under them a line, then „България“ on the left and a small Bulgarian flag (inline SVG) on the right, as on
  swarovski.com. Written in Bulgarian; the owner wrote "Bulgaria".
- Checked on the real preview at 1440: nothing open at first; Пръстени opens on click, underlined and bolder;
  country row at the foot of the left column, flag inside it. Phones unchanged (component hidden below 990px).

## 2026-10-13 — desktop „☰ Меню“ panel after swarovski.com **(owner)**
- From 990px the row of category names is hidden and a „☰ Меню“ button opens a white panel from the left over a
  dimmed page (snippets/cj-desktop-menu.liquid, assets/cj-desktop-menu.js, crown.css „Desktop menu panel“; rendered
  in sections/header.liquid after the old menu, which is still printed but hidden). Left column: the header menu's
  top-level items (› where they have children; the hovered or chosen one a touch bolder), and at its foot Любими,
  Вход / Регистрация (Моят профил when signed in) and the top-bar links. Right column: „Всички …“, the children
  (grandchildren under each, smaller), a line, and a picture: the header's „Mega menu image panel“ block for that
  item, or the collection's own picture when the block has none (Пръстени shows its marble), label in bold under it.
  ✕, a click on the dimmed page or Esc closes; focus returns to the button; Tab stays inside while open. Panel
  960px wide at 1440 (min(96rem, 100vw − 8rem)), moved to <body> by the script so the sticky header cannot clip it.
- The owner changed the header in the theme editor the same morning (commits 11203695 / b44f2f8c): logo picture
  removed (the shop name prints as text) and logo position `middle-center`. Kept as the owner set it; the button
  takes the left slot the category row had (with the logo on the left it would go before the logo).
- Dawn hides empty divs (`div:empty`), so the dim layer is shown explicitly.
- Phones and tablets unchanged (menu drawer).
- Checked on the real preview at 1440: button left, name centred, icons right; panel opens with Пръстени (Всички
  пръстени, Дамкси, Мъжки, marble picture), hovering Гривни shows Гривни с циркони; Esc closes and focus returns;
  page scroll locked only while open. 375: drawer as before, no sideways scroll.
- Noticed, not changed (admin data): the menu item „Дамкси“ (should read „Дамски“).

---

## 2026-10-12 (late) — „Попитайте за това бижу“ back; social band above the reviews; small fixes **(owner)**
- The owner meant to remove the phone link and the „Запитване“ band, not „Попитайте за това бижу“: the link is back
  (block `phone_order` with the phone number empty, so only the question link prints) and opens the same popup
  form as before (name, email, phone optional, question, send). The enquiry section is back in product.json with
  its `popup` layout; its band is hidden by CSS (`#zapitvane .custom-request--popup`, crown.css), so it takes no
  room. A first attempt with a new `popup_only` layout in sections/custom-request.liquid was never taken by
  Shopify (the page kept the old section code for several minutes, so the form showed as an open band); the
  section file was restored to its earlier version.
- The question popup (and the size guide, same dialog): `overflow-x: hidden`, the close cross reached 2px past
  the box and gave it a sideways scrollbar.
- Heart on „Добави в количката“: 24px (was 20; moonmagic 20).
- Product page order: „Още от нашите бижута“ now above „Отзиви от клиенти“ (social_band before the Judge.me apps
  section).
- „Може да ви хареса“ and (owner, same evening) „Наскоро разгледани“ on Любими: names not underlined on hover.
- Question popup close (owner: „Затвори“ looked cut at the edge; make it like the photo zoom's): the popup reuses
  the size guide's dialog, whose close is a 44px square for a cross alone, so the word pushed the cross past the
  edge. Now „ЗАТВОРИ“ (13px capitals) and a thin 28px-line cross as in the zoom, 18px in from the box's edge, title
  kept clear (crown.css „Close in the question popup“). Size guide unchanged. Checked at 1440 and 375.
- Space around „Попитайте за това бижу“ about a quarter less (owner: "don't overdo it"): visible gap from the
  button to the text 39 → 29px (the add-to-cart form's 25px bottom margin is 15px when the link follows it) and
  from the text to the line under it 34 → 24px; the link keeps its 44px tap area. Checked at 1440 and 375.
- Card hearts (top-right of a product card) on computers only on „Любими“ (owner): from 990px collection pages
  show none; phones and tablets keep them everywhere. Saving on a computer: the heart on „Добави в количката“.
  Checked: 1440 collection 0 of 5 hearts, Любими 1 of 1; 375 collection 5 of 5.
- Checked on the real preview at 1440: band 0px, link opens the popup with all fields and no scrollbar; order
  social band 1008 → reviews 1340 → Може да ви хареса 1579; hover on „Висулка плочка“ no underline; heart 24px.

---

## 2026-10-12 — heart on „Добави в количката“; white gold card; no phone order or Запитване on the product page **(owner)**
- Heart (as on moonmagic.com, measured: a 54px square at the right end of their black „ADD TO BAG“, 20px white
  outline heart, label still centred): a separate `.cj-wish--buy` button laid over the right end of our add button
  (snippets/buy-buttons.liquid, `.cj-buy-row`), so a tap saves to „Любими“ (assets/wishlist.js) and never adds to
  the cart. White on black; dark when the button turns pink on hover, and it lifts with it; filled when saved.
  44px tap square under 360px, where the label reaches 257px of 320. crown.css „Heart on the add-to-cart button“.
- White gold material card: „С родиево покритие за по‑силен блясък“ now replaces „Създадено да запазва блясъка си“
  (three points on every card).
- Product page (product.json): the „Поръчайте по телефон“ / „Попитайте за това бижу“ block (`phone_order`) and the
  „Запитване — Имате въпрос за това бижу?“ section (`enquiry`, custom-request) removed. Way back: both from git
  history of templates/product.json.
- Checked on the real preview: 1440 (heart 54×54 in the 54px button, click saved the piece, cart stayed 0, header
  heart filled; hover: heart dark and lifted 2.5px with the button), 375 (label ends 285, heart from 306), 320
  (label 257, heart from 261); no phone order, no Запитване; white card text read from the server.

---

## 2026-10-12 — material card in the product gallery **(owner, after moonmagic.com's material slide)**
- The last gallery tile is a card for the selected metal (`snippets/cj-material-card.liquid`, rendered at the end
  of `product-media-gallery.liquid`, not in the quick-add view). Picture: polished metal made in Higgsfield with no
  text (`assets/cj-material-yellow|white|rose.jpg`, 1600px, ~155 KB; originals in the owner's photo folder
  „00 Карти за материали“); words drawn by the theme (CLAUDE.md: nothing burned into a photograph; Bulgarian exact).
- Wording (owner; white gold changed the same day, entry above): „Първокласно качество“ / „Жълто злато“ (etc.) / • 14К … злато, проба 585 • Създадено да запазва
  блясъка си • Прецизна изработка • (white only) С родиево покритие за по‑силен блясък / „Изработка, на която можете
  да разчитате.“ New fact in CLAUDE.md: white gold is rhodium plated as the last step.
- Metal from the selected variant's metal/material option (else any option naming „бяло / розово / жълто злато“);
  no gold value, no card. Its own `data-media-id` per metal, so Dawn swaps it with the photos on a variant change.
- Layout: eyebrow and Prata title top left; points and closing line in one right-hand column (the line always
  follows the last point); sizes in `cqw`, so the card scales with its tile. crown.css „Material card“.
- Checked on the real preview: 1440 (417px tile, 13.8px points, white card follows the white choice with its four
  points), 375 (12.4px, 27px between points and line, no overflow), 320 (10.6px, fits).
- Known: on „Пръстен с топчета“ only size 52 has variant photos, so on other sizes Dawn does not update the gallery
  when the metal changes (owner to link the main photos per colour group in Shopify admin).

---

## 2026-10-12 — product page shows only the chosen metal's photos **(owner)**
- Shopify ties one photo to a variant; the other photos of a metal are now marked by **alt text** in Shopify admin,
  written exactly as an option value of the product („жълто злато“, „бяло злато“, „розово злато“, or the material
  „14К …“; case does not matter). `snippets/cj-metal-photo.liquid` prints "hide" for a photo whose alt text is one
  of the product's option values that the selected variant does not have; the gallery
  (`product-media-gallery.liquid`) and the zoom window (`product-media-modal.liquid`) skip it. Dawn's
  product-info.js already adds and removes gallery photos from the server's HTML on every variant change, and
  gallery-dots.js recounts the dots, so no script changed. Photos with no alt text or other text show for everyone.
- Local test (liquidjs, sample variants): no alt / other text → shown; the selected colour → shown; another metal →
  hidden. Real preview: no errors, „Пръстен с топчета“ unchanged (7 photos) until the alt texts are added.
- Not changed: product cards (their hover/swipe photo is still the first photo tied to no variant).

---

## 2026-10-12 (later) — product card names and prices; tighter phone grid **(owner)**
- Every product card (homepage rows such as „Най-продавани“, collection pages, Любими): names smaller — 17px from
  750px (were 20), 15px on phones (were 17), 14px below 360px (were 16) — and never underlined on hover (Dawn's
  `.underline-links-hover`); regular prices black (were the ink at 75%); sale prices keep their ruby. crown.css
  „Product cards, third pass“.
- Phones, collection pages: gap between the two photos 7 → 4px, screen edges 10 → 8px; photos 174 → 177.5px at 375,
  146.5 → 150px at 320 (crown.css „Fourth pass“).
- Checked on the real preview: 1440 (Най-продавани names 17px, price black, no underline on hover) and 375 / 320
  (row and grid names 15 / 14px, price black, grid 8..185.5 and 189.5..367, no sideways scroll).

---

## 2026-10-12 — trail links in rose gold; Може да ви хареса as a Наскоро разгледани row; Наскоро разгледани on Любими; moonmagic phone grid **(owner)**
- Navigation trail (Начало › Пръстени): links in rose gold `#B76E79` (the review stars' colour, chosen by the owner
  over the pale `#E6BAB9` and a deeper `#A85F6B`), never underlined, hover `#9A5561`; keyboard outline kept; the
  current page and › in ink; white over a collection heading picture. crown.css „Trail links in rose gold“.
- Product page: „Наскоро разгледани“ removed (product.json); it now sits under the saved pieces on „Любими“
  (collection.wishlist.json; on a page without a product it shows the list and records nothing). The product page keeps
  the section with the new „Show the row“ switch off (`show_row: false`, `data-record-only`): it remembers the piece and
  shows nothing. Checked: opening Висулка плочка added it, no row on the product page, Любими listed both. Way back:
  switch „Show the row“ on in product.json.
- „Може да ви хареса“ **(owner: "the same design and sizes like Наскоро разгледани")**: a new section,
  `sections/cj-may-like.liquid`, in Наскоро разгледани's own design and CSS (heading, arrows top right only when the
  row overflows, square photos with the name, hover second photo; 390px cards three across at 1440, 269px at 375).
  Products from „Всички“ (up to 8, never the one open), drawn by Liquid; recently-viewed.js gets a `data-static` mode
  (arrows only, nothing recorded). No price or colour circles now, as in Наскоро разгледани. Replaces Dawn's
  featured-collection row in product.json (earlier the same day it had only been given desktop arrows). Way back: the
  `related-products` featured-collection entry from git history.
- Phones, collection pages (and „Любими“) **(owner: "match the size and the form of moonmagic")**: moonmagic.com
  measured at 375 — square 173.9px frames, 10px margins, 7px gap, photos filling the frame (cover), names 10px in.
  Ours now the same (174px; 146.5px at 320). This reverses „the whole piece always visible“ (2026-10-05) on phone
  collection pages: a photo that is not square loses a little top and bottom. Earlier the same day: edge to edge, 4px
  gap, contain (185.5px). crown.css „Fourth pass“; way back: delete that block.
- Trail links on computers: on hover a hairline outline (0.012em, the site's lightest step) makes them a touch bolder
  **(owner: "bold by 5%")**; words do not shift.
- Checked on the real preview: 1440 (trail colour, no underline, hover outline 0.144px and deeper rose; Може да ви
  хареса 390px cards, arrow scrolls one card and disables at the end, photos 533px; Любими shows Наскоро разгледани)
  and 375 / 320 (Може да ви хареса 269px cards with arrows; grid 174 / 146.5px at 10..184 and 191..365, cover, no
  sideways scroll; gallery 375px as before; trail white on the Пръстени picture).

---

## 2026-10-11 — sharper product photos on cards and the phone gallery **(owner: "a little bit blurry")**
- Cards: Dawn's empty 3D transform on `.card__inner.gradient` (component-card.css, `perspective(0)`, only for
  gradient card backgrounds, which ours lack) is removed in crown.css; `isolation: isolate` keeps the stacking
  context, so hearts, dots and the hover fade are unchanged (checked). Way back: delete that crown.css block.
- Cards: `sizes` on photo 1 and Dawn's second image now describe our grid (three columns ≥990px, two below) instead
  of Dawn's four. Before, the browser fetched a 360px photo for a 415px frame (filters closed, 1440) and stretched it;
  now 533px. Phones at 2x: 533px for a 172px frame.
- Product gallery on phones: the photo is full width (375px at 375), but `sizes` said 100vw − 4rem; now 100vw.
- Checked on the real preview at 1440 and 375 (cards, hover fade, swipe dots, no sideways scroll; product page).
- Product photos themselves (outside the repo): the first ring's photos are made in
  `Pictures\PicturesForWebFaceInstagram` (owner's folder); metal colours matched to moonmagic.com, neutral floor shadow.

---

## 2026-10-07 — collection heading picture a fifth taller; on every collection **(owner)**
- With a picture the area is about 20% taller, the extra split above the trail and under the name:
  - phones 117 → 140px (32px above the trail, 29px under the name);
  - computers 144 → 173px (42 / 39px).
  The filters still start right under it (gap 0). Without a picture the plain area keeps its old height.
- Every collection page uses the same section, so each shows its own image and name. „Всички бижута“
  (/collections/all) is Shopify's built-in all-products list with no image or title of its own; its picture and an
  optional heading now come from the section's settings (theme editor → collection page → „Всички бижута“). Empty
  heading = Shopify's name, „Продукти“.
- **Checked with a real collection image** (the owner added one to „Пръстени“: a 1440 × 540 marble picture): 375 and
  320 → 140px, 32/29, filters directly below, no sideways scroll; 1440 → 173px, 42/39, filters directly below.
- **Real fallback**: „Всички бижута“, „Обеци“, „Гривни“ and „Висулки“ have no image, so they show the plain area at
  its old height, with no broken image (checked on the preview). No simulated image was used this time.

---

## 2026-10-07 — smaller phone menu names; compact desktop filters; collection heading picture **(owner)**
1. **Phone menu**: the collection names 24 → 20.4px (−15%), still Prata 400; rows 53 → 49px (tap areas above
   44px). „Вход / Регистрация“, submenus and desktop unchanged.
2. **Desktop filters, more compact**:
   - bar 72 → 56px, „Скрий филтрите“ / „Сортиране“ 15 → 13px;
   - filter rows 79 → 56px (44px while open), headings 15 → 13px;
   - sort panel rows 30 → 26px, 12px text;
   - option rows 40 → 34px;
   - price line 24px, slider track 22px, fields 13px;
   - chips 32 → 28px, 12px; count and „Изчисти всички“ 12px.
   The sidebar width and grid padding are unchanged. Checked at 1440: cards 308.4px with 308.4 × 308.4 frames,
   open and closed, gliding 377 → 199; price filter and sorting work. Phones unchanged.
3. **Collection heading picture**:
   - Source, per collection: the `custom.heading_image` metafield if the shop defines it, else the collection's own
     image (admin → collection → Image). With neither, the plain area stays, with no broken image.
   - Fit: cover, around the focal point, with a soft espresso veil and white breadcrumb and name. The product
     section's top gap (24px, 18px on phones) moves inside the picture, so nothing moves.
   - Title: the collection's name alone, „Пръстени“ (the screen-reader-only „Колекция:“ prefix removed).
   - **Real preview: no collection has an image yet**, so the live pages show the plain state (checked: unchanged
     at 106–226, filters at 250).
   - **Picture state checked by simulation in the browser** on the real page, with a product photo in the same
     markup: the area covers up to the filters (144px at 1440; to 197px at 375 and 320), and the breadcrumb, name and
     filters stay in place (1440: 134/174/250; phones: 100/140/197). No sideways scroll.
   - To see it for real: add an image to a collection in Shopify admin.

---

## 2026-10-07 — phones: sign-in in the menu drawer, not in the header **(owner)**
- moonmagic.com (phone menu, read from the page): „sign in / register“ comes right after the categories, the first
  of the quieter links (before Loyalty, Discover, Help), 16px regular text.
- Account system checked, settings untouched: the header uses Shopify's `<shopify-account>`, and /account/login opens
  Shopify's new customer accounts page („Влезте в акаунта си или си създайте такъв“), where one page both signs in
  and creates an account.
- Phones (<750px): the account icon is hidden. In the drawer, „Вход / Регистрация“ (`routes.account_login_url`) is
  the first of „За нас“/„Контакти“, the same Jost 15px quiet link under the same hairline; a signed-in customer
  sees „Моят профил“ (`routes.account_url`). Tablets keep the header icon (the drawer item is phone-only).
  Search, „Любими“ and the bag stay. With two right-hand icons the header is back to its pre-heart layout, so the
  narrow-phone squeeze added earlier today (15px padding, 100px logo under 375px) was removed. 320 fits (320px).
- Checked on the preview: 375 and 320 header, the drawer item and its style. The link opens Shopify's sign-in via
  the store's own domain (`/customer_authentication/redirect`); **while the store is password-protected that
  address shows the password page instead** (the preview session doesn't apply there). /account/login opened from
  the preview did reach the Shopify sign-in page. Desktop unchanged (account icon, menu).

---

## 2026-10-07 — header heart matched to the other header icons **(owner)**
- Measured on the preview: search, account and cart draw about 19 × 19.5px of ink with ~1.1px lines at 1440
  (16.5px, ~0.95px on phones); the heart drew 14.4 × 12.8px. It is now 25px (21px on phones) with its stroke at
  1.05 units: 19.1 × 17.1px ink, 1.09px line, centre 69.3 against 69.0–69.4 (phone: 16.0 × 14.4px, 0.92px, 56.5
  against 56.2–56.6). Same 44px (phone 40px) tap boxes and spacing. Header only: the card hearts are unchanged (18px).

---

## 2026-10-07 — „Любими“ wishlist; dropdown label inside the picture **(owner)**
- **Dropdown picture** (moonmagic.com inspected: caption `position: absolute; bottom: 0`, 15/25/30px padding,
  white 16px/600 with a 5px shadow): ours reaches the panel's bottom edge, 292 × 301 at 1440 (390:401, centred
  cover), the panel 300px. „Всички пръстени“ lies inside it near the bottom, in the agreed black Jost 400 with a
  soft light glow, a new named exception in design-system.md §8. Links, text, hover and layering unchanged.
- **„Любими“** (theme only; no app, no account, no admin page):
  - catalogue cards: a heart in the bag's place (top-right, 44 × 44 tap area, 30px circle, 18px outline heart,
    filled when saved). It saves or removes without opening the piece or touching the cart (checked: the URL
    stayed, cart 0 items). Every piece can be saved, even one that cannot be bought now. Homepage rows still have
    no icons (0 found);
  - header: a heart before the bag on phones and computers, filled while anything is saved;
  - page: `/collections/all?view=wishlist`, titled „Любими – Cullinan Jewellery“, with the shop's own cards
    (links, prices, colour circles, filled heart) and „Премахни“ under each. Empty: „Все още нямате любими
    бижута.“ and „Разгледайте бижутата“ (to the catalogue). A line on the page says the list is kept in this
    browser on this device;
  - storage: localStorage („cullinan-wishlist“), so the list survives refreshes and later visits in the same
    browser on the same device; another browser or device, a private window or cleared site data starts empty.
    Nothing is sent to Shopify.
- **Checked on the real preview**:
  - desktop 1440: two hearts saved by real clicks, filled after a refresh, „Любими“ opened from the header heart
    with both cards (390px square frames);
  - phone 375: „Премахни“ and the heart each removed a card at once, then the empty state, still empty after a
    refresh; two pieces saved by real taps showed in the catalogue's grid (172px frames) with swatches and
    prices;
  - preserved: swiping and dots on phones, photo hover, the swatch changing photo 1, filters.
- **Phones under 375px**: three header icons made the bar 345px wide at 320 (sideways scroll). Up to 374px the bar's
  side padding is now 15px (30 before) and the logo 100px (112) without its 7.5px padding, which fits at 320. From
  375px the header is unchanged except for the added heart (the account icon moves 40px left).
- Not done: a clean `/pages/lyubimi` address would need a page created in Shopify admin; the owner can create
  one later and we would add a page template for it.

---

## 2026-10-07 — dropdown picture after MoonMagic's picture area **(owner)**
- **Reference, inspected** (moonmagic.com „Rings“ dropdown, 1440): the picture is 390 × 401, flush to the panel's
  top, the page's right edge and the bottom; centred cover crop; the panel is the picture's height (401); the link
  headings are 55px below the top; the caption is white capitals on the photo.
- **Ours, measured on the preview**:
  - the picture flush top-right (x 1176–1425, from the panel's top), the same 390:401 frame and centred cover
    crop, at 249 × 256 so the panel stays compact at 302px (it was 278 with the inset 180px square, 406 before
    today);
  - the label „Всички пръстени“ in a 44px strip under the picture, as agreed (black Jost 400), not white on the
    photo, because words over photographs need a named exception (design-system.md §8);
  - links 55px from the top.
  Dropdown above the filter bar (checked). Hover, click and the text styling are unchanged. Still the flat empty
  slot until a picture is uploaded (header → „Mega menu image panel“).
- Way back: git before this entry (crown.css).

---

## 2026-10-07 — fixed-size cards that glide; shorter dropdown with black text **(owner)**
Checked on the real draft preview at 1440; phones at 375 unchanged.
- **MoonMagic, inspected again** (sampled every 40ms while hiding their filters): their column runs 356 → 0px
  in about 0.3s and their cards grow 308 → 415px; they do not keep their size. The owner asked for fixed cards that
  slide, so ours deliberately differ.
- **Ours**:
  - the card width comes from the section's width less the open sidebar (a size container, `cqw`): three
    columns of 30% with 5% gaps, the same open or closed;
  - the grid is centred in its room, so as the sidebar's width animates (0.3s) it glides left.
  Measured, open and closed: every card 308.4 × 430.4, frame and photo 308.4 × 308.4. The grid moves x 377 → 199
  (294, 218, 200 in between) and the count row moves with it; page width 1425, no sideways scroll.
  Replaces this morning's resizing grid.
- **Dropdown text**:
  - all black;
  - first-level headings (Дамски, Мъжки, Гривни с циркони) Jost 400 with a 0.012em stroke (≈10% more ink),
    never underlined, also on hover;
  - links under them regular, black, 14px (were 16px; none exist in the menu yet, so this is not visible);
  - the picture label black;
  - the names in the bar unchanged.
- **Shorter dropdown**: from 406 to 278px. The picture is back to its look before 2026-10-03 (5cd0782): a square
  inside the page width, its label under it rather than in a strip, now 180px (360px flush in the corner before),
  level with the links, 32px from the top. The square is kept, so nothing is stretched or cropped. It is still the
  flat empty slot, because no picture has been uploaded.
- Kept: hover opens, click opens the collection (Гривни → /collections/гривни checked), the header stays above
  the filter bar.
- Way back: git before this entry (crown.css only).

---

## 2026-10-07 — desktop menu weight and layering; filters push the grid; MoonMagic's grid **(owner)**
Checked on the real draft preview at 1440; phones at 375 unchanged.
- **Dropdown text**: the phone menu's entries inside a category („Дамски“, „Мъжки“, „Гривни с циркони“) are Jost
  400, so the desktop dropdown links and the picture label „Всички пръстени“ are now Jost 400 without the added
  stroke (were 700 + 0.03em, the label 600). Size, capitals and spacing unchanged.
- **Collection names**: solid black at rest (75% before). Under the cursor, on keyboard focus and while open, the
  stroke goes 0.012em → 0.044em (0.15px → 0.55px measured), about a fifth more ink. Nothing moves: the hover lift
  has been off since 2026-10-05, and the underline stays.
- **Overlap bug**: the collection filter bar (z-index 4) was above the sticky header (3), so it cut across an open
  dropdown. The header is now 5 from 990px. Checked with the dropdown open over the bar, and after scrolling with
  the sticky header over the grid: every sampled point of the panel is the dropdown.
- **Filters open/close, after moonmagic.com** (inspected: their filter column is sticky and animates `width` 0.3s,
  the grid beside it resizes): the sidebar's width now runs to 0 and back in 0.3s, clipped, out of the tab order
  when closed. The grid is pushed and resized, never covered (measured mid-way: 356 → 151 → 27 → 0).
- **Grid, as theirs at 1440**:
  - square frames;
  - three columns in both states, 5% between columns, 20px between rows;
  - 30px above, 20px at the sides, the dark line kept at the left edge when closed.
  Measured on our preview:
  - filters open: cards at x 377 / 737 / 1097, 308px with 308×308 frames (theirs 377 / 737 / 1097, 308);
  - closed: 21 / 505 / 990, 415px (theirs the same);
  - first row 60px under the bar (theirs 60).
  The count line takes 16px when no filter is chosen, and the chips' 52px when there are chips. Photos are fitted
  (contain) so no piece is cropped; theirs fill the frame, but their photos are square. This replaces the
  photo-shaped desktop frames of 2026-10-06. Tablets: 2 columns.
- Preserved and re-checked: photo hover (opacity 0 → 1 with a real pointer), swatch changes photo 1, bag on top,
  sort and price filter (3 of 4 under €150), „Изчисти всички“.
- Way back: git before this entry (crown.css only).

---

## 2026-10-07 — desktop collection filters rebuilt after MoonMagic **(owner)**
- **Reference, inspected live** (moonmagic.com/en-eu/collections/rings, 1440):
  - Bar: full width, 72px, 1px dark lines; „HIDE FILTERS (n) −“ / „SORT BY +“ in 15px/600 capitals with
    1.5px tracking and 30px inner padding.
  - Sidebar: 356px against the edge, 79px rows (24/50px padding) between faint lines, 1px dark line to the grid,
    cards 21px from it.
  - Open group: grey „Clear“, 40px option rows (13px/500 capitals) with 12px round boxes; selected = 8px dot.
  - Price: range line (12px), slider (pink between 13px dark handles), two 20px fields with 9px capital labels.
  - Above the grid: count (13px grey), chips (32px, 1px dark border, 16px radius, 13px/600 capitals, ×),
    „Clear All“ (13px grey, underlined) at the right.
  - Sort: a 250px panel under the bar (1px #E2E2E2, 15/13/5px padding), 30px rows with round boxes, the current
    one underlined and filled.
- **Ours now** (replaces the 2026-10-06 sidebar styling): the same arrangement and measurements in Jost and our
  ink. Measured on the preview: bar 0–1425 × 72, sidebar 356, first row 79, cards from x 378.
  - Bar: „Скрий филтрите (n) −“ and „Сортиране +“.
  - Sort: a panel of Shopify's sort options, wider than 250px only as far as the Bulgarian names need to stay on
    one line.
  - Price: „Нулиране“, the range line, a two-handle slider writing into Shopify's own price fields, then
    „От“ / „Към“.
  - Above the grid: count, chips, „Изчисти всички“.
  - Only the store's existing filter (price) shows; Bulgarian labels, counts and Shopify's filtering and sorting
    are kept. List filters would get round boxes, but none exist, so that styling is untested.
- **Deliberate difference from our square rule**: the chips are round-ended and the option boxes round, as on the
  reference (owner asked for "as closely as possible"); design-system.md §8.
- **Checked on the real preview (1440)**:
  - open/close of the price group;
  - slider to €150 → 3 of 4, chip „€0 – €150“, bar „(1)“, „Нулиране“ shown;
  - typing 100 → 1 of 4;
  - chip removal; „Изчисти всички“ (keeps the sort);
  - sort panel: open, Escape and outside click close it, „Цена, от висока към ниска“ applied with the filter
    kept;
  - hide/show widens the grid 1069 → 1425.
  **Phones unchanged** (375 and 320: two 50% halves, 48px, count and grid in the same place, the drawer opens,
  no slider there).
- Way back: git before this entry (styles, section, facets snippet, new script).

---

## 2026-10-07 — desktop menu font, category indicators on phones, footer line **(owner)**
Checked on the real draft preview at 1440, 375 and 320; no sideways overflow.
1. **Desktop menu**: the words take the phone menu's collection-name face and weight: Prata at the headings' weight
   (400) with the same 0.012em stroke. The desktop size (12.5px), tracking (0.12em) and capitals are kept, and so
   is the colour. The dropdown arrows are hidden, and the summaries lose the arrow's 27px, so every word has 12px
   either side. Checked with a real pointer: hover opens „Пръстени“, a click opened the rings collection, Space
   opens the dropdown. The phone drawer is untouched (still Prata 2.4rem, sentence case).
2. **„Разгледайте по категория“ on phones**: the previous/next arrows are gone. The line indicators, which had been
   removed on 2026-10-06, are back in their place, one per category (6 now), centred under the slides (group centre
   188 = block centre 188 at 375). Each is a 44px-tall button; the current one is pink `#E6BAB9`. A tap on line 3 went
   to „Висулки“ and marked it. Swiping and the next-card peek are unchanged, and so are the cards, photos, names and
   buttons. `category-slider.js` works without the arrows. The desktop mosaic is unchanged (the slider is hidden there).
3. **Footer line above the address and hours**: 2px in the footer line colour `#C9ABA1`, 12px above and 12px to the
   text. This matches the line above the social icons by „Свържете се с нас“, measured on the page (both 2px, 12 / 12).
   It shows on the desktop column and in the phone accordion „Нека ви помогнем“. The address and hours are unchanged.

---

## 2026-10-06 (evening) — button hovers back, ruby hero and trust row, card hover, sidebar filters, menu **(owner)**
Done one at a time, each checked on the real draft preview (desktop 1440; phones 375 and 320 where they could change).
1. **Button hover and pressed as before the colour update**: the near-black hover/pressed block was removed and Add
   to cart, the cart checkout (drawer and page) and the phone category button hover pink `#E6BAB9` again; the others
   empty to an outline. Black fills, sizes and shapes kept. Checked in the loaded stylesheet rules (no `#2b2b2b` or
   `#3a3a3a` left).
2. **„Разгледайте колекцията“ ruby again** (`#D62246`, white label, its old outline hover): the exception to the black
   buttons. The first push was dropped and re-sent.
3. **Trust row in the same ruby**: headings, sentences, icons with their rings and card outlines
   (`section-icon-benefits.css`, end). Card grounds, layout, phone swipe and dots unchanged (checked at 375: 3 cards
   scrolling, 3 dots).
4. **Collection cards, computers with a mouse**: the second photo fades in over the first while the pointer is on the
   photo, and the circles are hidden. Checked with a real pointer on the ring: opacity 0 → 1 → 0. The bag is still
   on top and the swatch still changes photo 1. At 375 the track still scrolls and the circles show. The ring is the
   only product with two photos today.
5. **Filters, tablets and computers**: MoonMagic's desktop filters were looked at live: a ruled bar with „Hide filters −“
   and „Sort by +“, a 356px sidebar of accordion rows 79px tall between hairlines, 15px/600 capitals, and a sort box of
   13px capitals. Ours now: `filter_type: vertical` (Dawn's sidebar, Shopify's own filtering and sorting), with a
   connected bar ruled above and below holding „Скрий филтрите −“ / „Покажи филтрите +“ (new button, toggles the
   sidebar), the count and „Сортиране по“. The sidebar is 26rem with hairline rows and the site's plus/minus, and a
   hairline to the grid. Only the price filter exists in the store's filter settings, so only price shows; nothing
   was added. Checked: price ≥100 → 1 of 4 with a removable box; clearing works; sorting by price, high to low, puts
   the ring first; hiding widens the grid to 1300px.
   **Phones**: switching the layout first lost the sort half of the phone bar (its markup was tied to `horizontal`).
   Fixed in `facets.liquid`, and the phone bar is the same as before at 375 and 320 (two 50% halves, 48px).
   Way back: `filter_type` "horizontal" (the connected-strip rules are still in crown.css).
6. **Desktop menu**: the words are regular weight (400, no stroke). With a mouse, hovering a word opens its existing
   dropdown and a 250ms grace period keeps it open across the 16px gap into the panel; one open at a time. A click
   on the word opens the menu link's own URL; Enter does the same and Space still opens the dropdown. Touch screens
   keep tap-to-open; the phone drawer is not touched. Links, layout, colours and spacing unchanged. Checked with a
   real pointer: open on hover, still open in the panel, closed on leaving, Гривни replaces Пръстени, and a click on
   Пръстени opened the rings collection.
   Note for the owner: the menu link for „Пръстени“ is `/collections/пръстени/Пръстени` (the rings collection
   filtered by the tag „Пръстени“). Today it shows the same ring as the plain collection; a ring without that tag
   would not appear there.

---

## 2026-10-06 — desktop photos restored, palette applied, blush footer, black buttons **(owner)**
Done one at a time, each checked on the real draft preview at 1440, 375 and 320 (no sideways overflow). Before/after
page: https://claude.ai/artifact/VCk9LEMzx8ffSsnoHfqeQX.
1. **Desktop photos as before** (owner: closer to MoonMagic; not the phone layout). From git history:
   - product page `gallery_layout` back to `columns` (the two-column mosaic of 10-02; 2826eba had made it `thumbnail`);
   - collection cards: 8795aad had made frames square with `contain`. Restored for ≥750px only, via the new
     `--ratio-percent-wide` (first photo's ratio) and `cover` in `#product-grid`. Measured at 1440: 390×520 portrait
     cards, the bracelet 390×293. Phones unchanged: 172×172 at 375, 144×144 at 320, `contain`, swipe, dots and bag
     as before; the phone product slider unchanged (320×320). Way back: delete the ≥750 block in crown.css and set
     `gallery_layout` to `thumbnail`.
2. **Palette applied** (owner answered "Apply proposal"): scheme-1 `#FFFFFF`, scheme-6 `#F5F3EF` (and the phone
   category band literal), scheme-2 `#F2E4DE` (and the new-arrivals literal). Other backgrounds untouched.
3. **Footer**: a muted warm blush `#E3CAC2` (not the proposed taupe), lines `#C9ABA1`, as its own `.footer.gradient`
   rule, because scheme-5 stays `#E9D9D0` for the hero. Espresso 10.4:1, 75% text 5.5:1. The first push was dropped
   (two pushes under a minute apart) and was re-sent.
4. **Black buttons**: schemes 1, 2, 5, 6 and 8 have button `#000000` with label `#FFFFFF`, and the hero override is black too
   (ruby `#D62246` ends). Hover and focus `#2B2B2B`, pressed `#3A3A3A`, white label, on Add to cart, the cart
   checkout (drawer and page), the category slider, hero, view-all, atelier, stones, workshop, custom request and
   Judge.me (its button colours too; stars stay rose gold). Checked live: Add to cart, /cart checkout (test cart
   cleared), hero, zodiac, stones, workshop and category buttons all compute black with a white label.
   **Kept as they are**: the zodiac's pink indicators, stars, colour swatches, arrows, text links, outline buttons, the
   newsletter's light button on its dark band (a black one would vanish there) and the Facebook/Instagram buttons.
   Way back: the pre-381b60d values (rosewood `#6E3B30`/`#FBF8F6`, pink `#E6BAB9` hovers).
5. **Row photo preview untouched**: the CSS hover the owner confirmed on the iPhone was not edited, and no script
   was added.
- Not checked: the hover colours by a real pointer. The browser tool cannot hold a hover, so the colours were
  confirmed in the loaded stylesheet rules instead.

---

## 2026-10-06 — colour proposal (applied later the same day, see above) **(owner)**
- MoonMagic's colours sampled live. A coordinated palette was shown on the real homepage at 1440 and 375 by CSS
  injected in the browser (nothing committed to the theme): white page, warm greige bands `#F5F3EF`, blush
  `#F2E4DE`, warm taupe footer `#CBBBAD`. Buttons and „Добави в количката“ unchanged. Contrast measured on the page:
  every footer text at or above 4.9:1. Table and how to apply: design-system.md §2 „Proposal 2026-10-06“. Waiting for
  the owner's decision.
- Comparison for the owner's decision: a private review page (https://claude.ai/artifact/Bs1LXg3jxF4aRqJvzmJ3BH).
  It shows current vs proposed on the real draft homepage, footer and custom-request band at 1440 and 375, plus
  „Добави в количката“ at rest (rosewood `#6E3B30`) and on hover (pink `#E6BAB9`, black label), phone and desktop.
  Not applied.

---

## 2026-10-06 — row photo preview: CSS hover, as moonmagic.com **(owner)**
- **Reference** (moonmagic.com, their own stylesheet, phone width): in slider rows (`.swiper-slide`) the second photo
  lies over the first (absolute, opacity 0) and fades in on plain `:hover` of the photo (`opacity 0.2s
  ease-in-out`). There's no script and no dots in rows; dots and swipe are only in their grids. On a phone the browser
  applies `:hover` to what is touched. **Their actual finger behaviour was not observed on a physical phone.**
- **Ours now uses the same mechanism:**
  - Row cards wrap both photos in one product link (`.card__photo-link`) laid over the card's stretched title link
    (`.card__inner` lifted, Dawn's inner layer click-through).
  - The second photo fades in on `:hover` of that link, 0.2 s ease-in-out.
  - First photo `contain`, second `cover`; the second is loaded with the card (no `loading="lazy"`).
  - Наскоро разгледани: the same on `:hover` of its photo; the preview loads eagerly.
  - `assets/card-photo-preview.js` and its script tags removed.
- **Browser checks on the real preview, 375:**
  - A finger point on the photo lands on the photo link.
  - Hover shows the cover photo (no side strips); moving away restores the first photo.
  - A click on the photo opens the product.
  - No bag or dots in rows; Наскоро разгледани shows the new on-hand photo.
  **Physical iPhone: confirmed working by the owner (2026-10-06)**; keep as is. Row swiping and page scrolling are the
  browser's own (no touch handlers).

---

## 2026-10-06 — row photo preview: immediate on touch **(owner, after an iPhone test)**
- **Cause, investigated on the real preview:**
  - The newest script was loaded, and the ring had a valid second photo (the owner's new on-hand photo, tied to no
    variant).
  - The card link covers the photo, but the listeners sit on the document, so it never blocked the touch.
  - The failure came from the design of the first pass: it waited 280 ms of stillness, cancelled on any page scroll
    event (an iPhone fires those when a touch stops momentum scrolling or the address bar resizes) and on 8px of drift.
- **Now** (`assets/card-photo-preview.js`):
  - The second photo shows on touch-down over the photo, with a 0.2 s crossfade.
  - It restores on release or pointercancel (the browser cancels when it starts a page scroll or row swipe), or after
    12px of drift.
  - No scroll listener.
  - A quick tap opens the product. The click after a long look (over 500 ms), a moved finger or a cancel is not
    followed.
  - It swaps only once the second photo has loaded.
  - Second photo `cover`, first `contain` (Наскоро разгледани: first `contain` at every width). No iOS tap highlight.
- **Browser checks on the real preview, 375, simulated touch events** (Най-продавани, Може да ви хареса, Наскоро
  разгледани):
  - Preview on at the touch, off on release.
  - Quick tap opens the product.
  - A long look, a vertical move plus cancel, or a horizontal move plus cancel restores the photo and opens nothing.
  - Small jitter (5px) keeps the preview.
  - White grounds and the 6px recently-viewed padding kept.
  **Finger behaviour to be confirmed by the owner on an iPhone.**
- Наскоро разгледани shows the second photo stored when a product was last viewed; the ring's entry updates the next
  time the ring page is opened.

---

## 2026-10-06 — row photos on white, recently-viewed spacing; first real-preview sweep **(owner)**
- White behind the photos in Наскоро разгледани (was a grey tint, giving bands) and in Най-продавани / Може да ви хареса
  (was the page's marble). The photos are shot on white. Exception to "no pure white ground", design-system §8.
- Наскоро разгледани `padding_top` 72 → 8 (product.json). It follows Може да ви хареса on the same ground, so the
  paddings stacked into a 128px (96px on phones) blank band. On the preview it's now 68px from the related cards to
  the title at 375. The title-to-photo gaps already match (30 / 32px). Card sizes unchanged.
- **Real preview (new link 2026-10-06), checked at 375 unless noted:**
  - Collection grid:
    - Bag on the ring only. Shopify's own data shows the pendant, bracelet and earrings unavailable (0 variants in
      stock), so their bag is hidden by design.
    - The template re-send worked.
    - Photos 172px; dots bottom-left; a dot tap slides to photo 2 without opening the product.
  - Quick selection (ring):
    - Opens with metal menu, sizes, size-guide link and delivery line; trail, phone and trust lines hidden.
    - Real variant changes: size 57, then 14К бяло злато; the ids match Shopify's data and the photo follows.
    - Size guide: two centred columns; Escape closes only the guide.
    - „Добави в количката“ on one line.
    - **Adding to the cart works:** 57 / 14К бяло злато added, the drawer opened, then the test cart was emptied (no
      checkout opened).
  - Direct add on a one-variant piece: **blocked by product data**. The only one-variant pieces (pendant, earrings)
    are unavailable.
  - Filters:
    - Price „От 100“ gives 1 result, badge 1, „Покажи резултатите (1)“ and the square tag „€100 - €200“.
    - Removing the tag returns 4 and keeps the sort.
    - Sorting (price, high first) from the bar works.
    - The connected bar at 375; the desktop strip at 1440 with its panel hanging from it (0px, no shadow).
    - Only a price filter exists on this store (no metal or stone filters set up in Search & Discovery).
  - Rows:
    - Най-продавани (375 / 320): 270 / 230px, peek 78 / 63px, no bag, photos on white, preview only on the ring.
    - Desktop: a real mouse hover shows the ring's second photo.
    - Наскоро разгледани: on white, whole photos, the ring card with preview. Simulated hold shows it, release
      restores and doesn't open the product.
  - Categories: no sentences or lines; six rosewood buttons at one height; link underlined; 320 fits.
  - Size guide on the product page: two columns, centred.
  **Still unverified on a real phone:** finger swipe, hold timing, long-press menu.
  **Data flags seen:**
  - The ring's second photo has a burned-in logo.
  - The drawer shows the yellow-gold photo for a white-gold variant (variant photos missing).

---

## 2026-10-06 — product rows: second-photo preview, no bag **(owner)**
- **Bag removed** from Най-продавани and Може да ви хареса (`quick_add: none` in index.json / product.json); the
  collection grid keeps it. Наскоро разгледани never had one.
- **Preview:** a card with a relevant second photo (the first image tied to no variant, never another metal) shows it
  while the mouse is over the photo or a finger rests on it (about 0.3 s), and the first returns on leaving or
  release (`assets/card-photo-preview.js`, `data-photo-preview` / `data-previewing`).
  - Any movement, a row or page scroll, or the browser's pointercancel ends the preview.
  - A quick tap opens the product; the release after a hold doesn't.
  - No long-press menu on the photo.
  - Dawn's any-second-photo hover is no longer used in these rows (it could show another metal); cards without a
    relevant second photo don't change.
  - Наскоро разгледани stores the same photo (`data-image2`, `j` in the browser list; older entries get it when the
    product is viewed again).
- No dots or swipe in rows (they never had them; the snippet now separates swipe mode on collection pages from preview
  mode in rows). Card sizes (72vw / 1.27 columns) and collection-grid swiping and dots unchanged.
- **Local checks only:**
  - liquidjs with the saved live JSON of the four products: ring → collection swipe and dots, row preview with the
    non-variant photo; the bracelet, earrings and pendant (one photo each) unchanged.
  - Mock, 1440: hover over the photo shows the preview; the text below and leaving the card restore the first photo.
  - Mock, 375 (simulated touch events):
    - Hold shows the preview; release restores and doesn't open the product; a quick tap opens it.
    - Moving 14px, a row scroll or a page scroll cancels the preview.
    - Наскоро разгледани: same hold behaviour; one-photo cards have no preview.
  - Mock, 320 / 375: sizes kept, no sideways scroll.
  **Unverified until tested on a real phone:** every finger interaction (hold timing, swipe and scroll hand-off,
  long-press menu suppression on iOS and Android). Pending on the real store.

---

## 2026-10-06 — „Разгледайте по категория“ simplified **(owner)**
- Phone slides: photo, name and one clear button per category („Вижте пръстените“ etc.; square rosewood, pink hover,
  200×44, at the foot of each slide so all buttons line up). The six sentences are gone (template b77a38d, then the
  `phone_text` field from the schema, 6cd7110); nothing replaced them.
- Line indicators removed; the two circular arrows stay, centred; swiping and the peek unchanged.
- „Вижте всички бижута“: an underlined 14px text link with a 44px tap height (was a solid full-width button), phones and
  computers.
- Desktop mosaic unchanged: it never showed the sentences (names over the photo, the whole tile is the link, no
  button). Colours and photo shapes unchanged.
- **Local checks only** (the current section rendered with liquidjs from the template's settings into a saved
  homepage; repo CSS/JS):
  - 375: slides 283px, 65px peek; buttons at one height; arrows step and disable at the ends.
  - 320: slides 238px, 55px peek; button labels fit.
  - 1440: same 4-column mosaic (315px tiles), the link 32px under it.
  - No sideways scroll at any width.
  **Pending on the real store.**

---

## 2026-10-06 — larger photos in phone rows **(owner)**
- Най-продавани and Може да ви хареса (featured-collection rows): 64vw → 72vw on phones, 270px square photos at 375
  (were 240) and 230px at 320 (were 205); 78px / 63px of the next card stays visible. Title and arrows stay on one row.
- Наскоро разгледани: 1.42 → 1.27 columns on phones (269px at 375, 226px at 320); on phones the photo now shows
  whole (`contain`; it was `cover` and could crop).
- Collection grids, tablets (750–989) and desktop unchanged. Way back: `width: 64vw` in crown.css „Product pictures on
  a phone“, and drop the phone block in section-recently-viewed.css.
- **Local checks only** (saved homepage and product page with the current CSS; recently viewed seeded in the mock's
  browser storage), 320 and 375:
  - Sizes and peeks as above; no sideways scroll.
  - Title and arrows on one row, with the words 57–61px clear of the arrows at 320.
  - The bag sits top-right in a row card, 44×44, and receives the tap.
  - Desktop spot check: 390px cards, recently viewed still 3 columns.
  **Pending on the real store.**

---

## 2026-10-06 — card refinements **(owner)**
- Bag back to the **top-right**: glyph 17 → 13px inside a 30px circle of pale rose-clay (`#EBDFD8` at 88%; the cards'
  marble white would vanish on white photos). Tap area 44×44; direct add and quick selection unchanged.
- Photo circles 6px apart (were 21px): each circle sits at the inner edge of its own 24×44 tap area; still bottom-left
  (raised above a badge); swiping unchanged.
- Phones: grid margins 15 → 12px, gap 12 → 8px, so square photos grow 167 → 171.5px at 375 and 139 → 144px at 320.
  Two columns and `object-fit: contain` kept; desktop unchanged (390px at 1440). Way back: the „Third pass“ rule in
  crown.css (`--grid-mobile-horizontal-spacing: 1.2rem; margin-inline: 0`).
- **Local checks only** (mock with the current CSS/JS, 320 / 375, desktop spot check):
  - Sizes, margins and gap as above, no sideways scroll.
  - The bag, both circles and the photo each receive their own taps.
  - The swipe still snaps to the nearest photo.
  - Ring bag opens quick selection; the one-variant bag (pendant made buyable in the mock only) adds once and opens
    the drawer.
  **Pending on the real preview:** all of it, including whether the bag shows after the template re-send.

---

## 2026-10-06 — card corrections **(owner)**
- Photo circles moved to the **bottom-left** inside the photo (the owner meant that corner); swiping unchanged. A card
  badge also sits bottom-left (theme setting `badge_position`), so the circles move up above a badge when one shows.
- Bag (quick add) moved to the **top-left** corner; no background, border or circle; 44×44 tap area.
- **Why the bag was missing, most likely:** the template push that switches quick add on (9350ad8) went 55 s after the
  snippet push and was probably dropped (pushes less than a minute apart get lost; theme guide §1), leaving
  `quick_add` off on the store, so no card showed a bag. Re-sent (c8bf708, 3 min after the code push).
  Availability also hides it by design: the snippet shows the bag only when `card_product.available` is true (a
  variant in stock, or selling continues at zero). The pendant, bracelet and earrings showed „Изчерпано“ in the
  saved pages, so they get no bag; the ring was recorded buyable on 10-05, so it should show one. Not confirmed on
  the store (no working preview). Prices and availability were not changed.
- **Local checks** (mock: saved pages with the current CSS/JS and card markup; a fake `/cart/add` reply) at 320 / 375 /
  1440:
  - Bag top-left and circles bottom-left at all widths; each receives its own taps; no sideways scroll.
  - Circles clear a simulated badge; the snap is unchanged.
  - One-variant card (pendant, made buyable **in the mock only**): the bag sends one add request with the card's variant
    and opens the drawer; the page stays.
  - Ring: the bag opens quick selection (material, sizes) and adds nothing first.
  - Sold-out cards show no bag.
  **Pending on the real preview:** bag visible after the template re-send; direct add and the drawer with a real
  buyable one-variant piece (none known: the one-variant pieces are sold out, so this stays blocked by product data);
  real variant updates in the panel; a finger swipe on a phone.

---

## 2026-10-06 — size guide and card photo slide **(owner, two focused changes)**
1. Ring-size guide (product page and quick selection, same markup): two columns, „Размер (EU)“ and „Вътрешен
   диаметър (мм)“. The circumference column is gone, because it only repeated the size; the line above the table
   still says the European size is the inner circumference in mm. Headings are centred over equal 50% columns with
   even padding (rows 42px). The close control is a 12px cross in a 44×44 tap box („Затвори“ kept for screen
   readers); the title stays clear of it (≥48px at 375). The jump link to the instructions is kept. In quick
   selection at ≤419px, „Добави в количката“ fits on one line (narrower padding and letter-spacing in the panel only).
2. Card photos: the fade became a sideways scroller with scroll snap (moonmagic.com's phone cards use the same
   method). The photos follow the finger side by side and settle on one; each slide is the product link, out of the
   tab order. The circles sit bottom-right (the cart icon is top-right); the current one is filled, the other an
   outline. Shown only when a second relevant photo exists (unchanged rule).
   **Bug found and fixed:** `.card__inner` is its own stacking context, so the card's stretched title link covered
   the photo area, **including the earlier dots**: on a real phone they were probably never tappable (the earlier
   test called them directly). Way back for the slide: the previous `card-photos.js` and the „Two photos per card“
   CSS in git (commit 4ed52b1 and before).
- **Local checks only** (preview expired; mocks from saved pages with the current CSS/JS and markup) at 320 / 375 /
  1440:
  - Guide: two centred columns on the product page and from the panel; the jump link opens and scrolls to the
    instructions; the cross closes the guide; no sideways scroll.
  - Panel button: on one line at 320.
  - Photos: both photos visible side by side mid-drag; snapping back from 45% and on to photo 2 from 66%; circles
    follow; tapping a circle slides to its photo; a plain tap opens the product; a click that ends a drag is cancelled;
    a swatch returns to photo 1.
  - Hit tests: the photo, the two circles, the cart icon and the swatches each receive their own taps.
  - The cart icon opens the panel and doesn't follow the product link.
  **Pending:** a real finger swipe and vertical scrolling on a phone (the tool can't drive native touch); everything
  on the real preview; variant updates in the panel, filtering, sorting, and adding to the cart (needs a working
  preview and buyable product data; prices and availability are not changed for testing).

---

## 2026-10-06 — seven-step batch **(owner)**
1. Product enquiry: the open form became „Попитайте за това бижу“, which opens a popup shaped like the size guide
   (custom-request `layout`: open / popup / collapsible). Both buttons open it; piece, link and variant are still sent;
   Escape and the backdrop close it and focus goes back; it reopens after sending to show the thank-you or the error.
   Band on phones 762 → 409px. The thank-you message has not been seen yet, because no enquiry was sent.
2. Card prices 17 → 16px (`.collection .price`); the product page price is unchanged (22px).
3. Collection cards: a second photo, the first image not tied to any variant, with two dots (2.8×4.4rem tap areas).
   Swipe or tap a dot (assets/card-photos.js); a click that ends a swipe does not open the product; `pan-y` keeps
   vertical scrolling; a swatch returns to photo 1, which shows the chosen metal. Only the ring has such a photo
   so far, and that photo has a logo burned in (`docs/tasks.md`).
4. „Изчерпано“ label removed from product cards everywhere; the product page keeps its message and disabled button.
5. Homepage custom request collapsed: heading and intro, then „Изпратете запитване“ with a chevron, which opens the form
   and the reference-photo links (382px collapsed, 922px open at 375).
6. Filters as connected boxes (arrangement from moonmagic.com, our colours and Jost): on computers one strip with
   lines above and below and between the label, each filter (plus, minus when open), sorting and the count. Panels
   hang straight from the strip, square, with no shadow. On tablets (750–989) the words „Филтриране:“ / „Сортиране:“
   are for screen readers only and sorting shortens. Phones: „Филтри“ and „Сортиране“ are one bar running to the
   screen edges, with a line between them (replaces the 8px buttons); drawer rows sit on lines in small capitals;
   „Покажи резултатите (N)“ is full width with „Изчисти“ under it (it wrapped to three lines). Chosen-filter chips
   are square. Filtering, sorting, count, removal and the drawer behaviour are Dawn’s, unchanged. Way back: the
   „Computers, connected boxes“ and phone „Third pass“ blocks in crown.css.
7. Cart icon on cards: Dawn’s quick add (`quick_add: standard` in collection, homepage featured collection, product
   page featured collection), shown as the header’s cart icon in the photo’s top-right corner. 44×44 tap area, no
   background, a faint light halo. Pieces with options open Dawn’s selection panel, which hides the trail, rating,
   phone and trust lines. Pieces without options add directly and the cart drawer opens. Unavailable pieces show no
   icon. Search results and related products have no quick-add setting in Dawn 16, so they show no icon. Way back:
   set `quick_add` to `none`.
- Steps 6–7 were built while the preview link had expired: checked in a local mock (a saved collection page with the
  repo CSS) at 320, 375, 768 and 1440, and on the CDN. **Not yet checked on the real preview.**
- **Local checks, 2026-10-06** (preview still expired; owner asked for local checks, real-preview checks pending).
  Mock = saved collection page (10-03) and ring page (10-03, with the current size-guide markup added) with the
  repo’s current CSS and JS, current card markup injected. Passed locally at 320 / 375 / 1440:
  - Panel: the icon opens it, focus moves in, and Escape closes it with focus back on the icon. Material menu (four
    metals) and size choices shown. The trail, rating, phone and trust lines are hidden; no sideways scroll.
  - Size guide from the panel: opens above it (ids rewritten consistently), „Затвори“ returns to the panel, 284px wide
    at 320.
  - Photos: a swipe switches the photo and does not open the product; a vertical move doesn’t switch; a tap opens
    the product; dots (28×44) toggle; a swatch returns to photo 1; `touch-action: pan-y`.
  - Cart icon: flush with the photo corner, 44×44, a tap reaches the icon (not the card link) and opens the panel; a
    swipe ending on the icon opens nothing.
  - Filters: phone bar 160+160 at 320 and 188+188 at 375, drawer rows 56px, results button on one line, „Изчисти“ 44px;
    desktop panel hangs from the strip (0px gap, no shadow).
  **Fixed from these checks**: the panel still showed the trail and rating (specificity), and one Escape in the size
  guide closed the whole panel too.
  **Pending on the real preview**: everything above on real data; variant switching inside the panel (needs
  Shopify’s section rendering); filtering, sorting, counts, chip removal and „Изчисти“ against Search & Discovery;
  the current (square) card frames and labels. **Blocked by product data**: direct add and the cart drawer opening, if
  no piece can be bought (prices and availability are not changed for testing).

## 2026-10-04 — next stage **(owner: "start the next stage")**
- Phone hero: the picture fills its 375px square and shows the pendant (Dawn's zoom-in had made it fixed and 100vh
  tall). Desktop unchanged. Verified on the preview.
- Footer payment icons hidden: payment setup is pending (firm not registered; status in `docs/tasks.md` A2) **(owner)**.
- Specifications follow the selected variant: each row reads the variant's metafield first, then the product's; new
  row `custom.dimensions` („Размери на бижуто“); refreshed on variant change by `product-info.js`.
- Ring-size guide: „Таблица с размери“ beside the size option opens a dialog with how to measure (ring sizer or an
  existing ring), its limits, and sizes 48–64 with computed diameters. No resizing or exchange promise. Verified on
  the preview at 1440, 990 and 375.
- Product enquiry: a custom-request band after the questions; its form names the piece, its link and the chosen
  variant (kept current on variant change); „Попитайте за това бижу“ beside the phone link jumps to it.
- Buying information: engraving trust line; the delivery tab says office or address and "another stone, metal or
  size". Returns and cash-on-delivery wording unchanged, flagged.
- Cart page aligned with the drawer: options line, „Премахни“, the same checkout button. Express buttons flagged.
- Focused checks **(owner)**: specs on multi-variant products no longer fall back to product-level metal, proba,
  weight or dimensions (stone fields still may); cart page accelerated buttons hidden by a theme setting (no payment
  or checkout setting touched); „Изработка и доставка: 5–20 работни дни“ everywhere (5–20 confirmed as making +
  delivery); За нас ring-size answer says inner circumference in mm, not diameter, matching the guide. Fallback
  tested with substituted data (liquidjs mocks); hiding, wording and FAQ checked on the real preview.
- **2026-10-05, reviews decision (owner)**: keep Judge.me's Testimonials carousel as supported (one card at a time on
  phones); the peek requirement is dropped; no override or custom carousel. No theme changes this round.
- **2026-10-05, workshop slides on phones (owner)**: the title stays above the slideshow with one „Стъпка N от 4“ line
  under it (updated by the script; each slide's own step line hidden on phones). Each slide: photo when there is one,
  then one box in the page colour #FBF8F6 on the pale band holding heading, text, button and second link; boxes are as
  tall as the tallest slide so the control sits 16px under every one (text-only boxes keep their height while only
  some photos exist). One joined control, two 56×44px halves with a divider, ends disabled; the step marks are not
  shown on phones. Swipe also works on the control; a click within 500ms of a swipe is cancelled; vertical scrolling
  untouched (`pan-y`). Keyboard, labels, live region and reduced motion unchanged. Tablet and computer unchanged.
  Real preview: all four steps at 320 and 375, desktop at 1440, no sideways scroll; photo order checked with an
  in-browser stand-in (no photos uploaded); swipe and click suppression with synthetic touch events.
- **2026-10-05, workshop slides on phones, correction (owner)**: no card. The photo box holds only the photo; heading,
  text, button and second link sit 16px below it directly on the section background (the #FBF8F6 box and the
  equal-height rule are gone). Title, step line and joined control unchanged; the control keeps one position under
  the tallest slide. Real preview at 320 and 375, all four steps, with a temporary browser-only photo; storefront
  without photos and desktop at 1440 rechecked.
- **2026-10-05, size guide link (owner)**: „Таблица с размери“ sits at the right of the size label's row on phones too
  (it used to drop under the size boxes below 750px). Smaller and secondary: Jost 11px, sentence case, ink at 72%,
  thin underline (full ink on hover). A 44px-tall invisible tap area fills the space between the option above and
  the boxes without covering either. The label keeps 12rem free and wraps; the link stays on its last line. Guide
  dialog unchanged. Real preview, Пръстен с верижка: 375 (one line, 47px clear), 320 (label on two lines, 72px
  clear), 1440 (127px clear); dialog opens; no sideways scroll.
- **2026-10-05, size guide text (owner)**: removed the paragraph „По пръстен, който вече носите: измерете вътрешния му
  диаметър…“ from the guide (default of `size_guide_content`; no template overrides it). The table is unchanged. Real
  preview: the guide now reads intro, ring sizer, tips, the thread warning.
- **2026-10-05, footer social block (owner)**: the large Facebook/Instagram block above the footer is no longer printed
  on collection pages („Най-продавани“ is /collections/all) or the collections list; the small icons under the
  newsletter stay. Still shown on Контакти (own picture and words), search, cart and other pages; homepage
  („Вижте работата ни“) and product pages keep their own sections. Real preview: gone on /collections/all and
  /collections; the footer menus start 47px (phone) / 56px (1440) from its top edge, the same as on product and
  За нас pages, so no gap; homepage, product and Контакти unchanged.
- **2026-10-05, size guide table first (owner)**: the dialog now shows the title, one line („Европейският размер е
  вътрешната обиколка на пръстена в милиметри.“), the table (48–64, same three columns, diameter still computed), the
  diameter note, a visible note („За най-точен размер използвайте пръстеномер.“), then a closed <details> „Как да
  определите размера си“ with the ring-sizer text, tips and the thread warning. New text settings
  size_guide_intro / size_guide_tip / size_guide_details_label; size_guide_content is the collapsed part (its
  first paragraph, which repeated the explanation, removed). Phone headers tighter so „Диаметър,“ fits at 320.
  Real preview: 375, 320 and 1440, no sideways scroll, no clipped cells; the section opens by click and keyboard.
- **2026-10-05, size guide jump link (owner)**: „Как да определите размера си ↓“ between the explanation and the table
  (a link to #SizeGuideHow-…, arrow aria-hidden, 44px tall). The guide's click handler opens the <details>, scrolls
  the dialog to it (smooth; instant under prefers-reduced-motion) and focuses its summary; the URL is unchanged.
  Real preview at 375 and 320: opens, scrolls to the end of the guide with all instructions visible, no sideways scroll.
- **2026-10-05, collection filters (owner)**: kept Dawn's horizontal filters and Search & Discovery (no new app).
  Phones: „Филтри“ button with a count badge (price counts once) opens the drawer; sorting sits on the bar beside it
  (hands its value to the drawer's sort, so filters and order travel together; the drawer no longer repeats it);
  drawer panels end with „Изчисти“ and „Покажи резултатите (N)“. Clearing keeps the chosen sort (Liquid + JS, since
  Dawn does not re-render the drawer footer). Chips „Изчисти всички“; desktop label „Филтри:“; zero results read
  „Няма бижута с избраните филтри.“ with a clear link that keeps the sort. Hidden: „Наличност“ (made to order), empty
  filters, an all-zero price filter, size outside ring collections. Real preview (/collections/all), 375, 320, 1440:
  filters combine (availability + price → 1, then 0 results), each chip removes only its filter, sorting keeps
  filters, „Изчисти“ keeps the sort, badge and result count follow every change, no sideways scroll. Size and
  empty-filter rules checked locally with liquidjs mocks (11 cases) because Shopify returns no such filters yet.
  Admin and data steps: docs/tasks.md §K.
- **2026-10-05, filters finished (owner)**: phones — „Филтри“ (filter icon, count badge) and „Сортиране“ (down
  arrow; the native select laid over the button, invisible) are matching outlined buttons, equal width, 48px tall,
  8px corners (shape from hestiahome.bg), ink border at 35%, Jost 13px; the bar's ruled lines dropped on phones;
  desktop unchanged. Filter order fixed in the theme: Цена, Метал, Камък, Размер, others (five passes over the
  filters, each drawn once). Product page prompts separated from option names („Изберете вашия метал / размер“), so
  the options can be renamed „Метал“ / „Размер“. Real preview: 320 (141px each), 375 (169/168px), 1440 unchanged;
  sort from the button keeps the price filter; drawer opens; ring variant 56 + бяло злато selects „56 / бяло злато /
  14К бяло злато“; bracelet shows „Изберете вашия метал“. Ordering checked with liquidjs mocks. Checklist and pending
  checks: docs/tasks.md §K.
- **2026-10-05, navigation trail (owner)**: „Начало › Пръстени“ above collection titles and „Начало › Пръстени ›
  name“ at the top of the product buy box, at every width (snippets/breadcrumbs.liquid; shape from hestiahome.bg,
  Jost 12px, links 65% ink, current page full ink, › separators hidden from screen readers, wraps when long).
  **Replaces** the desktop-only „Начало / name“ in moonmagic's grey capitals (2026-10-03); way back: git history of
  the „Navigation trail“ block in crown.css and the product-breadcrumb markup in main-product.liquid. Category on a
  product: the collection it was opened from (collection cards now link via /collections/…/products/…, canonical
  stays /products/…; not on „Всички“, which Shopify redirects); opened directly, the one top-level main-menu
  collection the piece is in, none if it is in none or several (Висулка плочка is in Висулки and Комплекти, so it
  shows Начало › Висулка плочка when opened directly). After a variant change Dawn rewrites the address to
  /products/…?variant=; the trail on screen stays, a reload uses the direct-product rule. Real preview: 320, 375,
  1440; all links followed (category link opens the collection); filter buttons unchanged (169×48, 8px).
- **2026-10-05, collection page top (owner)**: trail lower and larger, title closer to the filters. Header → trail
  0 → 20px (phone) / 28px (computer); trail 12 → 13px, still 65% ink beside the 30/40px title; trail → title 25 →
  12px; title → filters 68 → 26px (phone) and 61 → 24px (computer): title bottom margin removed, product-grid
  padding_top 36 → 24 in templates/collection.json, space above the phone buttons 16 → 8px. Real preview 320, 375,
  1440: trail on one line (a longer test name too), links and filters unchanged, no sideways scroll.
- **2026-10-05, zodiac slideshow (owner; replaces the earlier zodiac-row and single-banner instructions)**: new
  section after the categories, before the stones; 12 slides Овен … Риби, each with photo (+ phone photo), heading,
  optional text, button to a product or a non-empty collection. Words on the picture, bottom-centred; autoplay 6 s
  with a gentle fade, arrows, swipe, visible pause/play; pauses on hover/focus, stops on manual moves; reduced motion
  starts paused. No photos yet, so shoppers see nothing: **real preview** at 320, 375 and 1440 — the section wrapper is
  0px, categories run straight into the stones, no sideways scroll. **Local preview only** (liquidjs render of the
  real section with the live theme's CSS, stand-in photo from the store's files, never pushed): editor view with 12
  placeholders; text 20px from the sides / 24px from the bottom (phone), 40px (computer); autoplay 6 s, hover and
  keyboard-focus pause, arrows wrap, swipe, ←/→, manual stop, play restart, reduced motion paused, live region.
- **2026-10-05, zodiac slideshow, second pass (owner)**: arrows and the „N / 12“ counter removed; one small
  pause/play button in the picture's top-right corner; autoplay 6 s, swipe and ←/→ kept. New setting „Preview without
  photos“ (off by default) shows the 12 slides on the draft with placeholders („Място за снимка: Овен (предстои)“), the
  sign headings and a sample button that is not a link („Примерен бутон — без връзка“), plus a note that it is a
  temporary draft-only preview; switched on in templates/index.json for this unpublished draft. Guard: never when
  theme.role is main; only in the editor, on a shopifypreview.com link or an unpublished theme (7 cases checked with
  liquidjs). Real preview 320, 375, 1440: 12 slides, no links, no arrows/counter, button 44px clear of the text,
  autoplay, pause/play labels, swipe both ways, ←/→ with live announcement, wrap Овен ← Риби, reduced motion starts
  paused, no sideways scroll. **Turn the setting off when the photos are in** (tasks §L).
- **2026-10-05, zodiac slideshow, third pass (owner)**: autoplay every 3 s (was 6), fade 0.6 s. Twelve line
  indicators inside the picture, centred at the bottom under the words (active the category pink #E6BAB9, inactive
  page colour with a faint dark edge), each a button with an invisible 44px-tall tap area (14px wide at 320, 18px at
  375, 24px on computers — the widest that keeps the corner button clear at 320). Pause/play moved to the lower-right
  corner on the indicators' row. Tapping the picture, swiping, an indicator or ←/→ stop autoplay until play; a real
  link on the slide opens normally (checked with a temporary browser-only link). Draft-preview placeholders kept.
  Real preview 320 / 375 / 1440: indicators 11 / 15px from the button and 14 / 14 / 28px under the words, no
  arrows or counter, no sideways scroll; autoplay 3 s, tap stop, indicator select with aria-current and
  announcement, swipe, ←/→, reduced motion paused.
- **2026-10-05, zodiac slideshow: pause/play button removed (owner)**. Tapping the picture, swiping, an indicator
  or ←/→ now stop autoplay for the rest of the visit (nothing restarts it); hover and keyboard focus still pause it
  while they last, and reduced motion never starts it, so visitors keep a way to stop the motion. Indicator tap areas
  widened to 20px (below 360) / 24px. Real preview 320 / 1440: no button, 12 lines inside the frame and centred,
  autoplay 3 s once on screen, tap stops, indicator 6 selects Дева, swipe, ←/→, no sideways scroll.
- **2026-10-05, zodiac slideshow: title over the pictures (owner)**: „Вашата зодия“ (setting overlay_title, the
  owner's pick of four), Prata in page colour, 24px phone / 32px computer, centred at the top over a soft espresso
  shade; also the slideshow's accessible name. Placeholder labels moved below it.
- **2026-10-05, zodiac slideshow: taller, arrows on computers, autoplay returns (owner)**: frames phone 4:5 → 2:3
  (new option) and computer 16:7 → 16:9 in templates/index.json (focal points keep the jewellery placed). Previous/next
  arrows inside the picture from 750px, vertically centred; none on phones (swipe + lines). Autoplay 3 s while on
  screen and untouched; tap, swipe, arrow, line or ←/→ stop it; hover/focus pause it; it stops off screen and starts
  again when the section comes back into view (no pause button exists to override that); reduced motion never
  starts it, also after returning. Placeholder label placed under the title (it had come within 12px of the sign
  name in the taller frame). Real preview: 320 (290×435), 375 (345×518), 1440 (1300×731); title 20/20/32px from the
  top, words 14/14/28px above the lines, arrows 16px from the edges and 116px above the words, no sideways scroll;
  autoplay, swipe stop, off-screen hold, restart on return, line and tap stop, hover pause, arrow wrap, reduced
  motion checked.
- **2026-10-05, zodiac pause/play: restored, then removed again (owner)**: a small top-right pause/play with an
  explicit Pause that held through scrolling was built and pushed, then the owner asked for it to be removed; it is
  gone (markup, script, styles; the title is back to its 2rem side margins and 24px). Kept: layout, arrows on
  computers, lines, 3 s, and restart on return after any stop by tap, swipe, arrow, line or key; reduced motion never
  starts it. Real preview 320 / 1440: no button, arrows on computers only, autoplay, swipe stop, off-screen hold and
  restart on return (the test pane delivers visibility only while it renders; checked with screenshots forcing frames).
- **2026-10-05, homepage review follow-up (owner, five changes)**:
  1. One heading scale, the opening line largest: opening 32 / 44 / 52px, every section title 26 / 32 / 40px
     (phone / tablet / computer), one block at the end of crown.css (homepage `main` only). Before: opening 23px vs
     „Най-продавани“ 30px on phones, 40 vs 46px on computers. Real preview: all single lines except „Всеки камък има
     значение“ (phone) and the two-sentence custom-order title; the phone pendant stays fully visible above the text.
  2. „Вижте всички бижута“ under the categories → /collections/all (setting all_label), the same button as
     „Вижте всички“ under the bestsellers (phone 345×54px 12px capitals; computer 360×56px 14px).
  3. Newsletter section „Първи научавайте“ switched off (`disabled`, restorable); the footer signup stays.
  4. Custom-order introduction shortened to „Показваме само част от моделите на ателието. Опишете бижуто, което
     търсите, и ще ви отговорим.“ (no repeat of the workshop's „друг камък, метал или размер“); email, Instagram and
     Facebook links kept.
  5. Vendor hidden on the homepage bestsellers cards (the only cards that showed it). The vendor field still says
     „Crown Jewellery“ in admin; it appears only in Shopify's hidden tracking data.
  Phone page 6,201 → 5,887px; page ending (custom order + social + footer) about 2,190 → 1,770px. „Вижте работата
  ни“ and the footer social icons kept. Zodiac behaviour unchanged.
- **2026-10-05, product page (owner, three changes)**:
  1. Computer gallery: Shopify's thumbnail layout (product.json gallery_layout columns → thumbnail): one 835px photo,
     131px thumbnails below that switch it; zoom (lightbox) kept; phones unchanged (swipe, no thumbnails). The info
     column stays sticky beside it (add-to-cart at about 630px on a 900px screen).
  2. Purchase area (crown.css block „Product purchase area“): title 30px phone (26px below 360px, so long names stay
     at about three lines) / 36px computer, price 22px, add-to-cart 54px tall, metal menu full width (was 28rem).
     Button colour, variants (size 58 → variant updates), size guide and Judge.me stars unchanged.
  3. Lower order in product.json: purchase → enquiry form → Judge.me reviews → „Може да ви хареса“ → „Наскоро
     разгледани“ → social. „Попитайте за това бижу“ still jumps to #zapitvane; recently viewed collapses to 0px for a
     first visit (no gaps).
  Real preview 320 / 375 / 1440. Product descriptions, photos, prices and availability left for the data cleanup.
- **2026-10-05, product cards (owner, three changes)**:
  1. Square frames: collection.json image_ratio adapt → square (the homepage row was already square); card photos
     fitted inside (object-fit contain) on a white frame, never cropped. Rows now align (names at one height).
  2. Phones: the grid keeps the page's 15px margins with a 12px gap (**reverses** the 2026-10-04 edge-to-edge 4px
     grid; way back: delete the „Product cards, second pass“ block in crown.css); words aligned with the picture.
     Names 17px on phones (16px below 360px; 18px gave four lines to a long name at 375) / 20px from 750px; prices
     17px. Swatches fit at 320.
  3. „Изчерпано“ 11px with tighter padding (96×25 → 78×20px at 375).
  Real preview 320 / 375 / 1440; filters, sorting, trails, swatches and links unchanged; product data and admin sorting
  untouched.
- **2026-10-05, cart drawer and /cart (owner, four changes; cullinan-cart.css, main-cart-items.liquid)**:
  1. /cart matches the drawer: the quiet square quantity box and the „Общо“ row (small-capitals label left, amount in
     Prata 22px right, delivery note under it).
  2. −, number and + are 44px squares (box 132×44px) in both; „Премахни“ a small underlined word with a 44px tap
     area, 2rem from the box (below it on /cart phones).
  3. „Към плащане“ 54px (was 48), colour and hover unchanged. Drawer list takes its own height (flex 0 1 auto,
     min-height 0): short carts have the totals right under the pieces; long lists scroll above a visible footer.
  4. /cart prints the unit price only from two pieces up („€200 за бр.“, the drawer's existing string); at one piece
     the line total says it once.
  Not copied to /cart: the drawer's „Връщане до 14 дни …“ and „Наложен платеж …“ (still flagged, tasks A2 / returns).
  Real preview 375 / 1440: empty, one item, quantity 1→2, six lines (scroll), four removals, minus, empty again,
  in the drawer and on /cart, through the real controls; cart API only to fill test carts, emptied afterwards; no
  checkout opened. Data quirk seen: two lines read „14К жълто злато · Размер 53“ (variants differing only in the
  hidden colour option).
- **2026-10-05, fifth round (owner)**, real preview at 320, 375 and 1440 (no sideways scroll):
  - „Най-продавани“ confirmed live.
  - Category slider (phones): circular 44×44 arrows (disabled faded) and line indicators between them; active line
    #E6BAB9 (the Add to cart pink), others faint; each line a 44px button; updates on swipe, arrows and taps. Links
    still aligned (467 / 411px). Desktop grid unchanged.
  - Product rows on phones/tablets: arrows on the title row at the right (lifted out of the slider, title keeps
    10.4rem free); „Може да ви хареса“ wraps to two lines clear of them; Наскоро разгледани already did this.
  - Workshop slides: photos per slide, independently; phones show the photo (4:5) above the text; editor-only
    labelled placeholders for missing photos; storefront text-only for those. Checked with a stand-in in the browser
    only (no real photo exists).
  - Reviews: design unchanged (local mock only); peek on phones still not built — needs a workaround beyond
    Judge.me's Testimonials carousel; awaiting the owner's go-ahead.
- **2026-10-05, fourth round (owner)**:
  - Product row heading „Най-продавани“ (owner's wording; the owner's editor save had not reached the draft theme,
    so it was set in the template). Flag stands: the row lists the catalogue, not sales.
  - Phone category slider after Cartier's mobile service cards (stacked cards there: a 3:5 photo, centred small-caps
    title, short text, underlined link): 4:5 photo, centred name and sentence, underlined link with a 44px tap
    height pushed to the bottom so every link aligns (467px at 375, 411px at 320, all six slides), a pale-marble band
    (#F3EBE6), outlined 44×44 arrows with a faded disabled state. Real preview at 375 and 320: no sideways scroll.
    Desktop grid unchanged.
  - Reviews: Judge.me Testimonials carousel styled (square, Jost 18/16px, rose gold, outlined arrows, centred
    heading). Checked on a LOCAL mock built from Judge.me's real markup and stylesheet (version 771) with labelled
    test text only; the storefront section stays hidden. Limit: the Testimonials carousel shows one card and fades —
    no peek of the next card without overriding Judge.me's script; the free Cards carousel shows one whole card on
    phones too.
- **2026-10-05, reviews wiring (owner)**: owner added Judge.me's Testimonials carousel; its sample reviews switched off,
  English header blanked, colours set to ours. Product rating moved under the title, linked to the Judge.me widget,
  hidden without reviews (the empty-stars fallback removed). Real preview at 375 and 1440: reviews section and hero
  line hidden, no product stars, one widget with „Напишете отзив“, no duplicate badge. Populated states only tested
  offline (liquidjs).
- **2026-10-05, third round (owner)**, checked on the real preview at 375 (and 320) and 1440:
  - Workshop on phones: button on its own row, „Опишете своето бижу“ under it, arrows and step marks one centred row;
    all four slides fit at 320. Slide 1 (longest) sets the section height, so shorter slides leave space above the
    arrows — kept to avoid the page jumping between slides. The owner's reference screenshot did not arrive.
  - Categories on phones: a slider with name, one short sentence (drafted from site facts only) and a button; all six
    links return 200 with products. A first version widened the page to 1558px (Dawn's absolutely positioned
    visually hidden text escaped the scroll track); fixed with `position: relative` on each slide.
  - Judge.me check: free plan includes the review widget, star badge, cards/testimonial/video carousels, reviews
    grid, trust badge, medals and a basic reviews carousel; not the pop-up/sidebar, AI summary, review snippets or the
    „Happy Customers“ all-reviews page. Shop-wide average and count exist as `shop.metafields.judgeme.all_reviews_rating`
    / `all_reviews_count` (our store's own Judge.me settings already use them for its all-reviews badge).
  - Hero rating line built (setting, hero only); homepage reviews rebuilt around a Judge.me app block; both read the
    same count. Verified hidden at 0 reviews on the preview; populated states tested with liquidjs mocks only.
- **2026-10-05, second round (owner)**, each checked on the real preview at 375 and 1440:
  - Categories: two-column square grid on phones (167px tiles; section 1552 → 655px), names only; taglines removed at
    every size (cleared from the six blocks; the setting stays). Computer tiles unchanged.
  - Product row heading „Бестселъри“ → „Нашите бижута“ (it shows the catalogue, not sales). Products and square frames
    unchanged.
  - Header menu: the 0.25rem lift on hover, focus and open dropdown removed (it was what moved the words; the weight
    never changed); a 1px underline marks hover, keyboard focus and the current category, menu words and dropdown
    links alike. Checked with a real hover and real Tab presses: underline on, position unchanged (468, 68.6).
  - Product-row arrows (featured-collection rows and Наскоро разгледани): caret 0.6 → 0.8rem, full ink; disabled 25%;
    44×44 targets. Gallery and reviews arrows unchanged. Counter still hidden.
  - Workshop slides linked: Пръстени, Висулки, Обеци, all — „Вижте пръстените“, „Вижте висулките“, „Вижте обеците“,
    „Разгледайте бижутата“; each link returns 200 with products (1, 1, 1, 4).
  - Three template pushes dropped again and were re-sent with a byte change.
- **2026-10-05 (owner)**, checked on the real preview:
  - Homepage product row renamed „Избрани бижута“ → „Бестселъри“; same products (collection all) and layout. **Flag: not
    based on sales** — the store has no orders; the row shows the whole catalogue. The name was „Избрани бижута“ for that
    reason (2026-10-04); revert or switch to a curated/sales-based collection once orders exist.
  - Workshop slides on phones: title 22px, step 11px, heading 20px, text 15px, a 44px compact button, tighter gaps;
    section 547 → 477px tall at 375. Photo layout (previewed with stand-ins in the browser only): photo 345px first,
    controls, text, button. Computer and tablet unchanged.
  - Categories on phones: reviewed, not changed (see docs/tasks.md J).
- **Evening round (owner)**, each verified on the real preview at 375 and 1440:
  - Social band wording: „Още от нашите бижута“ / „Разгледайте снимки и видеа във Facebook и Instagram.“ (product pages
    and the footer's social block on other pages); links kept. CLAUDE.md gains one line on how Bulgarian copy should read.
  - A Shopify theme-editor save (b403e0c) had written back an older `main-product.liquid` without the per-variant stone
    rule (that push had been dropped); restored from 24f556f.
  - Workshop slides show without photographs in a text-only layout (photos all or nothing); „Занаят с история“ switched
    off on the homepage; section title 26–40px.
  - Контакти: the picture behind the Facebook/Instagram buttons now starts at the footer's top edge (the strip was 16px
    on a computer, 7px on a phone); words unmoved.
  - Product rows: the „1 / от 4“ counter hidden visually; arrows checked (next asks the right scroll, previous enables).
  - За нас: no promotional social block in its footer; other pages unchanged.
  - Trust slider on phones: cards 82% wide, 16px gap, ~62px of the next card visible; computer unchanged.
  - Rating near the hero: proposal only (`docs/tasks.md` I).
- **Trust row slides on phones (owner)**: after hestiahome.bg's mobile trust row (checked live: a CSS scroll-snap row,
  cards 266px with the next peeking, no dots, no autoplay). Ours: one card per screen, a small dot indicator,
  keyboard scrolling, no autoplay. Computer and tablet unchanged. Verified on the real preview at 375 and 1440 (dot
  and key navigation checked by recording the requested scroll targets: the pane runs no animation frames).
- **Social wording (owner)**: product pages read „Вижте бижутата в действие“ / „Разгледайте още снимки и видеа на
  нашите бижута във Facebook и Instagram.“. To keep „Вижте работата ни“ on the homepage only, the footer's social
  block on other pages (collections, За нас, search) now uses the same new words — a reading of "homepage only"; way
  back: `social_heading` / `social_text` in `sections/footer-group.json`. Контакти unchanged.
- **Product buying information (owner)**: „Начини на плащане“ accordion and the courier trust line removed; couriers
  stay in „Доставка и връщане“. Spacing even (18–25px) at 375 and 1440 on the preview. Payment and returns unchanged.
- **Product enquiry test passed (owner, real Shopify data)**: the email arrived and its link opened the selected
  metal and size. Контакти form also tested and working (owner). Open: the gold named twice in variant titles (Admin data). Size „54 55“ fixed by the owner: sizes 53–60, 128
  variants, all buyable; size 53 has no variant pictures yet (checked on the preview).
- **Workshop slides built (owner approved the layout)**: one section, up to four slides, owner's shorter copy, links
  chosen in the editor only, hidden from visitors until every slide has a photograph and a heading; the old story band
  stays until then. Checked locally (real Liquid via liquidjs, real CSS/JS in a mock with generated pictures, 1440 and
  375); **not visible on the real preview until photographs are uploaded**.
- Specs, third pass **(owner)**: stone fields stop falling back to the product once any variant has stone data;
  single-variant products read the variant first. Substituted-data tests only (15 checks).
- Docs correction: the product page has had no copy of the FAQ since 2026-10-03; the theme guide said otherwise.
- Workshop story proposal (one section, four slides) recorded in `docs/tasks.md` G; not built.
- Two template pushes dropped again (sent within a minute of another push); re-sent with a byte change.

## 2026-10-04 — documentation reorganised
- CLAUDE.md archived verbatim as `docs/archive/CLAUDE-original.md` and rewritten as a short entry point; current
  design system, theme guide, this changelog and the task list split into `docs/`.
- The "fourteen luxury rules" of the old file are reframed as observations from the reference research, not
  universal rules (owner's brief). moonmagic is no longer the default reference; references are chosen per question.
- The unqualified „Връщане до 14 дни“ card and product line removed until the returns policy for made-to-order
  pieces is confirmed **(owner)**; trust band now fits any number of cards. Existing returns wording flagged
  (`docs/tasks.md`).
- Verified on the new preview link (desktop and phone): trust band, hero, square buttons, whole-number prices,
  product phone link and trust lines, footer note, Контакти shop row. Found: the phone hero picture does not fill its
  square (logged, not fixed in this documentation stage).

## 2026-10-04 — wave 2: trust and consistency **(owner: "everything", Hestiahome's trust method)**
- Capitals strip under the hero hidden; the benefits row redesigned as a **trust band** of icon cards and moved under
  the hero (cash on delivery, Econt/Speedy delivery, engraving and care). Free delivery left out: terms unknown.
- **Square buttons** (`buttons_radius` 40 → 0) and one size from 750px (5.6rem, 14px capitals); hero button 34rem.
- Filter/sort bar restyled; empty category tiles in the hero gradient; footer link column gains a **note** (shop address
  and hours); Контакти shop row gains hours; product page gains **trust lines** under the button.
- Homepage order: hero, trust, pieces, categories, stones, story, reviews, custom request, social, newsletter.
- Fonts kept (Prata + Jost) on evidence.
- Mistake fixed: an icon value (`ring-tools`) not in the section's option list; `tools/validate-templates.mjs` added.

## 2026-10-04 — wave 1: the luxury goal **(owner: luxury jewellery at a high price; change any page)**
- Reference research (Tiffany, Van Cleef & Arpels, Ole Lynggaard, Pomellato, Jessica McCormack, Mejuri, Catbird,
  Kirkorian Diamonds, Aristo, ASTO Gold; Cartier and Bulgari unreadable).
- Whole-number prices (`money_without_trailing_zeros`); buy-box price 22 → 18px, cards 18 → 15px.
- Hero heading 40px max; hero with the owner's first photograph (pendant positioned at 50% 70%, light words at the left
  over a gradient on computers).
- „Най-продавани“ → „Избрани бижута“ (nothing has sold); silver banner and „Ново при нас“ hidden; stones lead with
  diamond; top bar „Ръчна изработка от 1991“; first-screen claims as specifics (later replaced by the trust band).
- Контакти shop row and footer link; **order by phone** product block.
- Engraving confirmed as offered **(owner)**.

## 2026-10-04 — direction C rounds
- Round 2: rope line removed **(owner)**; footer on scheme-5 with `#CDB5A8` hairlines; product social band to scheme-6;
  hero button red → ruby `#D62246`; headings +21% ink (0.012em stroke) **(owner asked ~20% bolder)**; phone product
  pictures larger (rows 240px, grids 186px); menu dropdown/drawer on scheme-6; phone menu words in Prata;
  `image_marquee` hidden.
- Direction C applied **(owner chose "Мрамор")**: marble and rose-gold schemes, rosewood buttons, Prata headings in
  sentence case (self-hosted), espresso newsletter, warm empty slots. (Rope line: superseded the same day.)
- Custom-request band and the Identity directions board built after the owner said the site felt too close to
  moonmagic (all homepage sections had a twin on theirs).

## 2026-10-03
- Story bands merged into one "facts as a list" band; За нас texts shortened **(owner)**.
- Reviews section (hand-filled, draft-only samples), cart drawer redesign, header menu redesign (no underline, black on
  hover, lift, corner picture), breadcrumb, buy box tightened, colour row hidden wherever a material names the colour,
  card circles pick the variant whose material names the colour, zoom viewer, titles at 550 (superseded by Prata).

## 2026-10-02
- Product gallery as square tiles; product cards three across; accordion arrow chevron → minus; Начини на плащане tab.

## 2026-10-01
- Judge.me installed by the owner (free plan) and restyled; recently viewed row; buy-box text black, metal before size;
  stars above the title; footer text black; product-page social band; narrow-phone fixes.

## 2026-09-28 to 09-30
- Options as words on the product page, circles on cards; colour option hidden when covered by material; Add to cart
  matched to moonmagic (later smaller) with pink hover; made-to-order line; express checkout button removed
  **(owner)**; stones row built and reworked (phone looping carousel); new-arrivals banner; FAQ rebuilt; ring-size
  answer researched; quantity selector removed **(owner)**; stock not counted (continue selling) **(owner, in Admin)**.

## 2026-09-20 to 09-27
- Silver banner (words over a full-bleed picture); hero button bright red **(owner)** and rectangular; buttons a pill
  site-wide **(owner; superseded 2026-10-04)**; hover lift; button sizes matched to moonmagic (superseded on computers);
  product page built on Dawn with a specs block from metafields; card swatches swapping picture and price; product row
  sized to moonmagic.

## 2026-09-13 to 09-19
- Self-hosted Jost with Cyrillic after finding Shopify's fonts have none (superseded for headings by Prata); За нас and
  Контакти pages; top bar layout and hide-on-scroll; footer link columns and newsletter; phone hero with words below the
  picture; pink panels (superseded); image marquee; social follow section.

## 2026-09-06 to 09-12
- Fork of Dawn 16 connected to Shopify; first palette and fonts (settings file was being rejected until values were put
  inside their ranges); hero words over the photograph agreed as the first exception; name back to Cullinan Jewellery.

### 2026-10-27 — Homepage band: zodiac words
Owner: „this section have to be for zodiac signs“, then „what i meant is for the text don't change anything else“.
The gift-guide-style band (`sections/cj-gift-guide.liquid`) keeps its look; only its words changed in
`templates/index.json`: „Вашият знак“ / „Бижута по зодия“, a sentence about the zodiac pieces, the button
„Намерете своята зодия“ linking to `/collections/зодии`. Added with it, because of the no-empty-links rule: while the
linked collection has no pieces the button shows „Очаквайте скоро“ instead (as the category boxes do). The 12-sign
zodiac slideshow stays switched off.
Same day, after the owner's preview: "object-position:" showed as text where the photo is (the `prepend` filter
inside `image_tag`'s arguments applied to the whole tag; the focal point is now assigned first). Heading and sentence
smaller (title clamp 3–4.6rem, first line 2.2–3.4rem, sentence 1.7rem; phone 2.8 / 2 / 1.5rem). Sentence now
„Знакът, под който сте родени, винаги близо до сърцето.“ (owner: short, to touch the soul, no atelier facts).

### 2026-10-27 — Homepage: Вяра и закрила band (mirror)
Owner: „the same section but a mirror one but for Вяра и закрила“, between „Всеки камък има значение“ and „Как се
ражда едно бижу“. `cj-gift-guide` got a „Words on“ setting (left / right); right puts the words, the button and the
shade on the right on computers (phones unchanged). Homepage section `faith_band`: „Знак на вяра“ / „Вяра и закрила“
/ „Малък знак, който да ви пази всеки ден.“ / „Разгледайте колекцията“ → `/collections/вяра-и-закрила`; the
collection is still empty, so the band shows „Очаквайте скоро“ until pieces are added. No photo yet (espresso band).

### 2026-10-27 — „Разгледайте по категория“: six tiles; Вяра и закрила band mirrored on phones
Owner: remove Зодии, Вяра и закрила and Камъни from the category boxes (computer and phone; both now have their own
homepage bands or menu entries), Аксесоари in Вяра и закрила's place. Order now Пръстени (tall), Обеци, Висулки,
Аксесоари (tall), Гривни, Комплекти: four columns on computers, the boxes kept at the approved size (258px at 1440px)
with the band centred. Way back: the removed blocks were t8 „Вяра и закрила“ (tall, „Кръстове и символи на вярата.“,
/collections/вяра-и-закрила, „Вижте колекцията“), t7 „Камъни“ („Всеки камък има своето значение.“, /collections/камъни,
„Вижте камъните“), t5 „Зодии“ („Бижу с вашия знак.“, /collections/зодии, „Вижте зодиите“); Аксесоари was standard and last.
Вяра и закрила band on phones: words aligned right (owner: „I want it mirrored“; the zodiac band's are on the left).

### 2026-10-28 — Stones as a product option („like glamira“)
Owner: stones on the product page like glamira.bg; first white and green zircon, same price; the colour circles stay,
taken from the material. Shopify allows three options, and rings already had size, material and colour, so products
with stones drop the colour option (it only repeated the material).
- `snippets/cj-metal-swatch.liquid` (new): the colour option's circle pictures (Files by name) for a material value;
  silver a plain grey. `swatch.liquid` draws it when a value has no swatch (`metal:`).
- `card-product.liquid`: no option with swatches → the circles come from the material option (picks that material's
  variant and photo, as before).
- Product page (`product-variant-picker.liquid`, `product-variant-options.liquid` 'stone'): an option named Камък /
  Камъни / stone / gem is drawn as picture tiles (`assets/cj-stone-tiles.css`: square tiles, picture over name, the
  chosen one framed in espresso; glamira looked at 2026-10-28: 7 stone tiles in a grid, dark frame). Order: metal,
  stone, size. Pictures: the option's own swatch picture if it has one, else `snippets/cj-stone-picture.liquid` (menu
  stone files by the words in the value; green zircon uses the emerald picture until its own is uploaded). The metal
  menu's dot falls back to the metal circle.
- Products that still have the colour option look exactly as before (checked on the preview: metal dot, 16 cards
  with circles). The new path is untested until a product has a Камък option.

### 2026-11-02 — Homepage trust row: five new promises
Owner: remove Наложен платеж / Доставка с Еконт и Спиди / Гравиране и грижа and put Сертификат, Ръчна изработка (with
„На пазара от 1991 г.“ under it), Връщане и замяна (icon: a calendar with 14), Преглед и тест, Гаранция, made like the
row being replaced. Same section (`icon-benefits`), same filled ruby cards, lifts and phone slider; five boxes in one
row on computers. New icons in `snippets/icon-benefit.liquid`: calendar-14 (the number drawn as strokes), magnifier,
shield. Words: „Всяко бижу получава индивидуален сертификат.“ / „На пазара от 1991 г.“ / „14 дни, за да върнете или
замените бижуто.“ / „Отворете и пробвайте бижуто, преди да платите.“ / „Всяко бижу е с гаранция.“ The facts are the
owner's (CLAUDE.md updated); warranty length and return conditions are not stated. Way back: the old blocks were b1
cash „Наложен платеж“ / „Плащате в брой, когато получите пратката.“, b3 delivery-van „Доставка с Еконт и Спиди“ / „До
офис или адрес в цялата страна.“, b4 engraving-pen „Гравиране и грижа“ / „Гравираме по желание, почистваме и
ремонтираме.“
Same day, owner: „make everything cool“; the lines under the headings now: „Всяко бижу идва със свой сертификат.“ /
„Създаваме бижута от 1991 г.“ / „14 дни, за да решите спокойно.“ / „Пробвайте бижуто, преди да платите.“ /
„Спокойствие с всяко бижу.“
Order (owner's OK): Ръчна изработка, Сертификат, Преглед и тест (the middle on computers), Връщане и замяна,
Гаранция — the customer's questions in turn: who made it, is it real, what if something goes wrong.
Sizes (owner: computer bigger „but not too much“, phone icon and text a little bigger): computers about 15% larger
(circle 64px, icon 30px, heading and sentence 16px, more inner space); phones circle 56px, icon 26px, heading 14px,
sentence 15px. Last block of `assets/section-icon-benefits.css`.
Owner: „спокойно“ / „спокойствие“ repeated in the last two boxes. Kept in Връщане и замяна („14 дни, за да решите
спокойно.“, where it fits best); Гаранция now „Грижим се за бижуто и след покупката.“ (the atelier cleans and repairs
pieces after a sale).

### 2026-11-02 — „Вижте работата ни“: the follower line
Owner: replace „Последвайте @cullinan_jewellery.bg за нови модели и снимки от работата в ателието.“ with something
like „над 2000 човека ни следват“ (owner's figure). Now: „Над 2000 души вече следят как се раждат нашите бижута.
Станете един от тях.“ Homepage only; the footer's own text is unchanged. Update the number when it grows.

### 2026-11-02 — Promise band (after beornare.com)
Owner: beornare.com's band (under the product and on the homepage: three thin icons, bold capitals, a light line on
a warm peach band) „with our font and background color“: precious metals that are kind to the skin, 14 days to
return, free delivery by order value (amount to be decided). New `sections/cj-promise-band.liquid` +
`assets/section-promise-band.css`: soft blush scheme-2, espresso line icons (no circle, unlike the ruby trust row),
Jost capitals. On the product page right after the product, on the homepage before „Вижте работата ни“. Words:
„Благородни метали“ / „Истинско злато и сребро, нежни към кожата.“; „14 дни за връщане“ / „Не е точно за вас?
Върнете го до 14 дни.“; „Безплатна доставка“ / „Подаряваме доставката при по-голяма поръчка.“ No „без алергии“
claim until the atelier confirms the alloys are nickel-free; no amount until the owner sets one (Shopify shipping
must match).
Second round (owner): the band touched the section above → 5.6rem space above and below (4rem on phones); background
champagne sand #EFE3D3 instead of blush (a CSS override in `section-promise-band.css`; remove it to go back); icons
44px, heading 18px, line 17px on computers (phones 40 / 16 / 15px); new icons gold-bars (three stacked bars, two
sparkles) and delivery-truck (truck with a heart, speed lines) in `icon-benefit.liquid`; phones: two items at a time,
swiped, with two long thin arrows under them as beornare.com (`assets/promise-band.js`, <promise-slider>).
Third round (owner's screenshots): the gap still was not there, because Dawn's `.section + .section` (spacing 0) beat
a one-class rule; now `.shopify-section.section.section-promise-band`. The band is lower (32px inner space on
computers, 28px on phones). Phones: the arrows replaced by beornare's line — a light track with a dark part sized to
the share in view, moved as the row scrolls (`assets/promise-band.js`).

### 2026-11-02 — Footer Instagram and Facebook icons in circles (after birse.bg)
Owner: the small icons under the newsletter like birse.bg's footer, in circles with a background. birse.bg blocks the
browser (Cloudflare), so the size is our own: a 4.4rem espresso circle with the icon in white at 2rem; on hover or
focus it fills with Facebook blue or Instagram's gradient (as the big footer buttons) and lifts. The big „Последвайте
ни“ / „Харесайте ни“ buttons are untouched. `assets/crown.css` „Round buttons“; way back: delete that block.
Same day, owner: the circles a little smaller: 4.4rem → 3.8rem, icon 2rem → 1.8rem.
Then, owner: only the circle smaller, the icon stays as it was: icon back to 2rem.
Then, owner: the Facebook icon „like birse“: the round buttons under the newsletter now show the bare „f“
(`assets/icon-facebook-f.svg`, chosen in `snippets/social-icons.liquid` for the `footer-subscribe__social` row only);
the logo with its own circle stays everywhere else. birse.bg was still blocked, so this is the usual bare „f“ of
round social buttons. Way back: remove the if in the snippet.

### 2026-11-02 — Phone categories like glamira.bg's „Колекции“ **(owner)**
Owner (with screenshots of ours and glamira's): the phone „Разгледайте по категория“ like glamira's „Колекции“, their
background, our font. Measured at 375px: white band, 24px heading left, 14px paragraph and underlined link, then a
sideways row of 290 × 400 photos 6px apart, each with its name (24px), one line and an underlined link, no arrows.
Ours, phones only: white band, heading 2.4rem Jost 500 left, a new „intro“ setting (phones only) with the
„Вижте всички бижута“ link under it (the link at the bottom is hidden on phones), the sideways slider again in place
of the 2026-10-22 vertical gallery (reversed at the owner's request), slides 77% wide at 29:40, name 2.4rem, the
tile's subline, the tile's button words as an underlined link; empty categories „Очаквайте скоро“. Computers
unchanged. `section-category-mosaic.css` „Phones like glamira.bg“; way back: delete that block (the gallery returns)
and empty the intro.

### 2026-11-03 — Fluid sizes, on the branch `fluid-sizes` only **(owner)**
Owner: sizes in % so every device gets the best size, tried apart from the draft first. Branch `fluid-sizes`, to be
connected as a second unpublished theme. (1) The root size in `layout/theme.liquid` is fluid: 10px as before on a
375px phone and on 750–1440px screens; 9.3px at 320, 10.2 at 390, 10.5 from 414 to 749; 10.8 at 1680, 11.7 at 1920,
12 from 2160; half percentage so a larger text setting still enlarges it. (2) `tools/px-to-rem.mjs` turned the 56
fixed px sizes of 3px or more left in CSS declarations into rem (hairlines, breakpoints and comments untouched).
(3) 207 section spacings written from settings (padding, margins, gaps, page-section and grid spacing) from px to
rem. Image `sizes` and logo widths stay px. Way back: do not merge the branch.
Merged into `main` on 2026-11-03 at the owner's request („i like it put it in the main draft“). The branch and its
draft theme stay as the experiments theme (`docs/theme-guide.md` §1). Way back: revert commit 4164af52.

### 2026-11-03 — Black bar while scrolling down, header while scrolling up **(owner)**
Owner: scrolling down, the white header should go and only the black bar show; scrolling up, the header comes back
and the black bar goes. At the top of the page both show. The bar is sticky again; `cj-scroll-down` / `cj-scroll-up`
on <html> from the script in `sections/announcement-bar.liquid` slide one or the other away (0.3s; none with reduced
motion); the header stays while one of its menus is open or a key has focus in it. Reverses 2026-10-13 („Top bar and
sticky header“ in crown.css); way back: delete the 2026-11-03 part of that block and `watchScroll`.
Same day, owner's screenshot at 1920px: scrolling down, half the header stayed over the black bar (the header is
layered above the bar on computers and moved only by its own height). It now moves by its height plus the bar's.

## 2026-11-08: red set earrings and pendant; new colours on sets 13 and 14

- Sets 13 (9 pendants) and 14 (pearl pendant and studs) moved to the standard yellow, rose and white with
  `recolour-piece.cjs` (owner's go-ahead); old files in each piece's `чернови/преди цветовете 2026-11-08`. Worn photos not
  touched. The pearl pendant's white 02 now has the same size as its yellow and rose (it was about 4% larger).
- `recolour-piece.cjs`: `--stone` now protects pearls in yellow and rose too; `--pearl-reflect` for pearls that mirror the gold.
- Red set: earrings (the pair) and pendant (01 stone facing the camera, 02 from the side) made and saved in every metal,
  9 credits. New: `tile-shadow-even.cjs` (background one colour, whole shadow kept), `metals-from-yellow.cjs` (all metals of a
  new piece). The neck and ear photos wait for the measurements from the owner.
- The photos' claw tips are rounder and the stone brighter than the real piece; the owner saw this and approved them.

## 2026-11-23 — Collection filters (admin, Search & Discovery)

Owner: "we don't have any" filters; approved installing Shopify Search & Discovery; "look at another websites of the
big brands and add for our things". Set up in the app (admin settings, no theme code): Вид бижу (Product type),
Метал (option „Jewelry material“), Камък (product metafield: Перла, Циркон, Червен циркон), Размер на пръстена
(option „Ring size“, 53–60), Цена, Наличност. On the draft /collections/all Вид бижу, Метал, Камък and Цена show;
checked 2026-11-24: the ring size filter shows on ring collections only and „Наличност“ stays hidden, both by the owner's rules of 2026-10-05 in snippets/facets.liquid, which also fixes the order on the page (Цена, Метал, Камък, Размер, then Вид бижу) whatever the order in the app. Limits: one product names
its metal option „Материал“, ring sizes sit under three option names, few products have a stone value. Way back:
remove the filters in Search & Discovery → Filters.

## 2026-11-24 — Collection extras, fourth round (owner)

Owner: the tick circle at the end of a collection "like moonmagic"; on a phone the tiles „Купувайте спокойно“ and
„Качество във всеки детайл“ placed like moonmagic's; the phone strip of three "too rough".
- Tick: moonmagic's measured circle (34px, 1.25px black ring, bold black check, 10px above the words; button 20px below).
- Phone tiles: one product's place in the two-column grid (moonmagic's promo box, title 12px on a phone); before, the
  whole row. Smaller words and icons, one column of four.
- Phone strip: three rows under each other, icon left, small spaced heading and the line under it in normal letters,
  hairlines between. A space added after each heading so the words don't run together when copied or read aloud.
Way back: delete the "fourth pass" block at the end of assets/crown.css.

## 2026-11-24 — Top bar flag removed (owner)

Owner: "the flag in the black bar i want it to be removed". Both flags in sections/announcement-bar.liquid are gone
(the one before the rotating message on computers, the one inside each message on phones and tablets). The flags in
the computer menu and the phone menu stay. The crown.css „Top bar flag“ rules are left (they style nothing now).
Way back: restore the two svgs from commit before this one (2026-10-13 entry).

## 2026-11-24 — Menu pictures (owner)

Owner: the menu's empty picture under „Пръстени“ and „Гривни“ gets the category photos; "use the main ones that
are not zoomed in ... even if they are cut off they will just be zoomed in". The two „Mega menu image panel“ blocks
in sections/header-group.json now use the homepage tiles' computer photos (home-tile-rings.jpg,
home-tile-bracelets.jpg), cropped to the menu's 16:9 by object-fit; the phone menu's tiles use the same blocks.
Way back: remove the two "image" lines (or clear them in the theme editor, Header → the two blocks).
Same day, second step: four more blocks, Обеци, Висулки, Комплекти, Аксесоари, with their homepage tile photos
(computer versions), so every category that has a homepage photo has it in the menu too; Камъни, Зодии and Вяра и
закрила have no homepage photo and stay without a picture. Way back: delete blocks mega-promo-earrings, -pendants,
-sets, -accessories.
Same day, third step (owner: "maybe you were right ... it cuts a lot of the picture"): the computer menu's picture
is square instead of 16:9 (crown.css „Menu picture square“), so the square photos show whole. Way back: delete that rule.
Same day, fourth step (owner: "add a box for Вяра и закрила too"): block mega-promo-faith with the homepage faith band's
phone photo (home-faith-band-phone.jpg; the wide computer band would lose the angel or the cross in a square), label
„Всичко във Вяра и закрила“ as the menu's own first link. Way back: delete that block.
Same day, fifth step (owner: boxes "too big", the label under the picture should lead to the whole collection, for
every collection): the computer menu picture is 26rem square instead of the column's full width; the label under it
(„Всички пръстени“, „Всички обеци“ ...) is underlined with an arrow, and the picture and label together link to the
whole collection. Камъни and Зодии have no picture yet, so nothing is drawn there. Way back: delete crown.css
„Menu picture smaller“.
Same day, sixth step (owner: the smaller picture "looks really bad", "do whatever you think is best"): the computer
menu picture became an editorial card after Tiffany's and Van Cleef & Arpels' menus: the column's full width at 4:3,
the collection's name in white spaced capitals with a thin arrow on a soft dark fade at the photo's foot, no grey line
above, a slow 4% zoom and the arrow moving on hover, a fade-in when a category opens (none with reduced motion).
crown.css „Menu picture, editorial card“. Way back: delete that block (the small square with the underlined label returns).
Same day, seventh step (owner: "check if everything is good ... if a picture looks bad try fixing it"): checked on
the draft. Computer: per-photo crops so every piece sits above the name (Пръстени 45%, Висулки 85%, Комплекти 75%,
Аксесоари 58%, the rest 30%). Phone: the photos had made the menu 626px wide on a 375px phone (the grid column grew to
the tile row); fixed with min-width 0 on .menu-drawer__navigation. Way back: delete those two crown.css blocks.
Same day, eighth step (owner: Аксесоари "a little bit up" so the rose's leaf is at the edge and the bullet shows;
Комплекти "in the middle", all pieces seen, zoomed close to the edges; "everything else is good"): Аксесоари at 61%;
Комплекти drawn at 120.3% of the card, moved 12.8% left and 27.1% up (measured on the original). Way back: delete the
„owner's corrections“ block in crown.css.

## 2026-11-24 — More collections in the menu (owner, admin only)

Owner: "add in the collections more collections like in комплекти ... комплекти с перли комплекти с циркони ...
add for all the others"; then "in bracelets add твърди гривни, for the pendants remove the second collection the tree
of life, everything else is good and add the jewelry in each collection that it is supposed to be in". Owner's
answers: the white stones of Розетка, Орбита, Капка, Цвят and Листопад are zircons; Колибри's flowers are metal.
No theme file changed; everything is store data.

- **Tags (Products, bulk add):** „Циркон“ on the 14 pieces of those five sets (Циркон now on 27); „С камъни“ on the 32
  pieces with stones (21 set pieces, Куршум, Корона, Заедно, Вихър, Искра, Роса, Съзвездие, Игла за вратовръзка, Роза,
  Панделка, Червен конец – цвете, Червен конец – кръст с камък); „Природа“ on six pendants (Дърво – сърца / възел /
  бели листа, Пчела, Колибри, Детелина; not the red-thread tree bracelet).
- **New automated collections (all conditions):** Пръстени с камъни (type Пръстен + tag С камъни, 12), Пръстени без
  камъни (type Пръстен + tag is not С камъни, 2: Зърна, Мъниста), Пръстени от комплекти (type Пръстен + tag Комплекти, 6),
  Вдъхновени от природата (type Висулка + tag Природа, 6), Висулки с камъни (type Висулка + С камъни, 8), Висулки от
  комплекти (type Висулка + Комплекти, 7), Зодии – монети (tag Зодии + title contains „монета“, 10), Зодии – ажур (title
  contains „ажур“, 12), Червен конец (tag Червен конец, 14), Твърди гривни (type Гривна + tag is not Червен конец, 1:
  Дантела), Брошки (type Брошка, 2), Игли за вратовръзка (type Игла за вратовръзка, 1).
- **Duplicates by mistake:** Комплекти с циркони (17) and Комплекти с перли (3) already existed; the two made today got
  the handles комплекти-с-циркони-1 and комплекти-с-перли-1. The menu links to the originals. The two copies wait for
  the owner's OK to delete.
- **Main menu (Online Store → Navigation):** Пръстени + С камъни, Без камъни, От комплекти; Висулки + Вдъхновени от
  природата, С камъни, От комплекти; Комплекти + С циркони, С перли (typed links, percent-encoded, to the originals);
  Гривни + Червен конец, Твърди гривни; Зодии + Монети, Ажур (after Риби: the admin's drag could not be done from here);
  Аксесоари + Брошки, Игли за вратовръзка. Обеци unchanged (all seven have stones, so no split). Checked on the draft:
  every new link reaches a collection with products, in the computer menu and the phone drawer.

Way back: delete the new menu items in Navigation, then the twelve collections (and the two -1 copies); remove the tags
„С камъни“ and „Природа“ (bulk) and „Циркон“ from the fourteen pieces of the five sets.
Same day, second step (owner: Монети/Ажур "not that hard to look"; empty collections "write something like
очаквайте скоро"; "delete the copies"):
- Main menu: Монети and Ажур moved right under „Всички зодии“ (before the signs). The computer menu shows a sub-list
  of eleven links or more in two columns (crown.css „long lists in two columns“), so Зодии fits without scrolling.
- A collection with no pieces at all shows „Очаквайте скоро“, „Бижутата за тази колекция предстоят.“ and a black
  button „Разгледайте всички бижута“ (sections/main-collection-product-grid.liquid, crown.css „Empty collection“);
  a collection emptied by filters keeps its old message. Applies today to Мъжки пръстени, Диаманти, Сапфири, Рубини,
  Изумруди and the empty stone sub-collections.
- The two copies (Комплекти с циркони / с перли, the automated ones made today) are deleted with the owner's OK; the
  originals (manual, with descriptions, same 17 and 3 pieces) stay and are what the menu links to. Note: being manual,
  they do not take new set pieces by themselves; a new set's pieces must be added to them by hand.
Way back: drag the two zodiac links back down; delete the two crown.css blocks and the cj-soon branch.

## 2026-11-24 — Щипка за вратовръзка and Коледна звезда (owner, admin only)

Owner: "this is щипка за вратовръзка it is not a needle"; "this is not розетка, it is a flower and for christmas is a
star"; chose „Коледна звезда“ (the poinsettia's Bulgarian name).
- Product 26: title „Щипка за вратовръзка“, type „Щипка за вратовръзка“, handle shtipka-za-vratovrazka, new first
  sentence of the description. Collection „Щипки за вратовръзка“ (rule type is Щипка за вратовръзка), handle
  щипки-за-вратовръзка; the Аксесоари menu label is renamed to match.
- Product 25: „Коледна звезда – обеци“ / „Коледна звезда – висулка“, handles koledna-zvezda-obetsi / -visulka.
  The descriptions' first sentence now says the flowers look like stars at Christmas; the pendant's line about
  „шевица и резба“ is removed (it described a rosette). Set collection „Комплект Коледна звезда“, handle
  комплект-коледна-звезда, rule title contains „Коледна звезда –“, description „Комплектът Коледна звезда е …“.
- Every old handle has a Shopify URL redirect (checked: all five old addresses lead to the new pages). The photo
  folder on disk keeps the name „26 Игла за вратовръзка“.
Way back: rename in admin and set the old handles (delete the redirects first in Navigation → URL redirects).

## 2026-11-24 — Computer menu: Монети / Ажур panels, no „Всички …“ beside the picture; earring sub-collections; the shop in the footer (owner)

Owner: "when you click on Ажур it opens another white panel where are all the zodiac signs, the same for монети";
"remove for computer всички пръстени … they are going to use the picture with the text inside … for every
collection"; "in earrings you did not put any other collections"; the footer had the shop's hours under the address,
"or do something else … with better design"; „Магазин“ to the owner's Google Maps place.
- **Монети / Ажур** (snippets/cj-desktop-menu.liquid, assets/cj-desktop-menu.js, crown.css „Монети / Ажур open their
  own panel“): on computers they are buttons with ›; a click replaces the Зодии column with a white panel: „‹ Зодии“,
  the title, the signs in zodiac order (two columns), „Вижте всички“ (the collection). Each sign goes to that sign's
  piece. Built from the collection's pieces (any collection with „зодии-“ in its handle; titles „Овен – …“), so a new
  piece appears by itself: Монети shows 10 signs today (no coin for Везни and Водолей), Ажур 12. Phones unchanged
  (Монети / Ажур still open the collection).
- **„Всички …“ left out on computers** wherever the column ends in the picture with its label: Пръстени, Обеци,
  Висулки, Комплекти, Гривни, Вяра и закрила, Аксесоари. Links are compared decoded (Всички пръстени was a
  percent-encoded link). Камъни and Зодии have no picture and keep their „Всички“. Phones keep every link.
- **Обеци** in Navigation: + С циркони (Обеци с циркони, 6) and С перли (Обеци с перли, 1). Every earring belongs to a
  set, so „От комплекти“ would repeat all seven and is not added.
- **Footer shop block** (sections/footer.liquid, new link_column setting map_link; footer-group.json; crown.css
  „Footer: the shop“): the address with the map pin opens the owner's Google Maps place in a new tab; under it the
  hours (the owner's of 2026-10-04) in two aligned columns. Note format: first line the address, then „Days: time“.
  Reverses part of 2026-11-16 („no hours“) on the owner's word; CLAUDE.md facts updated.
- **„Магазин“** in the computer menu and the phone drawer: the owner's Maps place instead of an address search.
- A push of footer-group.json with raw line breaks was invalid JSON for about two minutes; fixed and re-sent.
Checked on the draft (computer): menu lists as above, the Ажур panel opens and goes back, the footer block shows with
the Maps link. Phone width not checked on screen (the browser window could not be resized).
Way back: delete the two crown.css blocks; revert cj-desktop-menu.liquid/.js to 287d90d5; note back to the address
only and map_link empty; remove the two Обеци items in Navigation.

## 2026-11-24 — Зодии column: Монети and Ажур only, with its picture; footer shop block redone (owner)

Owner: "remove the zodiac signs, they can open them through монети or ажур; add the picture … with Всички зодии
inside and remove the text"; the footer shop block "either remove it or make new text and design … your own".
- **Зодии on computers**: the column shows only Монети › and Ажур ›, then a picture card „Всички зодии“ (new header
  block mega-promo-zodiac, the homepage zodiac photo home-zodiac-band-phone, crop 50% 15% in crown.css). The twelve
  sign links are left out on computers in any column with the sign panels (cj-desktop-menu.liquid, cj_column_flies);
  „Всички зодии“ goes because the picture leads there. The phone menu keeps the signs and gains a Зодии tile in its
  picture row.
- **Footer shop, second version (my design)**: a small spaced „МАГАЗИН“ label; the address on two lines in black; the
  hours a step quieter (Пон – Пет: 9:30 – 19:00, Събота: 10:00 – 18:00, Неделя: почивен ден); „КАК ДА СТИГНЕТЕ“ with
  a thin drawn arrow that moves on hover, to the owner's Maps place. No pin, no table. An empty line in the note
  starts the quieter group. footer-group.json needed one re-send (dropped sync).
Way back: delete mega-promo-zodiac (header-group.json) and its crop rule; remove the cj_column_flies skip; restore
the first version from git (commit 15310ee2's footer-group.json and the crown.css „Footer: the shop“ block of 48a13c78).

## 2026-11-24 — Site check, computer and phone (owner: "check for bugs … if something is not working how it is written, fix it")

Checked on the draft preview (built-in browser, 375px phone and 1024/1440px computer):
- All 179 product and collection pages and every link from the home page, menus and footer open (no 404).
- No page scrolls sideways (home, collection, ring, pendant, cart, contact, about, wishlist, search, policies, withdrawal).
- Product page: metal switch changes photo and variant; add to cart (right metal in the cart); free-delivery bar counts
  down (€360 left after €140); Любими saves and the Любими page lists the piece; „Попитайте за това бижу“ and
  „Напишете отзив“ open; „Прочетете повече“ expands. Phone menu (Зодии sub-list), phone footer accordion, contact
  page rows (Имейл form, Телефон) work. Anchors #vaprosi, #istoriya, #vdahnovenie, #dizain, #materiali, #zapitvane exist.
- Fixed: the product FAQ asked „Как да разбера размера си?“ (pointing at a „Таблица с размери“) and „Може ли размерът
  на пръстена да се промени“ on every piece; pieces without a size option now leave both out (main-product.liquid).
  Way back: render block.settings.content again instead of cj_tab_text.
Found, not changed (owner's data or decision):
- 68 of 87 products are priced €0 in admin (they show €0 and could be ordered for €0), incl. „Най-продавани“ on the home page.
- Collections „asdasdasdas“ (test) and „Kомплекти с диаманти“ (Latin K, a copy of „Комплекти с диаманти“) are published.
- Cart says „С включени данъци“ (Shopify text) although the company is not VAT-registered: accountant's call.
- „Наложен платеж“ is stated on the product page and FAQ; checkout payment set-up is still unverified (tasks A2).
- Console: only the preview domain's own errors (Shop login, cookie banner), none from the theme.

## 2026-12-12 — Лазур – пръстен: gold colours redone (waiting for the owner's OK)
- Owner: "лазур i don't like how the colors are this is for the ring" → asked: the gold colours. The old main photos
  had a lemony yellow, a dull lilac-grey white (band ~202) and a peachy rose; on the hand the yellow band looked pink
  and the rose copper (the AI's gold had the skin's hue).
- Main: gold-standard (yellow/white/rose) on the AI original e19daf1c; every pixel inside a circle round the five warm
  stones that is not gold (hue 22–38°, sat 0.08–0.6) put back from the original, so stones and their rims keep their
  colour and the prongs change; the clear oval de-tinted (was lilac); bg-soft; frame c. check-photo: yellow 217,181,125,
  white 158,153,161 (band ~206), rose 219,161,127 — the same as ring 47.
- Worn (AI 21632c10): BiRefNet outline of the ring (holes filled, right band end added), minus ellipses over the six
  stones; gold-standard --only it (no --turn: the AI gold had skin's hue); white and rose by metal-swap inside it.
- In `Пръстен/чернови` „… - нов цвят 2026-12-12 (чака одобрение)“; the current photos stay until the owner's OK.
- Owner approved („okay they are for upoloading“): moved into the metal folders; old ones in _стари снимки as „28 Лазур пръстен - заменена 2026-12-12 - …“.

## 2026-12-28 — Test theme: new filters and the two cards in the grid
- Owner: "the filters … for phone and computer can we redesign them i want them to look far better", and the same for
  the cards „Поръчайте с увереност“ and „Качество във всеки детайл“.
- Computer: the side column became one row of words; each opens a card (gold and stones as pictures, kinds and sizes as
  boxes, price slider, „Бърза доставка“ as a switch), sorting and the count at the right (idea: Mejuri's row). Without
  the column there is room for four pieces in a row instead of three, nearly the same card size.
- Phone: „Филтри“ opens one sheet from the bottom with every choice on it (before: a list of names, each with its own
  second screen). Search uses the same filters.
- The two cards: own photo (peach box; the jeweller's hands), title and the same four facts as a plain list, no icons or
  frame; two places wide from 1200px. The band „Вие избирате“ has a third copy after the 6th piece for that width.
- Price slider is curved (low prices get most of the line). „Към“ in the price filter is now „До“.
- Files: snippets/cj-filters, cj-filter-groups, cj-filter-price, cj-filter-chips; assets/cj-filters.css and .js;
  cj-tile-box.jpg, cj-tile-atelier.jpg; both sections main-collection-product-grid and main-search; cj-collection-extras.
- Way back: revert the commits „Test theme: new filters …“ to „… phone filter button“
  of this date. snippets/facets.liquid, collection-filters-desktop.js and the old rules in crown.css are still there, unused.

## 2026-12-28 — Test theme: the owner's filters and cards are back, only tidied
- Owner on the entry above: "i didn't mean to add pictures or to cahnge totaly the design". The new filters and the photo
  cards are removed; the side column, the phone drawer and the two framed cards with icons are back.
- On the same design: larger, darker words in normal letters for the choices, 17px circles in line with the plus signs,
  40px price fields, softer lines, a line between the choices on phones; in the cards a larger title, words and icons.
  The top price field shows 3411 instead of 3.411,00. „До“ instead of „Към“ stays.
- Way back: delete the last block of assets/crown.css („a cleaner finish“). The removed design: commits 32ea55aa..5f42c923.

## 2026-12-31 — Configurator opens at „02“; the set's rows follow the stone
- Owner: "when i click for the configurator for the jewelry when it opens to scroll to point two". `assets/cj-configurator.js`
  `openAtPiece()`: a smooth scroll to „02 Вашето бижу“ on opening; not on reload or Back, nor when the customer has
  already moved. Way back: delete the method and its call.
- Owner: "when i change a jewelry stone which is in a set the set products to get with that stone because right now they
  just change the color". `snippets/cj-set-picker.liquid` („От същия комплект“ on the product page) matched only the
  metal; now metal and stone: photo, price and link. A piece without that stone follows the metal, as before. The
  finishing box and the cart's „Допълнете комплекта“ already did. Way back: revert this commit.
