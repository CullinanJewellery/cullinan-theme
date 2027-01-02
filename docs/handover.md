# Handover: start a new chat from here

Written 2026-12-28, brought up to date 2027-01-02, from the long chat about the website, Econt, payments and the laser. The owner starts a new chat with
„Start website“ (`docs/chats/website.md`) or „Прочети файла за предаване“ (this file). Read this and the files it names for the topic; not the old chat.
Keep it short: when something here is done, delete it here and record it in `docs/changelog.md` or `docs/tasks.md`.
Ask the owner which topic comes first if they have not said. One chat per topic: website / posts and videos / Econt and payments.

## 1. The goal

Open the shop: a premium Bulgarian jewellery site where people buy with confidence. The theme is still a draft and the
store is private. Never publish the theme or the store without the owner's clear word.

## 2. Where we are

- **Website:** built and checked on computer and phone, 135 products. No known open bugs. The main theme (202948182356) is the one used.
- **Test theme** (207850340692, branch `fluid-sizes`) is for trying large changes. The new designs made there on 28 December were
  rejected; the owner keeps their own pages. Only cleaner filters and grid cards came out of it, and they are in the main theme too.
- **Card payments:** Shopify Payments accepts cards. No test order made yet. One proof-of-address document still to send.
- **Domain:** cullinanjewellery.com chosen, not bought. The company card could not be verified in Shopify; next try is PayPal or asking Postbank.
- **Econt:** the cash on delivery agreement is signed and active since 24.12.2026. **It says tax group „Б“ (20% VAT); the
  company charges no VAT on sales, so it should most likely be „А“.** No cash on delivery parcel before this is settled.
- **Courier app:** the owner chose Izprati.BG („okay welts use this then“). Not installed: waiting for the points in section 6.
- **English version:** prepared, hidden, **on hold until the owner says so**.
  Before it opens: import the corrected Капка texts (ring, pendant, set; `tools/i18n/content_en.py`, 2027-01-02: the ring is not in the set).
- **Laser:** the owner is buying one with their own money on Alibaba, 30 W (50 W if the price fits), at most 1600; waiting for the sellers.
- **Posts and videos:** made in another chat. Everything is in `photography/READ-FIRST-posts-and-videos.md`; where that work stands: `photography/HANDOVER-posts-and-videos.md`.

## 3. Files that matter

| Topic | Files |
|---|---|
| Rules and facts | `CLAUDE.md` (loaded by itself) |
| What is left to do | `docs/tasks.md`, `docs/launch-checklist-2026-12-12.md` |
| Why something is as it is | `docs/changelog.md` (search it, do not read it whole) |
| Theme code | `docs/theme-guide.md` §1 before any push, `docs/design-system.md` for looks |
| English | `docs/english.md`, `tools/out/english/import-en.csv` (only on the owner's computer, not in git) |
| Prices and the sale | `tools/prices/` |
| Competitors | `reports/Bulgarian jewellery shops compared 2026-12-26.md` |

## 4. Changed last

- 02.01: product pictures repaired (Детелина, Дърво, Крило, Луна, cross Блясък); see `docs/chats/photos.md`.
- 31.12: cleaner filters and the two grid cards; the configurator opens at „02“; the pieces under „От същия комплект“ follow the chosen stone.
  The owner has not yet said whether the configurator opens well on their phone.
- 27.12: `/en` opens the same page in Bulgarian until English is published (`layout/theme.liquid`). To look at English: any
  `/en` page with `?cj_en=1`. The owner has not yet confirmed it on their iPhone.
- 27.12: customer account menu renamed „Поръчки, Профил“ (Shopify → Content → Menus).
- 25.12: questions page, Google titles, words moved to the language files, 10% note on most pieces.

## 5. What failed, and why (do not repeat)

- **Saying "it is fine" after checking only on the computer.** The owner's phone, inside the Shopify app, showed something else.
  Check at phone width and small phones, and take the owner's screenshot as the truth.
- **Buying guide text under the collections:** the owner disliked it; it belongs on the questions page. Show the place first.
- **Free delivery from €150 and a certificate message box:** refused. Do not propose them again.
- **„верижка“:** never; „синджир“ / „синджирче“.
- **Bulgarian names in Latin letters in English:** wrong; every name gets a real English name.
- **Firecrawl for the courier app:** the owner said no; use the browser.
- **„Deliver with Econt“ app:** 2.1 of 5, many bugs, needs a more expensive Shopify plan.
- **Several theme pushes in a minute:** Shopify drops files. Wait 2–3 minutes between them.
- **The site inside an iframe by address:** Shopify blocks it. Use a `srcdoc` copy with a `<base>` for phone width.

## 6. Next steps

**Econt and payments**
1. Owner asks the accountant: tax group „А“? Are Econt's receipts plus cards enough for НАП? Is the 14-day warranty allowed?
2. Then an e-mail to customercare@econt.com (send only after the owner's yes): correct the group; is gold accepted and
   up to what insured value; delivery prices; преглед и тест; returned parcels.
3. Ask Izprati.BG whether it sends Econt the agreement number and the list of pieces for the receipt.
4. With the owner's yes, install Izprati.BG, only the "Free forever" plan. The owner types the Econt login. Check that
   delivery stays €4.60 and free over €500, and the office choice on computer and phone.
5. Test orders: one by card in test mode, one cash on delivery to an Econt office.

**Website**
1. Domain, invoice to the company, sender e-mail, Google Search Console, e-mail automations.
2. „Гравиране“: owner ticks the Online Store channel, then test the engraving choice.
3. The Christmas section is off the home page (02.01). The sale ends 6 January: on 7 January, with the owner's yes, set
   `tools/prices/sale.csv` to 0 and apply (not for „Гравиране“).

**Questions the owner has not answered**
- Is €4.60 the right delivery price? May the checkout say 3–20 days instead of 3–15?
- May „вх. А, ет. 3, ап. 9“ come out of the policies?
- Are the 11 reviews real? Was the login from Sofia on 20 November theirs?
- Three FAQ answers to read: selling to shops, stones, wrong ring size.
