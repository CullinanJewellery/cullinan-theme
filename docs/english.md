# English version: plan and fixed words

Started 2026-12-25 (owner: "start preparing the hidden English version"). English is added in Settings → Languages,
**not published**, on no domain. Publish only on the owner's word, after stage 4.

## What is where

| Text | Where it is translated |
|---|---|
| Products, collections, menus, pages, policies, theme-editor texts | Shopify (Translate & Adapt, or Languages → Export / Import as a CSV) |
| Theme words through `t` | `locales/bg.json` and `locales/en.default.json` |
| Words typed straight in the theme (about 1,000 lines in 87 files, 2026-12-25) | must first move to the locales |

## How it works (decided 2026-12-25, replacing "translate the options and turn them back")

The theme reads Bulgarian words to work: metal circles, photos per metal and stone, sizes, chains, sets, silver, the
configurator, the cart, filters (about 340 such places). So **option names, option values, product types and tags stay
Bulgarian in Shopify and are never translated there.** They are translated only where they are shown:

- `snippets/cj-say.liquid`: `{% render 'cj-say', text: value.name %}` prints the text as it is in Bulgarian and by the
  fixed words in English. Only for shown words, never for `value=""`, `data-` attributes or tests.
- `window.cjSay(text)` (`snippets/cj-say-script.liquid`, loaded first in `layout/theme.liquid`): the same for scripts.
- `cullinan.ui.*` in both locale files: the words typed in the theme. A new visible word goes there, in both languages.
- `snippets/cj-seo.liquid` has its own English branch.

**Known limit:** Shopify's checkout and order e-mails print the option names themselves, so an English customer sees
„14К жълто злато / Бял цирконий“ there. Changing that means turning about 340 tests to both languages; not done.

E-mail subjects, form field names and cart property names stay Bulgarian: the owner reads them.

## Stages

1. Done 2026-12-25: names shown through `cj-say`.
2. Done 2026-12-25: words typed in the theme and in the scripts are in both languages.
3. **Next:** Shopify content in English (product titles and texts, collections, menus, pages, theme-editor texts), by the
   fixed words below, with a CSV export and import in Settings → Languages. Not option names, values or types. The
   description's „Детайли“ becomes exactly „Details“ and „Тегло“ „Weight“ (main-product reads them). Legal texts: a
   translation the accountant or a lawyer checks.
4. Test in English and Bulgarian, phone and computer: circles, photos, sizes, chain, configurator, sets, cart, search, emails.
5. Owner's yes → publish English, switch the language selector on.

Preview while hidden: open the draft theme, then add `/en` to the address.
Tools: `tools/i18n/` (`extract.py` finds Bulgarian words in the Liquid files, `en.txt` is the word list).
Names of the pieces: translated, so everyone understands them (Arabesque, Blossom, Frost), owner 2026-12-25 („i want them in english, everything that can be translated“; Latin letters before).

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

„Cubic zirconia“, not „zircon“ (a different, natural stone) and not „zirconium“ (a metal). Currency stays EUR; delivery is in Bulgaria only, and the
English pages say so.
