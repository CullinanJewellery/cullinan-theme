# Outstanding tasks

Kept current: remove an item when it is done (and add a line to `docs/changelog.md`). Three kinds of work are kept
apart: theme work we can do now, decisions only the owner can make, and Shopify-admin data.


**Christmas sale ends 6 January 2027 (owner, 2026-12-04):** on 7 January set `tools/prices/sale.csv` to 0 and run `node tools/prices/update-prices.mjs --apply` (changelog 2026-12-04). Accountant: confirm the „-10%“ with the 30-day lowest-price rule before the store opens.
**Christmas section on the homepage (owner, 2026-12-25: "maybe after the new year it should be removed"):** from 2 January 2027 remove `xmas_band` from `templates/index.json` (confirm with the owner first; its two photographs stay in Files). The gift box icon in the header stays unless the owner says otherwise. The homepage is not made shorter (owner, same day).
**Full launch check 2026-12-12:** `docs/launch-checklist-2026-12-12.md` (bank, blockers, legal texts, products, website).

## N2. Launch gaps found 2026-12-01 (admin read-only + research; owner decides what to add)

| # | Gap | Found | Proposal |
|---|---|---|---|
| 1 | Econt / Speedy office choice | No courier app; one flat rate „Стандартна“; the checkout only takes an address | A courier app (Sendway, CourierHub, TochkaBG, Pratka, Dostavi.bg): office/locker picker, real prices, labels, COD sums. Owner picks; trial first |
| 2 | Delivery dates at checkout | Shipping → Delivery estimates: „Automated dates“ | Check what the checkout promises; made-to-order is 10–15 working days, so turn automated dates off or match the rule |
| 3 | Withdrawal function | Page „Отказ от договора“ hidden; Directive 2023/2673 applies since 19.06.2026 | Must be visible and in the footer at launch (with the returns policy) |
| 4 | Sales document for COD (Н-18) | Shopify „Фактура“ template untouched; no e-shop registration noted | Accountant: what document goes in each parcel, НАП e-shop registration if cards come |
| 5 | Precious-metals registration (Валутен закон чл. 13) | Not on the legal notice | Owner/accountant: certificate № for the Правна информация page |
| 6 | Abandoned-checkout e-mail | Messaging → Automations empty | Add one in our e-mail style (Bulgarian) |
| 7 | Google / Instagram / Facebook | Sales channels: Online Store, POS, Shop only | Google & YouTube (Merchant Center, free listings), Facebook & Instagram (shop tags) after launch |
| 8 | Product categories | Щипка, Роза, Панделка have none | Set categories (needed for Google feeds) |
| 9 | Stock | Every product „Inventory not tracked“ | Track pieces that are ready, so „3–5 работни дни“ shows |

**Owner's answers and status (2026-12-01):** 1 Econt chosen: install an Econt app (owner signs in with the Econt e-shop account; the app's install needs the owner's OK in admin). 2 done (estimates off; rate in EUR, €4.60, free over €500, 3–15 days). 3 done (page was visible; footer link in the draft theme). 4 company registered 12.11.2026; the parcel document is still the accountant's question. 5 waiting for the certificate; the jewellery-making document comes next year. 6 e-mail ready as a draft; turn on after the domain is connected and authenticated. 7 after launch and the domain: owner connects Google and Meta accounts, then I set up the feeds. 8 done. 9 explained: quantities on ready pieces make „3–5 работни дни“ show.

**Owner, 2026-12-26: the Econt contract is ready.** App choice looked at again the same day (Shopify App Store): „Deliver with Econt“ has 2.1 of 5 (7 of 10 reviews one star: bugs, no support) and Econt's own manual asks for a higher Shopify plan with carrier-calculated rates. Recommended instead: **Izprati.BG** free plan (works on Shopify Basic, office picker, cash on delivery, 50 labels a month free, then $0.15 each; 5.0 from 24 reviews, in the App Store since October 2024); second choice Dostavi.bg (free for one courier up to 50 orders, then $15 a month; 10 reviews, since July 2026); not Sendway (free up to 50 orders, shows its badge, asks for much more access). Not installed; the owner decides and installs. Then: connect the Econt profile, check on the draft theme (computer and phone), COD test order.

**Econt agreement read 2026-12-26 (signed and active since 24.12.2026):** „Онлайн продажби с наложен платеж без касов апарат“. Econt registers each cash on delivery sale and gives the customer a system receipt (системен бон); money by bank to the company the next working day; the service is free; open-ended, 3 working days' notice. It is **not** a postal money transfer (ППП), so the 2026-12-01 note below about ППП no longer applies. Every label must carry the agreement number and either the invoice number and date or a list of the pieces (name, price, quantity) whose total equals the cash on delivery sum: the courier app must send these. **Open:** tax group is „Б“ (20% VAT) but the company charges no VAT on sales, which the agreement itself puts in group „А“: accountant to confirm, then Econt to correct in writing before the first cash on delivery parcel. Not in the agreement: delivery prices, insurance, whether gold is accepted, преглед и тест, returns (these belong to the courier contract / Econt's general terms).

**Owner, 2026-12-01 (second answers):** 1 Econt needs a contract first, then the account; the app is „Deliver with Econt“ (Econt Express, free to install); install it when the owner says, set it up after the contract. 2 transit **3–15 days only for Christmas; after Christmas (from 27.12) change to 3–5** (Markets → Bulgaria → Shipping → „Стандартна“ → Transit time; ask the owner first). 4 cash on delivery paid out to the bank (пощенски паричен превод): no fiscal receipt, no НАП e-shop registration needed; the customer gets a sales document on paper or by e-mail with name and address, ЕИК, each piece (tax group „А“, quantity, value), total and payment method (Н-18 amendment, ДВ бр. 8/2020); accountant to confirm; cards later change this. 7 owner opens a Meta business account (Facebook Page + Instagram professional), then connects it to Shopify. **Owner, 2026-12-01: start without a courier app**; after the Econt contract, add a checkout rate „До офис на Еконт“ (customer writes the office) with the contract prices; shipments made by hand in Econt's system; an app later if orders grow.

**Meta (2026-12-01):** business portfolio renamed studio_cullinan → **Cullinan Jewelry** (Meta refused the underscore name), id 971376225316018; primary page Бижутерия Кулинан; business details filled (legal name, seat address, owner's phone, website the myshopify address until the domain, ЕИК as tax ID). Ad account **Cullinan Jewelry** created by the owner (EUR, Europe/Sofia), no card yet (company bank account pending). Instagram logged in by the owner (checked, no "Login needed"). Open: website → the domain when bought; Facebook & Instagram channel in Shopify at launch. The owner's old personal ad account (USD) was left out of the portfolio.

**Website audit (2026-12-01, owner's answers):** competitor research (ASTO, Aristo, Moonmagic, Pomellato, Ole Lynggaard).
Done: Орбита two-tone bug fixed; „Всяко бижу пристига в кутия“ under the button; Christmas order-by line (16.12 fast,
02.12 made to order; disappears after the date; change in the product template's delivery block); „Подаръци“ in the
header menu with three automatic collections (до €100, €100–200, над €200; price above €0 so Корона and Листопад stay
out until they have prices; menu links sort by price, high to low). Free-delivery bar and favourites already existed.
Owner: cleaning after a sale is **not free** (never say free); gift wrap / card with a message: later, not now.
Later the same day (owner): price groups moved to a homepage band („Подарък за всеки бюджет“, photo to come: set it in
the theme editor → Homepage → the band after „Разгледайте по категория“); the menu's „Подаръци“ is „За нея“ (pieces under
€150) and „За него“ (Щипка, Куршум; add men's pieces to „Подаръци за него“ as they come). „За двойки“ when there are pair pieces.
Open: the „Подаръци“ panel on computers has no picture (add a „Mega menu image panel“ block in the header if wanted);
after Christmas remove nothing (the lines hide themselves) but set the 3–5 transit time (27.12, above).

## N. Shopify admin audit before launch (2026-11-21, read-only; nothing changed)

**Done 2026-11-21 (owner's OK):** 1 cash on delivery active (Manual → Cash on Delivery, with a short Bulgarian note; cards wait for the bank account); 3 shipping phone **required**; 4 business details saved (Private corporation „Кулинан Джулари“ ЕООД, ЕИК, seat address; the owner added the representative themself); 6 product-page tax line removed in the theme (both branches); 7 home page title „Cullinan Jewelry | Бижута от злато и сребро, ръчна изработка“ and meta description saved; sharing image A uploaded by the owner (file: `pictures for the website/Снимка за споделяне/`); 10 product definitions custom.metal, proba, weight_g (text, „3,2“), stone, stone_count (integer), stone_size, dimensions; variant definitions metal, proba, weight_g, dimensions (owner: no stone weight, no cut). Reminder for 6 Dec scheduled (plan €1 → €27). Open: 2 delivery (owner to choose app or two fixed prices), 9 products with the photos, 8 domain later.

Read in the owner's signed-in admin at the owner's request. Order = what blocks a sale first.

| # | Area | Found | Needed (owner decides; checkout/payments only with the owner's OK) |
|---|---|---|---|
| 1 | Payments | Shopify Payments "Complete setup"; PayPal "Setup incomplete"; **Manual payment methods empty: no cash on delivery** | No order can be paid. Add COD (Manual → Cash on delivery) and/or finish Shopify Payments with the company (ЕООД registered 12.11.2026); then a test order |
| 2 | Shipping | One rate „Стандартна“ **€4.60, free from €500**, 3–5 business days (2026-11-23, owner: "fix that"; €4.60 = the old лв.8.99 at 1.95583, prices now set in EUR) | A real price below €500 (owner to give); maybe office vs address and made-to-order time (10–15 days) |
| 3 | Checkout | Shipping phone **optional**; company/VAT fields off | Phone required (Econt/Speedy call the customer) |
| 4 | Store details | "Add business details" open; entity "My Store - entity"; address without вх./ет./ап. | Company „Кулинан Джулари“ ЕООД, ЕИК 208990435, full seat address |
| 5 | Policies | All six **published**, texts are our drafts (refund dated 16.11.2026) | Accountant's check still not confirmed |
| 6 | Taxes | Not collecting (not VAT-registered) | Product page prints „С включени данъци“: ask the accountant or hide the line |
| 7 | SEO / sharing | Home page title and meta description empty; Google preview shows 2fp38p-az.myshopify.com; no social sharing image | Title, description, 1200×628 image |
| 8 | Domain / e-mail | Only 2fp38p-az.myshopify.com; customer e-mails come from store+107185537364@shopifyemail.com (Gmail cannot send) | **E-mail (owner, 2026-11-30): cullinanjewellery.bg@gmail.com for everything connected to the website; no domain e-mail.** Domain: owner wants „the Shopify domain“ (bought in Shopify, .com ≈ $16/yr; Shopify does not sell .bg); needed before the certificate QR is printed |
| 9 | Products | 34 active; **test products active**: dsfsd, sdfsdf, dasd, Пръстен1; vendor mixed „Cullinan Jewelry“/„Jewellery“; odd categories (Водолек-ажур = Body Jewelry, М кръст = Jewelry); inventory mostly not tracked (all show made to order); some €0 | Test products to draft/delete; real prices; categories; stock where pieces are ready |
| 10 | Custom data | No custom.* product definitions; **no variant metafield definitions** | Create them (see D) before weights/stones can be entered |
| 11 | Store access | Private mode on (password) | Correct until launch |
| 12 | Theme | Published theme is Horizon (default); ours is the unpublished draft | Publish ours at launch, only with the owner's OK |
| 13 | Plan | Basic, €1/month until 7 Dec 2026, then €27/month | Owner aware |
| 14 | Privacy | Cookie banner automated, privacy policy published | OK |

## A. Known theme bugs

None open. (Phone hero crop fixed and verified on the preview, 2026-10-04.)

## A2. Payment setup status (2026-10-04, from the owner): pending, not ready

The owner's new firm is not registered yet. **Nothing on the site may claim online payments are ready, and no
payment-provider or checkout setting is to be changed from here.**

| Method | Status in the Admin | Notes |
|---|---|---|
| Shopify Payments | **Accepting payments** (2026-12-22) | Company account added, payouts from 26.12; residential-address document (bank statement from a Postbank branch) still to upload if Shopify asks; test order in test mode still to do |
| Shopify billing (2026-12-22) | VAT BG208990435 verified in VIES; billing name CULLINAN JEWELRY Ltd., бул. „Васил Левски“ 21 | Company Visa Business (debit) failed Shopify's card check; owner to call Postbank, or pay via PayPal with that card; then buy cullinanjewellery.com (Settings → Domains, €15 credit) and download the invoice; owner's 2-step login set up |
| PayPal | "Setup incomplete" | Footer was showing its icon automatically |
| Cash on delivery (Manual payment methods) | „Active“ (seen 2026-12-22), **not tested** | The intended method; its checkout configuration is unverified |

- Footer payment icons hidden (`payment_enable: false` in `sections/footer-group.json`) until the methods are real.
- **Cash-on-delivery claims already on the site** (written as fact, flagged for the owner, not changed): the homepage
  trust band card „Наложен платеж“, the product trust line „Наложен платеж — плащате при получаване“ and the cart
  drawer reassurance line (the product tab „Начини на плащане“ was removed 2026-10-04 at the owner's request). They become true only once COD is configured at
  checkout. Before launch: configure COD under Manual payment methods and place a test order, or hide those lines.

## B. Theme work authorised (the owner's brief of 2026-10-04), next stage

1. ~~Variant-aware specifications~~ done 2026-10-04 (see `docs/theme-guide.md` §4, Specs). Admin setup to use it is in
   D. Never show generic text as a piece's specification.
2. ~~Ring-size guide~~ done 2026-10-04 (theme guide §4). For the owner to read: the wording is a block setting
   (Customize → product → Variant picker → Ring size guide). Guide and За нас FAQ now agree (2026-10-04): a European
   size is the inner circumference in millimetres, not the diameter.
3. ~~Buying information~~ done 2026-10-04 as far as confirmed facts allow: engraving line added; delivery tab says
   office or address and "another stone, metal or size". Delivery 3–20 working days (owner, 2026-11-03; some pieces are ready): every
   place reads „Доставка: 3–20 работни дни“. Still open: the cash-on-delivery lines (A2); the returns sentence (C); the
   „Качество и детайли“ prose is general (585 or 750) until per-product metafields are filled.
   Original brief: **Buying information** near the purchase controls (confirmed facts only), details in the accordions; distinguish
   production time from shipping time if the business confirms the split; consistency between product page, cart and
   footer; payment icons only for methods actually enabled. The footer draws Shopify's icons for the enabled methods automatically (`payment_enable`); on the preview (2026-10-04) it shows **PayPal only**, and cash on delivery has no icon.
4. ~~Product-specific enquiry~~ done 2026-10-04 (enquiry band + buy-box link; theme guide §4). **Test passed
   2026-10-04 (owner, real Shopify data)**: the message arrived and its emailed link opened the same metal and size
   that were selected. The Контакти form was also tested by the owner the same day and works.
   The test also showed two data issues (see D): the size value „54 55“ (**fixed by the owner 2026-10-04**: sizes now
   53–60), and, still open, the Вариант line naming the gold twice („жълто злато / 14К жълто злато“) because the ring has both a colour and a metal option.
5. **Workshop story** — built as a four-slide section, waiting for photographs (see G).
6. **Homepage review** — proposal given to the owner 2026-10-04, **awaiting approval** (see G).
7. ~~The /cart page~~ reviewed and aligned with the drawer 2026-10-04. Accelerated payment buttons hidden through the
   theme (cart footer buttons block, „Show accelerated payment buttons“, off); switch on only after the payment setup.
8. **Product-data checklist** for the owner using the fields the theme supports (see D and H).

## H. Owner how-tos (2026-10-04)

**Menu gift-box picture: Christmas → main (after the holidays, 2026-12-02).** Both sets of pictures are already in the
theme. Online Store → Themes → Customize → Header → „Снимка с кутиите в менюто“ → **„Основна (без Коледа)“** → Save
(or in code: `"menu_boxes_season": "main"` in the header's settings in `sections/header-group.json`). „Без снимка“
hides it. Computers show all five boxes, phones one box (Christmas: red box; main: the blush red box).

**Test the product enquiry form** (real Shopify data; **passed 2026-10-04** on the ring — keep for re-testing):
1. Open a product on the preview link, pick a size and metal, click „Попитайте за това бижу“.
2. Fill name, your own email and a question; send. Expect „Благодарим ви…“ in place of the form.
3. In the store's notification inbox (Settings → Notifications → sender/recipient email) find the message: it should
   list Тема „Въпрос за бижу“, Бижу (title), Връзка (link with `?variant=`), Вариант (the size/metal chosen).
4. Open the link: it should land on the same variant. If nothing arrives, check spam, then the store email setting.
   The Контакти form works the same way (tested 2026-10-04).

**Add specification data to one real product:**
0. **First check what already exists** (Claude has no Admin access, so it cannot list definitions): Settings →
   Custom data → **Products** and → **Variants**; note any definition already in namespace `custom` with the keys below
   and only create the missing ones, so nothing is duplicated. Keys must match exactly; a definition with another
   namespace or key will not be read.
1. Settings → Custom data → **Products**: `custom.metal`, `custom.proba`, `custom.stone`, `custom.stone_size`,
   `custom.cut`, `custom.dimensions` (single line text); `custom.weight_g`, `custom.stone_weight_ct` (decimal);
   `custom.stone_count` (integer).
2. Settings → Custom data → **Variants**: `custom.metal`, `custom.proba`, `custom.weight_g`, `custom.dimensions`;
   **plus the five stone fields** (`custom.stone`, `custom.stone_count`, `custom.stone_size`, `custom.stone_weight_ct`,
   `custom.cut`, same types) for any product whose stone differs by variant.
   Weights the owner has given: „Пръстен с топчета“ (ring A) **1.5 g** (owner, 2026-11-17; enter 1.5 in `custom.weight_g`
   on every variant; the „2,4 г“ in an earlier message was only an example).
3. **The rules the theme applies** (variant value always first):
   - One variant: variant value, else the product value — for every field.
   - Several variants: metal, proba, weight and dimensions come **only from each variant** (product values ignored),
     so a gold fineness can never show on a silver variant. Fill them on every variant.
   - Several variants, **same stone on all**: fill the stone fields once on the product and leave them empty on every
     variant; every variant shows the product's stone.
   - Several variants, **stones differ**: fill the stone fields on **every** variant. As soon as one variant has any
     stone field, the product's stone values are ignored for that product, and a variant left empty shows no stone
     rows (never another variant's or the product's).
4. Open the product on the preview, open „Качество и детайли“, switch variants: the rows should change with them.

## C. Decisions needed from the owner

| Decision | Why it matters | Where it would go |
|---|---|---|
| ~~**Returns policy**~~ — published in Shopify (checked 2026-12-22, /policies/refund-policy); site texts may now follow it | The site must not promise returns it cannot honour | Trust band, product lines, FAQ, delivery tab, cart line |
| ~~Free delivery~~ answered 2026-11-11: free over €500. Admin → Shipping set to free from €500 on 2026-11-23 (owner's request) | Trust band, FAQ and delivery tab now say it | Done on the site |
| Delivery price | Delivery tab, cart | |
| Engraving price, character limit, extra time | Engraving claim exists without terms | Product page, FAQ |
| ~~Packaging~~ answered 2026-11-11: every piece arrives in a box (in the FAQ). A photograph of the box still wanted | Photograph | Product page |
| Nickel-free alloys? (owner wanted „не предизвикват алергии“) | Health claim; only with the atelier's confirmation | FAQ „чувствителна кожа“ |
| Return exclusions (engraved, made to size) — owner: yes | State only when the returns policy is published | FAQ, delivery tab |
| Price range of the first ~50 pieces | Homepage hierarchy, navigation | |
| Cleaning and repair terms | Confirmed as offered; terms unknown | Care tab, footer |
| Payment setup (see A2): firm registration, then Shopify Payments / PayPal / COD at checkout | Footer icons are hidden until then; COD lines are unverified; cart express buttons show | Footer, payment tab, trust lines, cart |

### Returns wording to review (flagged, not changed)

The owner has not confirmed the returns policy for made-to-order pieces. These still state 14 days:
- `templates/page.about.json`, question „Мога ли да върна бижу?“: „Мога ли да върна бижу? —
  Да, до 14 дни от получаването. Пишете ни и ще ви насочим.“
- `templates/product.json`, tab „Доставка и връщане“: returns sentence in its content.
- Cart drawer reassurance: Theme settings → Cart, default „Връщане до 14 дни от получаването“
  (`config/settings_schema.json`).
No replacement legal text is to be written; the accountant handles legal pages.

## D. Shopify-admin data (not theme bugs)

| Issue | Where | Action |
|---|---|---|
| Test descriptions (one word, gibberish) | All four test products | Write real descriptions |
| Prices €0 | Обеци, Висулка плочка, Гривна с червен конец | Set real prices |
| Vendor "Crown Jewellery" | All products | Use the field for stone or metal (cards print it) |
| No tags, product types empty or "earings" | All products | Stone tags (Циркон, Диамант…), types (Пръстени…) |
| Spec metafields empty | All products | Product definitions (Settings → Custom data → Products): `custom.metal`, `custom.proba` (text), `custom.weight_g` (decimal), `custom.stone`, `custom.stone_count` (integer), `custom.stone_size`, `custom.stone_weight_ct` (decimal), `custom.cut`, `custom.dimensions` (text), `custom.detail`. Where a variant differs (e.g. 14K vs 18K weight/fineness), create the **same keys under Settings → Custom data → Variants** and fill them per variant; the variant's value wins |
| Photographs with logo/slogan burned in | Bracelet; the ring's second photo | Replace (the first rule) |
| Variant pictures missing | Ring, read on the preview 2026-10-04 (after the size fix: sizes 53–60, 128 variants): **size 53 has no pictures at all** (and the page now loads on 53 / 14К жълто злато, showing the product's own pictures); sizes 55–60 have a picture only for yellow gold; only size 54 has all four metals | Link each metal's picture to its paired variant in every size (all variants are buyable) |
| 112 variants on one ring (only 28 reachable); the gold named twice in variant titles („жълто злато / 14К жълто злато“, seen in the enquiry email) | Ring | Consider one material option carrying swatches; this also removes the repetition (still open 2026-10-04) |
| Bracelet material list lacks rose/white gold | Гривна | Add values or remove colours |
| Menu: „Дамкси“ typo; Дамски/Мъжки collections empty | Main menu | Fix spelling; fill or remove |
| Stone collections empty except Циркони, Диаманти, Камъни | Collections | Tag products (stones row links them — see E) |
| Availability shown correctly? | Inventory | Do not change inventory to make pages look finished |
| Withdrawal page created 2026-11-19, **hidden**, default template (the published theme has no `page.withdrawal`) | Pages → „Отказ от договора“, `/pages/отказ-от-договора` | When the returns policy is published: owner sets Visible; link it in the footer column „Поръчки и условия“ as `/pages/отказ-от-договора?view=withdrawal`; after this theme is published, choose the template withdrawal and drop `?view=` |
| Ring size page not wanted (owner, 2026-11-19: the product page has the guide) | — | `page.size-guide` stays unused |

## E. Unresolved conflicts in the documentation (flagged, not guessed)

1. "Never link to an empty collection" vs the stones row linking four empty stone collections (the owner's explicit
   choice, 2026-09-29, while the store is private). Resolve before launch.
2. Facebook/Instagram brand colours vs the palette and their contrast on the clay footer (3.1:1, 3.7:1).
3. Ruby hero button vs restraint: an owner exception, kept.
4. The old "fourteen rules" (archive) treated small prices and few sections as rules; the owner's brief says they are not
   universal. Prices are currently 18px/15px; revisit only with a reason (readability first).
5. ~~The „Комплекти“ menu link holds only the owner's test set~~ Resolved 2026-11-22: it holds the seven real sets
   (20 pieces, collections „Комплект <Name>“). Left over: the empty test collection „asdasdasdas“ (delete only with the
   owner's OK); most set pieces are still at €0.

## G. Workshop slides and proposals awaiting the owner

1. **Workshop slides — LIVE in a text-only layout since 2026-10-04; photographs pending.** The old story band is switched off.
   Photographs switch on only when all four slides have one. Section
   `workshop-slides` (key `workshop`, directly before the old story band `atelier`); details in
   `docs/theme-guide.md` §3. Visitors see it only when every slide has a photograph and a heading; the old story band
   stays visible meanwhile. **When the four photographs are in and the links chosen: hide the old story section**
   (Customize → Home page → the story section → eye icon). Owner to do in the editor, per slide: upload the
   photograph, pick a product or a populated collection (none is set; nothing links to the test ring automatically).
   Slide 4's button reads „Разгледайте бижутата“; slide 1 has a second link „Опишете своето бижу“ → Контакти.
   - **Photographs (4, real, square, ≥1600px, one light and background, nothing burned in), ideally one piece**:
     its 3D model on screen; its printed model; a goldsmith's hands at the bench; the finished piece worn.
2. **Homepage order**: hero → trust band → selected pieces → **workshop story** (moved up: it is the reason to pay
   more) → categories → stones → reviews (only once real ones exist) → custom request → shop visit (address, hours,
   map, a photograph of the shop front) → newsletter. Social follow folded into the footer.
3. **Shop visit band**: the shop in Veliko Tarnovo as a trust signal for a high-priced purchase (address, hours,
   „Обадете се“), from facts already confirmed.

**Photographs needed** (real, nothing burned in): the atelier bench with hands at work; the 3D model on screen; a
printed model beside its finished piece; two or three finished pieces worn; the shop front and interior; packaging
once decided. Shot list in `photography/README.md`.

## K. Collection filters — theme BUILT 2026-10-05; product data and Search & Discovery open (owner)

**Theme, done:** phones show „Филтри“ (count badge) and „Сортиране“ as matching outlined buttons; drawer with
„Изчисти“ and „Покажи резултатите (N)“; chips remove one filter each; sorting keeps filters and clearing keeps the
sort. Filters are drawn in the order **Цена → Метал → Камък → Размер → anything else**, whatever the order in the
app. Recognised by name: price range; „метал“ / "metal" / "material"; „камък“ / "stone"; „размер“ / "size".
Hidden: „Наличност“ (made to order), a filter with no products behind any value, an all-zero price filter, and
Размер outside collections whose handle contains „пръстен“.

**Compatibility of renaming the options to „Метал“ and „Размер“ (checked in the code 2026-10-05):** safe.
- The product page's prompts are now fixed text, not the option name: „Изберете вашия метал“ for any metal/material
  option and „Изберете вашия размер“ for any size option (snippets/product-variant-picker.liquid). The bracelet's
  „Jewelry material“ already shows „Изберете вашия метал“.
- Metal-first order, cart line, size-guide link and the filter grouping all look for „метал“ / „размер“ inside the
  name, so the plain names keep working. Variant selection works by option values, not names. Specifications read
  the metafields (custom.metal, custom.stone …), never option names.
- „Цветове на златото“ is the option with swatches: it gives the colour circles on product cards and is a real
  variant axis (the ring: 8 sizes × 4 colours × 4 metals = 128 variants). The product page hides it and sets it from
  the metal chosen („14К бяло злато“ → „бяло злато“, matched by value, not by name). **Do not delete it**: deleting
  it would merge variants and remove the card swatches. Keeping it costs nothing; just keep each metal value naming
  its colour (e.g. „14К бяло злато“ ↔ „бяло злато“) and „Сребро 925“ ↔ „Сребро“.
- **Not checkable from the theme:** the type of custom.stone. No product has a value, and the storefront cannot read
  a definition without one.

**Checklist (Shopify admin):**
1. *Metafield definitions* — Settings → Custom data:
   - Products → custom.stone, type **Single line text** (or "List of single line text" if one piece can have two
     stones). Search & Discovery can filter on these types; it cannot on rich text or multi-line text. If it exists
     with another type, create the right one before filling values.
   - Only if a product's stone changes with its variant: Variants → custom.stone, same type. Then use the variant
     field for **all** products (fill every variant, including single-variant products), because one filter can
     point at one field only; two „Камък“ filters would confuse. The product page already reads the variant's
     stone first and the product's as a fallback.
2. *Metal* — every product with a metal choice: one option named **„Метал“**, values spelled identically everywhere,
   e.g. „14К жълто злато“, „14К бяло злато“, „14К розово злато“, „18К жълто злато“, „Сребро 925“. Rename „Изберете
   вашия метал“ and „Jewelry material“ to „Метал“; replace „Silver“ with the same silver value used elsewhere.
3. *Stone* — fill custom.stone with one spelling per stone (e.g. „Диамант“, „Изумруд“, „Цирконий“, „Сапфир“,
   „Рубин“, „Перла“, „Опал“, „Оникс“ — only those actually used). Leave it empty for pieces without a stone.
4. *Size* — rings only: one option named **„Размер“**, values as plain numbers („53“, „54“ …), no ranges like
   „54 55“. Rename „изберете вашия размер“ to „Размер“.
5. *Prices* — real prices on every product and variant (three products are at €0 today, which breaks the price
   filter's range and shows €0 on cards).
6. *Search & Discovery* — Apps → Search & Discovery → Filters:
   - keep **Price**, label „Цена“;
   - Add filter → **Product option „Метал“**, label „Метал“;
   - Add filter → **Product metafield custom.stone** (or the variant one), label „Камък“;
   - Add filter → **Product option „Размер“**, label „Размер“;
   - remove **Availability** (optional — the theme hides it);
   - order them Цена, Метал, Камък, Размер and Save. The theme keeps that order even if the app's order changes.
   - In each list filter, check the values: merge spellings the app lists twice ("value grouping").

**Pending until the data exists (not checkable now):** Метал, Камък and Размер on the preview; Размер only on ring
collections; combining Метал + Камък + Цена; removing each chip; the product page after the renames (prompts,
metal-first order, hidden colour, size guide); card swatches unchanged.

## L. Zodiac slideshow — BUILT 2026-10-05; owner content open

The section is on the homepage (after the categories) but invisible until a slide has a photograph.
1. Theme editor → Homepage → „Zodiac slideshow“ → each sign: upload the photograph (wide, 2000 px+), and a portrait
   phone photograph if the wide one crops badly; set the focal point in the image picker (Edit → Focal point).
2. Optional short text — no horoscope claims or product details that are not true.
3. Choose a product or a collection with products for the button (otherwise no button), and its text if not
   „Разгледайте“.
4. **Then switch off „Preview without photos“** (theme editor → the section's first setting). It is on now so
   the draft shows all 12 slides with placeholders; it can never show on the published shop, but it should be off
   before publishing so only the real slides appear.
5. Pending checks once photos exist: the real preview at 320/375/desktop (crop, text contrast on each photo,
   autoplay, pause/play, swipe).

## M. Product vendor (owner, admin)

Every product's vendor is still „Crown Jewellery“. The theme no longer shows it on cards, but it goes into Shopify's
data (and Google/Facebook product feeds later). Products → select all → Bulk edit → Vendor: „Cullinan Jewellery“.

## J. Homepage categories on phones — BUILT 2026-10-05 (two-column grid, names only, taglines removed everywhere)

One column of six full-width tiles, 375×230px each, the section 1552px tall at 375px; names 15px capitals with a
tagline, whole tile tappable, links all to populated collections. Recommendation: two columns (about 170×170px square
tiles, 8–12px gap), name only (14px capitals) under or on the tile, taglines dropped on phones; the section would be
about 650px. Also flagged: several taglines read as the slogan-style copy the owner now wants avoided („помни се
завинаги“, „Блясък, който не избледнява“, „Завършеният вид, за който ви питат“).

## I. Rating near the hero and homepage reviews — BUILT 2026-10-05 (Judge.me); owner steps open

- Done (owner, 2026-10-05): Judge.me Testimonials carousel added (all reviews, all ratings). Product page: this
  product's stars under the title, linking to the widget; nothing without reviews.
- **Pending a real published review (recorded 2026-10-05)**: hero line numbers; carousel look on the real store
  (the design was checked only on a local mock with test text); its count matching the hero; product stars under
  the title and the jump to the widget. **Decided (owner, 2026-10-05)**: Judge.me's supported Testimonials carousel, one card at a time on phones;
  no next-card peek, no override of its behaviour, no custom carousel. Our styling stays. The hero count is Judge.me's
  shop-wide published-review count (shop.metafields.judgeme.all_reviews_count), not the number of cards displayed.
- (earlier wording) **Untestable until the first real review is published**: the hero line's numbers, the carousel's look and its
  scope matching the hero count, the product stars under the title and the jump to the widget, and the editor-only
  outline-star line (needs the theme editor).
- Not verified with real data: the metafield values and the carousel look appear only once a review exists.

### Original proposal (2026-10-04)

- **Placement**: one line directly under the hero subtitle, before the button — ★★★★★ 4,9 · 37 отзива (numbers here only
  illustrate the format; nothing is shown until real data exists). Computer: left-aligned with the hero words, light
  text on the photo's gradient; phone: centred on the clay panel under the subtitle. Stars in rose gold (#B76E79, as the
  other stars); the line links to the reviews section. Screen-reader text: „Средна оценка 4,9 от 5 от 37 отзива“.
- **Data needed (verified, real)**: reviews collected by Judge.me from real orders (its review-request emails after
  delivery), giving a shop-wide average and count. To confirm in Judge.me / Shopify (not checked): whether the free plan
  writes a shop-level average and count the theme can read (shop metafields), or only per-product
  `reviews.rating`/`rating_count`. Imported old reviews (old site, Facebook, with permission) count only if the owner
  accepts them and Judge.me marks them as imported, not verified.
- **Rules**: no example or placeholder ratings to visitors, ever; the line prints nothing until a minimum number of
  real reviews exists (owner to choose, e.g. 5 or 10); the hand-filled homepage review cards are **not** a source for an
  average or a count.

## F. Content and photography

- Photography per `photography/README.md` (pieces on one neutral tile, a worn picture last, details, the workshop).
- Real client reviews (with permission) for the reviews section; none invented.
- Opening-hours, address and phone are confirmed; repeat them consistently.
