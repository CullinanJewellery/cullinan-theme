# English version: plan and fixed words

Started 2026-12-25 (owner: "start preparing the hidden English version"). English is added in Settings → Languages,
**not published**, on no domain. Publish only on the owner's word, after stage 4.

## What is where

| Text | Where it is translated |
|---|---|
| Products, collections, menus, pages, policies, theme-editor texts | Shopify (Translate & Adapt, or Languages → Export / Import as a CSV) |
| Theme words through `t` | `locales/bg.json` and `locales/en.default.json` |
| Words typed straight in the theme (about 1,000 lines in 87 files, 2026-12-25) | must first move to the locales |

## The trap

The theme reads Bulgarian words to work: metal circles, photos per metal and stone, sizes, chains, sets, silver, the
configurator, the cart, filters (about 320 such lines). Once an option value is translated, `variant.title`, option names and
`product.type` arrive in English and these tests fail. **Nothing in products is translated before stage 1 is done.**
Handles stay Bulgarian: the code compares them, and they do not change with the language.

## Stages

1. One snippet that turns an English metal, stone, option or kind back into the Bulgarian word the code tests; every test goes
   through it (`product-variant-picker`, `card-product`, `main-product`, `cj-configurator`, `cj-cart-set`, `cj-set*`, `facets`,
   `cj-seo`, `cj-menu-stone`, `cj-stone-picture`, `cj-metal-swatch`, and the scripts). Bulgarian must look exactly as before.
2. Words typed in the theme move to the locales, in both languages.
3. Shopify content in English, by the fixed words below. Legal texts: a translation the accountant or a lawyer checks.
4. Test in English and Bulgarian, phone and computer: circles, photos, sizes, chain, configurator, sets, cart, search, emails.
5. Owner's yes → publish English, switch the language selector on.

Done: buying guides and the questions page's own words (locales); its text in English (`docs/pages/questions-and-answers.en.html`).

## Fixed words

| Bulgarian | English |
|---|---|
| 14К жълто / бяло / розово злато | 14K yellow / white / rose gold |
| без родий · с бял родий | without rhodium · with white rhodium |
| жълто и бяло злато | yellow and white gold |
| 925 сребро · с родий · с патина | 925 silver · 925 silver with rhodium · 925 silver with patina |
| Бял / Червен / Зелен / Син цирконий | White / Red / Green / Blue cubic zirconia |
| Рубини, Изумруди, Сапфири (collections) | Rubies, Emeralds, Sapphires |
| Пръстен, Обеци, Висулка, Гривна, Кръст, Комплект | Ring, Earrings, Pendant, Bracelet, Cross, Set |
| Синджир / Синджирче | Chain / Fine chain |
| Червен конец | Red thread |
| Материал, Камък, Размер | Material, Stone, Size |
| ръчна изработка | handmade |

„Cubic zirconia“, not „zircon“ (a different, natural stone) and not „zirconium“ (a metal). Names of the pieces (Арабеска,
Мъниста): open, the owner chooses between Latin letters (Arabeska) and a translation. Currency stays EUR; delivery is in Bulgaria only, and the
English pages say so.
