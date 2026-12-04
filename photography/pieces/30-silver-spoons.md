# Pieces 30 — silver spoons and a fork (names and catalogue numbers to come)

Folder: `pictures for the website/30 Сребърни лъжички и вилица - номер предстои/<piece>/` (raw photos by upload
number, owner, 2026-11-27). Examined on 2026-11-27. No credits spent.

| Folder | Raw photos | Owner's answers (2026-11-27) |
|---|---|---|
| Лъжичка с релеф | 25, 26, 28–30 | What it is used for: "don't know". |
| Дълга лъжичка | 31, 32, 34, 37–39 | The long spoons **with stones** are one model in different stone colours ("if i am not wrong just check the model": compare 31, 32 with the others before saying so on the site). The long spoon **without a stone** is another model. |
| Лъжичка с роза | 33 | Sold on its own. |
| Ажурна лъжичка (Лъжичка с халка until 2026-12-04) | 35, 36 | Sold on its own. |
| Лъжичка висулка | 40–42, 44–47 | The currency spoon is a **charm**, sold in both versions (with patina and bright). **Not a pendant: never offer a chain with it.** |
| Вилица | 43, 48, 50, 51 | Sold on its own. |

## Metals (owner, 2026-11-27)

- Every spoon can be made in every material (the three silvers, yellow, rose and white gold).
- **The fork only** in plain silver, silver with rhodium, and yellow, rose and white gold (no patina version).

## Status

- 2026-11-27: raw photos filed; questions answered; to check: the long spoons' model (31, 32 vs 34, 37–39).
- 2026-11-29: checked zoomed in (sheet `Дълга лъжичка/чернови/дълги лъжички - сравнение.jpg`): 31, 32 (red) and 34
  (clear) are one model: pear stone in a thin bezel, point to the handle, two-leaf calyx, S-scroll handle. 34's bowl
  looks a little narrower, most likely the angle; confirm on the real spoons before the site says "one model". 37–39
  are another model: a solid silver pear top (no stone), ribbed collar, narrower pointed bowl.
- 2026-11-30: main photos, plain bright silver (owner: "don't ask me questions, do all of them"; decided from the
  photos). One Nano Banana 2.1 edit (4k, 3 credits) of the best raw of each model, ring A for the look only:
  relief 29 (fabcb8f4), long spoon with the red stone 31 (966e7882; the clear-stone 34 is the same model, no photo
  of its own yet), long spoon without a stone 38 (b583aa74), rose 33 (399ea770), loop handle 35 (533577b0), charm
  with patina 45 (dc2059a1), charm bright 44 (ee7374ab: the AI copied the patina from the second reference, so the
  bowl was lightened locally with pieceflood.cjs gamma 0.68, free), fork 50 (8e8a1c91, three tines). 24 credits.
  Each compared with its raw zoomed in (relief, rose, loop, symbols faithful). Finishing local: silver neutral (red
  stone kept), bg-soft, dust specks removed, frame c; check-photo white passes. Saved per folder in `сребро` (charm
  also `сребро с патина`); AI originals in `чернови`. Worn/scene photos later.
- 2026-12-01: gold versions (owner: "add the gold versions of the colors"), 0 credits: `photography/silver-to-gold.py` (BiRefNet outline, each pixel keeps its brightness and takes the gold colour) on the finished silver photo, then `gold-standard.cjs --metal yellow|rose --keep-sat` so the colour is F / the shop rose (check-photo colour passes; its "moved" note compares against the silver source and is not real: outside the outline every byte is kept). White gold = the bright silver photo (CLAUDE.md: silver is a copy of white).
- 2026-12-01: gold versions (owner: "add the gold versions of the colors"), 0 credits: `photography/silver-to-gold.py` (BiRefNet outline, each pixel keeps its brightness and takes the gold colour) on the finished silver photo, then `gold-standard.cjs --metal yellow|rose --keep-sat` so the colour is F / the shop rose (check-photo colour passes; its "moved" note compares against the silver source and is not real: outside the outline every byte is kept). White gold = the bright silver photo (CLAUDE.md: silver is a copy of white). Patina pieces: gold and white made without the black patina (`--lift 0.6`, owner 2026-11-27: gold slightly matte). The fork: yellow, rose, white only. The long spoon's red stone kept (`--keep-red`). Pendant spoon from the bright silver; bangle from the bright silver.
- 2026-12-01: the pendant spoon's grey band in the background on the left (rows 983–1167, from the silver photo) painted with the paper colour 251,251,253 in the silver and the three gold photos; old files in `Лъжичка висулка/чернови/преди лентата 2026-12-01`.
