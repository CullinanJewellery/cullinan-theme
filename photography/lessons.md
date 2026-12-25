# Lessons (read before every piece; add after every piece)

Each line: what went wrong, the rule now, where it came from. Newest last.

1. **The style picture leaks its design.** Ring A's hand photo, given as a reference, put ring A's beads on ring B.
   → The design comes only from the piece's raw photos; for colour edits give only the photo being edited and say
   the colour in words. (Ring B, 2026-10-12/13.)
2. **A second picture can be copied whole.** A rose edit given ring C's standing photo as colour reference returned
   the standing ring instead of the lying-flat one. → Colour edits: one input picture only. (Ring C, 2026-10-13.)
3. **Gold drifts.** First tries came out pale (ring B, C) or, after a fix, too copper (ring C). → Measure the gold
   against ring A (208, 165, 114) after every yellow photo; correct with a colour-only edit naming the direction
   ("lighter and more yellow, not copper" / "deeper, more saturated"). (2026-10-13.)
4. **White gold turns champagne.** Edits keep some of the yellow, especially on beads. → Say "every bead and the
   band silver-white like platinum, no beige, champagne or yellow on any bead"; measure blue within 5 of red.
   (Rings A, B, C, 2026-10-13.)
5. **Backgrounds get patches and bands** in 4k edits (ring C lying flat). → Check the background's evenness; a
   background-only edit fixes it. (2026-10-13.)
6. **A piece generated large looks heavy.** → Generate at about half the height and let frame-photo.cjs enlarge
   it. (Ring B "fat", 2026-10-13.)
7. **On the hand the ring came out chunky.** → Ask for a fine, real-sized ring, 1.2–1.5 mm band. (Ring B, 2026-10-13.)
8. **Never change the jewellery in an edit.** → An edit changes only what was asked; compare the outline with the
   source (within 0.005). (Owner, 2026-10-13.)
9. **Counted from too few photos.** Ring C has five stones; three were drawn. → Examine every raw photo zoomed in
   and write the counts in the piece sheet; ask the owner when unsure, before any credit. (Owner, 2026-10-14.)
10. **Impossible geometry.** Ring C's lying-flat photo showed the settings turned sideways with their holes visible.
    → Stones always face outward from the metal; from inside only the small holes show; stone rings lie tilted back
    with the stones facing the camera (`staging.md`). (Owner, 2026-10-14.)
11. **Two-tone metal drawn too widely.** Ring C's whole settings were made white. → Describe exactly where the
    rhodium starts and stops (piece sheet). (Owner, 2026-10-14.)
12. **Cheap model works for colour swaps.** GPT Image 2.5 (medium) changed yellow to rose on ring C with the ring
    identical and the right rose, for 1 credit at 2k / 1.25 at 4k. → Use it for white and rose. (2026-10-14.)
13. **Gold words overshoot; a number lands.** On ring C's redo, GPT Image 2.5 told "deeper, more saturated" turned a
    pale gold (215, 174, 131) into lemon brass (211, 164, 83). The next edit, "about a third less saturated, mid-tones
    close to #D0A572" (ring A's 208, 165, 114), landed at 196, 157, 113, visually ring A's gold. → In gold edits name
    the target hex and how far to move, not only a direction. GPT Image 2.5 "4k" returns 2880 × 2880. (2026-10-14.)
14. **The checker's outline includes the contact shadow.** After a colour edit it reported the ring "moved 0.012"; the
    gold alone moved 0.004 (the shadow had lightened). → When the outline fails after a colour edit, compare the gold
    outline (red − blue > 40) before calling it a changed ring. (Ring C, 2026-10-14.)
15. **Nano Banana 2.1 ignored "about half the height"** and drew ring C at 0.78 of the height. With the thin wire and
    small beads it did not look heavy; frame-photo.cjs barely changes it. Keep the line; judge heaviness by eye.
    (Ring C, 2026-10-14.)
16. **GPT gold repaints dull the polish; "pass*" is not a pass.** Ring C's redo was repainted twice with GPT Image 2.5
    and sent with gold 200, 161, 116 (ring A 211, 167, 116), highlights 205 (ring A 216) and background 246 (ring A
    251); the checker had failed it. The owner: not the same as ring A, background, gold and polish differ. → Never
    repaint yellow gold with GPT Image 2.5; make the photo again in one Nano Banana 2.1 step with ring A's photo as
    the look reference. The checker now fails a background under 249 and gold highlights under 212 (ring A 216; `--hand` skips it). Never send the
    owner a photo the checker fails. (Owner, 2026-10-14.)
17. **"White stones" draws milky stones.** → Name the stone: ring C's are zircons, "clear, colourless, brilliant-cut
    cubic zirconia that sparkle like small diamonds, never milky". Ask the owner the stone type for every piece.
    (Owner, 2026-10-14.)
18. **Moonmagic's stone rings lie flat, not tilted**, seen from the front a little above, the stones on the front
    edge facing the camera. For stone rings that is the main photo; no standing photo (owner, 2026-10-14 „A“).
19. **A lying photo invites a horizon.** Ring C's first lying try drew a table/wall line (background 247, band 6.7).
    A BACKGROUND paragraph ("one single seamless sweep … no horizon, no table edge, no wall, no line or step …")
    brought it to 251–255 with a faint band (2.6). Keep the paragraph in every lying prompt. (2026-10-14.)
20. **Nano Banana 2.1 draws ring A's gold a little pale in a fresh photo.** Three fresh ring C photos from ring A's
    photo as the look reference: blue 126–131 against ring A's 114 (red and green close), polish fine (217–219).
    Saying "as saturated as the reference, mid-tones #D0A572" did not move it. Not solved yet. (2026-10-14.)
21. **"Three to four beads" became two in the middle.** Both lying tries put two beads between the middle stone and
    its neighbours (three elsewhere). → Give an exact count for every gap ("exactly three beads between every pair
    of neighbouring stones, also next to the middle stone"). (Ring C, 2026-10-14.)
22. **Words do not fix a count Nano Banana 2.1 will not draw.** With "exactly THREE beads … three, three, three,
    three" a third lying try drew two in every gap, and an edit asking for smaller beads so three fit changed
    nothing. Its beads stay large, and two fill the space between two cups. The raw photos show the ring standing,
    never in the lying pose, so the model has no picture of that layout to copy. → Before generating a pose the
    raw photos do not show, ask for a raw photo in that pose (for stone rings: lying flat, seen from the front a
    little above). Stop after two wrong counts; do not spend a third try on wording. (Ring C, 2026-10-14, 9 credits.)
23. **Rhodium shows when the prompt says where it is**: "the whole flat front face of each cup, the ring of metal
    round each stone, is bright white rhodium … like a white frame round every stone; the sides of the cups and the
    beads stay yellow gold" made the white clearly visible, as the owner asked. (Ring C, 2026-10-14.)
24. **No masks on Higgsfield; GPT edits fix counts only where the gap faces the camera.** Nano Banana 2.1's "mask"
    role is listed but refused on submit ("Unknown media role: mask", not charged; also 2026-10-13). GPT Image 2.5
    edits put three beads in the two middle gaps but left the two outer, foreshortened gaps at two, twice, and each
    pass moved the gold (to 221, 183, 127, lemony). → Do not chain edits to fix a count; get a raw photo in the pose.
    (Ring C, 2026-10-14, 2.5 credits.)
25. **Start over instead of circling (owner, 2026-10-14).** After two failed tries, do not edit the failures: write
    a new prompt from everything the owner said and make a fresh photo from the raw photos. Ring C's fresh GPT Image
    2.5 photo (medium, 4k, two variants for 2.5 credits) got three beads in all four gaps at the first go, where
    Nano Banana 2.1 had drawn two in four tries. What made the difference: the row written out ("stone, bead, bead,
    bead, stone, …, twelve beads in total"), beads "a little smaller than a stone's cup", and GPT's better counting.
    It was also sharper (14 against 7.5–10), with a bright background (251) and strong polish (230); the gold came a
    little yellow (216, 180, 127). One variant turned two stones pink: make two variants and pick.
26. **The owner's review of that photo (2026-10-14):** the ends were blurred, the beads at the ends were bigger than
    beside the middle stone, the white rims too thin, the gold not ring A's, the quality could be better; the
    zircons were liked. Measured: the end stones half as sharp as the middle ones (14–17 against 34): the model's own
    shallow depth of field; no file asked for blur. → Every prompt asks for everything in focus and for equal parts;
    `check-photo.cjs` now fails a photo whose ends are much softer than its centre; rhodium as a clearly visible white
    frame; GPT Image 2.5 at `quality: high` for finals; ask the stone type for every piece (CLAUDE.md, staging §1).
27. **Neither model hits ring A's gold, from opposite sides.** GPT Image 2.5 (fresh, high) gave 221–224, 182–185,
    127–133: yellower and paler, whatever the prompt says about colour; its structure was right (3, 3, 3, 3 equal
    beads, clear white frames). A Nano Banana 2.1 gold-only edit with ring A's photo as colour reference overshot to
    copper (210, 148, 97), dulled the polish (209) and halved the detail sharpness. → Do not chain gold edits; the
    owner decides how to match the gold (ring C, 2026-10-14, 11.5 credits).
28. **The gold was only lighter, so a curve fixed it exactly.** Measured, GPT's gold had ring A's colour offset (red,
    green, blue around the brightness) but was brighter (191 against 172). `gold-match.cjs` darkens the gold's
    mid-tones and keeps the offset: 224, 185, 133 → 206, 167, 116 (ring A 208, 165, 114), polish 214, nothing else
    touched, focus unchanged. Owner's choice over more Higgsfield tries (2026-10-14). Measure before choosing a fix.
29. **Matching numbers is not matching the look.** The owner rejected the gold-matched GPT photo ("the color … you
    didn't do the same and the quality is different") and chose Nano Banana 2.1's own photo (1716a697) as the look:
    its gold, shadows and quality. The look is how a model renders, not one average colour. → Keep the model whose
    look the owner chose and give it what it lacks (here: a real photo of the pose, so it copies the layout).
    Nano Banana keeps the layout of a single input photo but also its look; given two similar photos it copies the
    second whole (45008794, a7e0aefe, 2026-10-14).
30. **On the hand the ring is small, and both models draw two beads per gap.** Ring C, three tries (Nano Banana
    0d8487c9; GPT high 98b78dd5, c7ae3084), even with the row written out and with the owner's rule that not every
    stone has to show (2026-10-14: "for the hand the stones can't been seen all, it is normal"). The stones come out
    too big for three beads to fit between them. The lying photos, where the ring is large, got three. → For the
    hand, give the model a real photo of the ring on a hand, or make the ring larger in the picture.
31. **A "colour change" by GPT Image 2.5 is a new photo.** The owner, on ring C's white and rose (2026-10-14): "the
    quality of the different colors are not the same … i just need the color to change, nothing else". GPT redraws
    the whole picture in its own style and at 2880 px: stones, reflections, background (white 246, rose 244 against
    yellow 247) and sharpness all differ from the yellow photo (Nano Banana, 4096 px). Lesson 12's "ring identical"
    measured only the outline. → A metal version must change only the metal's colour. Options put to the owner: a
    pixel recolour of the gold on the computer (exact, free; needs the owner's OK as a local edit) or a Nano Banana
    colour edit (same model as the yellow, still a redraw). **Owner chose the computer: `metal-swap.cjs`.** On ring C
    it kept every pixel that is not metal; white 166, 165, 169 (neutral), rose 230, 176, 144 (lighter than ring A's
    rose because it keeps the yellow photo's brightness). First version left a gold glow on the floor under the white
    ring (only red − blue > 25 was changed); the weight now starts at 8, just above the background.
32. **On a hand, colour alone cannot find the gold.** Test (owner's request, 2026-10-14) of `metal-swap.cjs --hand`
    on ring A's and ring C's hand photos: skin is hue 12–27°, lit gold 27–36°, but gold in shadow and the gold sides
    of the cups fall in the skin's range. The lit beads turned white, the shaded ones stayed gold (patchy two-tone),
    and a few skin highlights became pale specks. Fine on the lying photos (everything else there is white or grey).
    → A hand photo needs an exact outline of the ring before its colour can be changed on the computer.
    **Owner's verdict on the test: "it works, i like it."** Rule (owner, 2026-10-14): worn photos (on a hand or
    anywhere on the body) are made with `metal-swap.cjs --hand`, shown to the owner with the question whether they
    like them, and with any further work that could make them look better (e.g. the shaded beads), before they are
    final.
33. **Do not invent parts of the setting.** Ring D's first sheet said the claws rise "from a small gold basket under
    the stone"; the photo drew a gold ring under the stone, and the owner: "under the stone there is nothing … the
    stone is hold by the four prongs only". The side photos showed open space between the claws. → Describe only what
    the raw photos show; for every part under or behind a stone say what is there and what is not ("no ring, collar
    or basket"). A one-input Nano Banana edit removed it and kept the rest (outline moved 0.002), but tinted the stone
    a touch violet. (Ring D, 2026-10-15, 3 credits.)
35. **Edit from the photo the owner approved, and name only the part to change.** Ring D: an edit that described how
    the claws should run reshaped them; edits stacked on edits tinted the stone more lilac each time (red − green 4 →
    7 → 10) and paled the gold (217,178,132 → 225,179,141). The owner marked the part on the first photo ("just
    remove the thing i marked … everything else the same"); one edit of the first photo naming only that part ("the
    claws stay exactly as they are") did it, and the computer put the stone and gold back to the first photo's colours
    (`stone-clear.cjs --like`, `gold-match.cjs --target`). Ask the owner to mark the part when words are unclear.
    (Ring D, 2026-10-15.)
36. **Every metal can be made ring A's on the computer, and stones must be fenced off.** Owner (2026-10-15): make
    all the gold, white and rose the same as ring A's, for free; and "for the white gold you touch the stone" — the
    colour change had also recoloured the gold's faint reflections inside ring D's stone. Ring A measured on the ring
    itself: yellow 208,165,113, white 188,184,184 (13 levels brighter), rose 213,160,128. Now: `gold-match.cjs
    --target 208,165,113` for the yellow, then `metal-swap.cjs` (ring A targets) for white and rose, both with a
    `--stone` box round every stone (inside, only clearly gold pixels change: the stone's own pixels are below red −
    blue 30, claws 50–100). Rings C and D now match ring A within a few levels, stones changed by 0.000–0.002 on
    average. Ring B was already within about 5. (2026-10-15.)
37. **On a hand, gold in deep shadow and skin in shadow are the same colour.** Ring D's hand photo, measured
    (2026-10-15): shaded gold hue 16–23° saturation 0.63–0.94; the skin's shadow right beside the band the same.
    Three computer rules for white: plain hue (the shaded band stayed gold); hue plus nearby saturated pixels (the band
    whiter, a few grey marks on lit skin); a connected fill through shaded-gold colours (the band white, but it leaked
    into the skin's shadow along the band: grey patches). Kept the second, gentlest. Rose works with any of them (rose
    is close to gold). → White on a hand needs an outline of the ring that does not come from colour, or a model's
    colour change; the owner decides. (2026-10-15.)
34. **Nano Banana's 4k backgrounds come in tiles** 2–3 levels apart (ring D: 252 against 254.5): invisible at first,
    a lighter strip once framed. `bg-even.cjs` evens them; protect stones by their detail, not with boxes (an
    unevened box shows as a patch). (Ring D, 2026-10-15.)
38. **The polish is set when the photo is made; an edit cannot change it.** Ring E (2026-10-15): the owner saw the
    lower half of each arm and the bottom of the band satin (fine grain, flat soft gradient) while the head was glassy;
    ring A is polished everywhere. Two Nano Banana one-input edits ("mirror polish everywhere"; then the jeweller's
    set-up in words: white tent, thin black strips, bright edge line, darker middle, second highlight) left the finish
    as it was (lower third: gradient 10.6 → 10.1 and 9.6; dark reflections 3.3% → 2.8% and 2.7%; the first also turned
    the background cream). A computer test (de-grain + local contrast) brought the numbers to ring A's but the owner
    did not like it: retouchers say overall contrast and blur make metal look flat; a polished band needs crisp
    reflections painted along its curve. Why it happens: polished gold is a mirror; where the band reflects the plain
    white floor and tent it looks satin. → Put the reflection set-up in the prompt of the FIRST photo (white tent with
    thin black strips, the same crisp reflections along the whole band, no grain), and check the lower band at full
    size before anything else. Ring D's main photo measures the same in its lower band. 6 credits.
39. **On the new hand, measure where gold starts before the colour change.** Owner (2026-10-16): make white and rose
    on the hand with the free colour change too. On the new, paler hand the gold is more orange than on ring A's
    hand photo: skin at hue 0–12° and gold 12–32° (rings B, D); ring E's warmer photo skin up to about 20°, gold from
    20°. `metal-swap.cjs` started at 24°, so claws and shaded band stayed gold. Now: measure a hue histogram in the
    ring's box, then `--hand <box> --hue a,b` (13,17 for B and D; 20,24 for E). Two more fixes: the 2 px soft edge
    must not reach skin-coloured pixels (it greyed the skin touching a white ring), and the gold's pale shine is
    turned only when it is gold-coloured (bright pink skin next to the ring had gone grey). Rose: the hand photo's
    yellow is already orange-pink under the warm light, so ring A's rose looked like it; `--relative` adds ring A's
    step from yellow to rose to the photo's own gold. Rings E, B, D: white, rose and silver on the hand, 0.24–0.40% of
    pixels changed, all on the rings. Lesson 37's limit (gold in deep shadow = skin in shadow) mattered less here: the
    rings are small and the light even. Free.
40. **One background for every piece, with no protected rectangle.** Owner (2026-10-18), on the crosses' metals:
    "not the same background as the rings … I can see like a square behind them". Measured: the first `bg-even.cjs`
    left every 8 px cell near the metal as it was, so a rectangle round each cross stayed at 252–253 while the rest
    went to 254; and each photo went to its own median (254 on crosses 2B, 3, 4 and ring E; 251–252 on ring A). The
    checker's background test (minimum ≥ 249) passed them all. Version 2: the background is flooded in from the edges
    through colourless, smooth pixels (it stops at the piece's outline), set to ring A's 251, 251, 253, and the shadow
    is kept as its depth below the surrounding background, read from a smoothed copy (grain is not shadow), with the
    first 5 levels treated as tile steps and a soft fade at its edge. Checked in a 15× contrast view, where a
    1-level step shows: clean on all five cross photos, gold pixels changed 0. → Run `bg-even.cjs` (v2) on every
    finished main photo and look at it in the contrast view before sending.
41. **A piece without rhodium: turn the white setting gold on the computer, with measured ellipses.** Owner
    (2026-10-19), ring C: "there is no rhodium so use the free edit and remove it". `rhodium-off.cjs` gives every
    colourless pixel of each setting the colour this photo's own gold has at that brightness (the median gold pixel per
    luminance level; rhodium's extra 13 levels taken off). What failed first: finding the stone by its facets also took
    the smooth rim (closing joined them), and a flood through colourless pixels ran onto the floor shadow, which is as
    colourless as rhodium. What works: two ellipses per stone, measured by eye on a gridded 3–4× close-up and drawn
    back on it (the stone's, fitted to the dark line where stone meets setting, then refined by the darkest-line fit;
    and the setting's outer edge); nothing within 2.5 px of the stone's ellipse changes and dark facet lines near it
    never change (a dark facet turned gold showed as a brown dot); up to 8 px past the outer ellipse only strictly
    colourless pixels follow (the floor beside gold is warm, red − blue 15–20); the thin grey bevel and 1–2 px gaps
    between new gold and old gold change too. Margins are true pixels along both axes (scaled by the short axis they
    reached 4.5 px into the narrow end stones). Check: stone pixels changed 0, nothing outside the settings changed.
    **On a hand** the white setting reflects the skin and gold in shadow has skin's hue, so no colour test separates
    them: `--hand` changes everything inside the outer ellipse but the stone (grown 1 px), samples gold only from
    pixels of gold's hue (`--gold-hue`, measured: ring C's beads 16–24°, skin 4–12°), and caps highlight colour at the
    gold of luminance 232 so a large highlight reads warm, not white. Then the metals as usual
    (`metal-swap.cjs --hand --hue 15,19`, rose `--relative`; 13,17 greyed the skin). The checker's "moved" test reads
    the outline by gold colour, so a setting that turns gold "grows" the piece (0.006): expected, not a move.
42. **A change of shape cannot be made cleanly on the computer at hand-photo size.** Owner (2026-10-19), ring E's
    hand photo: remove the third wave with a free edit. The grooved arm is about 30 px wide in the 2048 photo, each
    ridge 5–12 px. Automatic groove tracking locked onto the wrong dark lines; with the grooves traced by hand on
    matched cross-sections, rebuilding the cross-section (two ridges meeting in one groove) gave two waves in the
    middle of the arm, but every version left a jagged edge, a seam or streaks where the arm turns. Colour changes
    (gold-match, metal-swap, rhodium-off) work locally because no pixel moves; a change in the piece's form needs a
    model (or a new photo). → Say so before trying; show the owner the best try next to the photo.
43. **A flat gold can be deepened on the computer with a tone curve, not a filter.** Owner (2026-10-20): every main
    photo copies ring A's polish (checker shine at least 212). Ring G's approved photo measured 205. `polish-curve.cjs`
    (a per-pixel S-curve on gold pixels round their own mid tone, then `gold-match.cjs`) gave 213 at 0.25 and 218 at
    0.4; nothing moved, nothing drawn, stones untouched. **Owner chose 0.4.** The earlier rejected test (lesson 38)
    used a spatial local-contrast filter, which invents texture; a tone curve only spreads the existing tones.
44. **A small 3D detail cannot be described into a photo; it needs a sharp photo of it.** Ring G's head (2026-10-22):
    four edits (12 credits) from tiny, dark raw crops, a written description and the owner's sketch each drew a
    different wrong shape (box with a hole, eight-claw crown, V and O, a row of round holes). When a detail is smaller
    than about 50 px in every raw photo, ask for a close-up of it before the first credit.
45. **Flat mirror gold needs a light tent, or it turns black.** Zodiac pendants (owner, 2026-10-26): the openwork
    Greek-key frame and the coin's figures are flat and mirror polished; the quality block's "dark mirror band" made
    the model put black reflections on them ("a lot of black points that are looking bad"). The fix that worked (one
    edit each): "lit as in a jewellery light tent with large soft white panels, so every flat mirror surface reflects
    bright warm gold with soft gradients; no black patches". Polish still measured 218 and 223. Also: a small sign or
    symbol is copied from a zoomed crop of the raw photo given as its own reference (the coin's ♏ is drawn as three
    columns under a wavy line, not the font's curly m), and a smaller piece gets `frame-photo.cjs --size` so the
    customer sees it is smaller (coins 0.72 against the openwork's 0.807).
46. **Pendants: copy the construction from the sharpest photo, and the light from our own cross, not from the raw.**
    Owner (2026-10-26), after the corrected Scorpio tests: "do you think I am happy with it". The owner's new photos
    hung on a nylon thread (Leo coin, Libra openwork) showed what every pendant of a family shares: a plain tapered
    bail (a folded flat strip), a flat jump ring of sheet gold, and on the coins a fine woven (cross-hatched) texture
    with the figure flat and mirror polished, no raised rim. Edits of the earlier tests kept their wrong bail, rim,
    domed figures and line texture. Made new from scratch with only two references, the sharp raw crop (construction)
    and cross 08's finished main photo (light: straight front view, flat mirror gold in a soft gradient, never black):
    both right at the first try, shine 229 and 226. The owner: "you are the one with the knowledge": choose the light
    per kind of piece (flat pieces like the cross, not ring A's dark mirror bands), and say why.
47. **Dark wall lines on a flat openwork piece: fill them from the gold beside them, never lift every dark pixel.**
    Owner (2026-10-26), Libra: no dark lines inside the circle. A Higgsfield edit (3 credits) only softened them. A
    global lift of dark gold flattened the polish (shine 215) and left black specks where near-black pixels were
    skipped. `wall-lines.cjs` replaces only thin dark pixels with the mean gold face within 10 px (a second pass at
    6 px catches dots on the outer edge), below the bail: lines gone, polish kept (216).
48. **Not every dark line is a fault.** Owner (2026-10-26): the Libra with its wall lines removed by `wall-lines.cjs`
    "looks bad"; the photo as the model made it (test 3, 89c6f120) was chosen. The thin darker walls give the frame
    its depth. Keep `wall-lines.cjs` for reference only; show the owner a removal before treating it as a method.
49. **Zodiac signs: only a sharp close-up gives the right figure.** Leo and Libra (sharp photos on a thread) were right
    at the first try; the openwork Scorpio from a soft raw photo came out as a generic scorpion twice (6 credits), even
    with a zoomed crop and a written description. For every sign ask for a close-up like the thread photos before the
    first credit (lesson 44).
50. **Reuse a figure that is already right.** Owner (2026-10-26): "the only thing you need to change is the model of
    the scorpion … you made it in here" (test 1, c876c67c). Copying a figure from an earlier generated photo into the
    approved photo (edit of the approved Libra with the earlier photo as the second reference) worked at once; a raw
    photo or a description did not (two tries). Before a new try, look through the earlier results for the part.
51. **Ask before every credit (owner, 2026-10-26: "you have to ask before you do anything because I see things that
    are wrong").** For the zodiac signs: show the result and ask before any fix or new try, even when the fix looks
    obvious; the owner sees errors I miss (Capricorn's horn touching the ring, Virgo's pose, the archer's arrow).
52. **Relative size comes from the owner's worn photos, not from coin sizes in words.** 2026-10-27: on the owner's neck
    photos a zodiac coin is ~148 px tall with its bail against ~219 px for an openwork pendant (two thirds). The coins
    at 72% of the frame looked almost as big as the openwork at 80.7%; reframed at 55% (owner's OK), free.
53. **Worn photos in other metals on the computer: separate skin from chain by brightness, not by colour.** 2026-10-27,
    zodiac neck photos: in shadow, skin has gold's hue and saturation (hue 23-28, saturation 0.55-0.70), so
    `metal-swap.cjs --hand` turned it grey; it is dark (brightness 50-76) where the chain is bright (above 170).
    Restoring the original wherever brightness is under 120, outside a box round the pendant, cleaned it. A cool grey
    background also helps (the warm greige one was picked up as gold).
54. **When the figure's size and place matter, edit the owner's photo, not ours.** Openwork Leo (2026-10-27): three
    edits of the approved Libra photo with the raw crop as a second reference drew the lion too big or touching the
    ring. Making the raw crop the first image ("turn this photo into a catalogue photo like the second; keep the
    pendant exactly, change only the photography") kept the lion's size, design and place at the first try.
55. **Shopify takes product images up to 20 MB and 5000 x 5000 px.** A 4K PNG worn photo is 32-33 MB, too big. Every
    final photo is saved at 2048 x 2048 (main photos already were, by `frame-photo.cjs`); worn photos are resized to
    2048 too (at most about 8 MB), with the 4K original kept in the piece's чернови (owner, 2026-10-27).
56. **Stones look like a premium online jeweller's, on every piece with stones** (owner, 2026-10-29, ring G, after
    seeing them: "from now on i want the stones for every jewelry we make with stones to be like that"). The model's
    own stones come out soft, flat, often pink or lilac. One Nano Banana 2.1 edit of the finished yellow photo (3
    credits) with the prompt "change ONLY the look of the stones ... crisp and icy colourless white ... sharp facets
    with strong contrast between bright white and deep dark grey-black facets in the pavilion; a bright star in the
    table; pin-point sparkles; a few small flashes of rainbow fire; never milky, cloudy, flat, pink or lilac" (job
    3a6185a8). The edit redraws everything a little, so `stone-look.cjs` takes from it only the stone pixels inside
    the stone boxes and keeps the approved gold, head and background; then white and rose with `metal-swap.cjs`. A
    first version also took the flat background inside the boxes and left visible rectangles: background is excluded.
    **For a new piece no extra edit is planned** (owner asked, 2026-10-29, why it should cost more): the stone
    description goes into the first prompt, and ring G's finished yellow photo (`11 Пръстен с камък в средата/жълто
    злато/01 ...`) is added as the stone reference, so the stones come out right in the same 3 credits. The stones-only
    edit is the fallback, only when they still come out soft or tinted, and for pieces that were finished before.
57. **Yellow gold must read clearly yellow next to rose** (owner, 2026-10-30: "make the yellow gold more brighter or
    at least not be that close to the rose gold"). Ring A's 208, 165, 114 and the rose 213, 160, 128 differ almost only
    in blue, so the two looked alike. Test on the spiral ring: A 212, 172, 104 (owner's choice), B 216, 180, 98
    (lemony, brassy). The new yellow is the standard. On worn photos `gold-match.cjs` must not be used: it measures
    the "gold" over the whole photo, skin included, and pushed the chain to neon with yellow specks on the skin.
    `gold-only-merge.cjs` finds the gold by comparing with the white version (made by metal-swap with the photo's
    own settings) and moves only those pixels by the fixed ratio new / old.
58. **A circle frame must be a true circle; never send one that is not** (owner, 2026-10-30, openwork Virgin Mary:
    "fix the ring it is not a good one i didn't saw it"). The model drew the outer ring bulging on the left and
    flat at the top; I had noted "ring slightly uneven" and sent it anyway, and the owner approved it without
    seeing. Fixed with one edit of the approved yellow (3 credits): "change ONLY the frame circle into a perfect
    circle, same diameter, centre, thickness; keep everything else pixel for pixel", real phone photo as second
    image. Measure roundness (fit a circle to the outer gold edge, deviation under about 2% of the radius) and look
    at it before sending any round pendant; a defect I see goes in the message to the owner, not only in the log.
59. **Each Nano Banana edit drifts white rhodium towards pink/lilac; measure it before the colours** (2026-10-31,
    tree with white leaves). After three edits of the same photo the white leaves read lilac (green 201 -> 194 while
    red and blue stayed), and `metal-swap.cjs` carried it into the white and rose versions. `neutral-white.cjs` sets
    every pixel whose green is below both red and blue back to neutral (gold and rose never are); run it on the yellow
    and again on the white and rose made from it. Compare a white part with the first try zoomed in before sending
    the metals. A free local fill of a groove on a flat gold leaf did not work: the two halves differ in shading and
    every patch showed; that needs the AI edit or is left (owner chose to leave it).
60. **A pendant's main photo copies the owner's best angle as it is; never straighten it (owner, 2026-11-05, pearl
    pendant).** Asked for "perfectly upright, front up", the model turned the pearl pendant to face the camera and the
    jump ring flat; the owner: "it is not the same ... don't change the model or the positions". The main photo is now
    an edit of the three-quarter phone photo (4622b475: bail seen from the side with its fold open, jump ring edge-on),
    and the straight phone photo (4a5700e2) is made as a front view only for pasting on the neck. For a piece with a
    pearl or any non-gold part, `paste-pendant.cjs` cuts it away (it keeps only gold): give it a cut-out PNG made by
    flooding the flat 251,251,253 background from the edges (pearl kept), and clear the light hole inside the jump ring.
61. **Red (and other coloured) stones are not protected by `--stone` boxes; a long shadow needs a smaller frame
    (2026-11-05, red ring).** Inside a stone box `gold-match.cjs` still changes pixels whose red − blue is over 35, and
    a ruby-red stone is, so the stone turned orange. Put the stone back from the source by hue (red under 22° or over
    330°) after gold-match, or measure the stone before and after. And the standard frame (0.807 of the height) cut the
    diagonal ring's long shadow at the left and bottom; the owner: "you cut too much". Measure ring plus shadow first
    and frame with `--size` so the whole shadow stays in (0.70 here).
62. **`bg-even.cjs` can erase a soft shadow that crosses the model's background tiles (owner, 2026-11-05, red ring:
    "look how the shadow is seen").** Compare the shadow with the raw result in a contrast view after every background
    step. When the background is tiles of different flat levels, use `tile-even.cjs` (divide by each tile's level, so
    the shadow keeps its darkness), then flood only near-neutral 247-255. For a long shadow, frame ring and shadow
    together (centre the pair, keep the whole shadow in), not the ring alone.
63. **Frame every new main photo with `frame-photo.cjs c`: the piece centred exactly at 50% / 50%, 70% of the height,
    even if some of the shadow is cut (owner, 2026-11-05, red ring: "i like the left one i want you when you do the
    free edit from now on to do it like that even if it cuts some of the shadow").** This replaces lesson 62's
    "frame ring and shadow together": the owner did not like the ring off-centre ("stop moving to the left the ring
    i want it in the center"). The older frames 1 and 2 stay on the pieces already made. A piece kind with its own
    size (e.g. the zodiac coins, 0.55) keeps it, still centred. With a red stone, `check-photo.cjs` reads the white
    metal as warm because the stone is in its average: measure the band alone.
    **2026-11-07: 76% of the height, not 70%** (owner: "make the ring a little bit bigger"; chose 76 from 70/74/78/82).
64. **Yellow gold is 210, 169, 109 since 2026-11-07** (owner, shown on the red ring old 208,165,114 / A 212,172,104 /
    B 216,180,98: "something between A and the old one"; then "i want the standard yellow to be the one between A and
    the oldest"). Defaults changed in gold-match, check-photo, gold-only-merge (now --from 212,172,104 --to
    210,169,109), rhodium-off, rhodium-to-gold and the prompts. White 188,184,184 and rose 213,160,128 (ring A's) unchanged.
65. **Rose gold is 202, 152, 122 since 2026-11-07, 5% darker than ring A's 213, 160, 128** (owner, red ring: "the
    rose gold might be a little bit too bright"; chose 5% from 5/10/15%). Default in `metal-swap.cjs`; the checker's
    rose is now 215, 154, 130 (measured). `metal-swap.cjs --target r,g,b` tries any other colour.
66. **Moving finished photos to the 2026-11-07 colours: yellow with `gold-only-merge.cjs` (defaults now 212,172,104 ->
    210,169,109), rose with the new `rose-darker.cjs` (same result as metal-swap's darker rose, mean 0.2 levels off on
    the red ring); both find the metal by comparing with the piece's white photo.** That only works when the white
    photo was made from the yellow one (same skin, same floor). Ring A's three hand photos were made separately: the
    whole hand differs, and a box round the ring still darkened skin specks (skin and rose share hue 15-29 deg). Its
    yellow hand is kept with the change limited to a box round the ring (skin unchanged by eye); its rose hand stays
    as it was. Check every result with a change map (where pixels moved) and a zoom on the skin.
67. **The same measured gold looks different on different pieces; match the look, not the average (owner, 2026-11-07:
    "i want the color on one ring to look the same on all of the others").** Ring A and the red ring both measured
    about 210,169,109 but ring A's gold leaned orange (hue 36 deg, median brightness 223) and the red ring's yellow
    (45 deg, 244). `gold-look-match.cjs` maps hue, saturation and brightness of the gold onto a reference photo's
    (the red ring's, `15 .../Пръстен/жълто злато/01`). Thin pieces (beads, chains) still look lighter than a wide
    band with the same numbers, because of the white between them: the owner chose `gold-deepen.cjs ... 1.25 0.94`
    (option 2 of 4) for ring A, and the same for its rose (owner: "deeper"); then rings 02, 03 and 04 the same (the owner chose deeper even for the smooth band of 04). Worn photos cannot be matched this way: skin has gold's hue and turned yellow and
    blotchy (ring A's hand) — they stay as they are.
68. **All finished main and lying photos reframed with `frame-photo.cjs c` (76% of the larger side, centred; owner,
    2026-11-07: "make them all the same size"), crop only.** Shot c now measures the larger of height and width, so
    a lying ring (wider than tall) is 76% of the width. `--extend` copies the edge when a shadow reaches it. Never
    even or flood the background while reframing (owner: "don't touch the shadows keep the original ones"); the
    first pass did and was redone from `чернови/преди рамката 2026-11-07`. Worn photos are not reframed.
69. **White gold has a standard too: the red ring's white (owner, 2026-11-07: "we should have a color for the white
    gold too").** All whites were already neutral (blue about 4 below red), but the red ring's was much brighter
    (median 223 against about 200), so the others looked grey beside it. `white-look-match.cjs` maps the brightness
    of the metal (found with the yellow photo of the same frame) onto the red ring's white and gives it the same tint;
    stones, background and shadow are not touched. Two traps: the ruby is "gold" in the yellow mask, so pixels that
    are coloured in the white photo are skipped (otherwise the darks went too deep); and a pearl's edge reflects gold
    in the yellow photo, so the pearl ring needs `--keep` round the pearl (it turned grey at the prongs). Silver is
    the white file. Worn photos are not changed. Originals in `чернови/преди белия цвят 2026-11-07`.
70. **Only the rings share one frame size; other pieces keep their own (owner, 2026-11-07, crosses: "don't do the
    frame the one we made before is good ... the crosses are with different sizes they are not like the rings").**
    Crosses, pendants, earrings and sets get only the new colours (yellow and rose: `gold-look-match.cjs` with the red
    ring + `gold-deepen.cjs 1.25 0.94`; white: `white-look-match.cjs`; silver = white); their crop is left as it was.
    Crosses 06–09 done this way; originals in `чернови/преди цветовете 2026-11-07`.
71. **White = metal-swap from the look-matched yellow, the way the red ring's white was made (owner, 2026-11-07,
    zodiac pendants: "the white zodiacs are actually bad they have white outside the jewelry ... the ring that hold
    the other ring for the chain ... there is white there too").** `white-look-match.cjs` changes only what is gold in
    the yellow photo, so the rhodium sign stayed grey beside a bright frame ("you missed some places"); trying to find
    the whole piece by its outline (`--piece`) whitened the backdrop inside the openwork and the hole of the jump ring.
    `metal-swap.cjs white` on the yellow photo after `gold-look-match.cjs` (before `gold-deepen.cjs`) gives 218, 214, 214,
    brightness 176/225/236, against the red ring's 214, 210, 210 and 168/223/233, with nothing outside the gold touched
    and rhodium parts left as they are. `photography/recolour-piece.cjs` now does the whole colour pass for a piece in
    one step (yellow, rose, white, silver, backup, before/after sheet), and the `photo-checker` agent
    (`.claude/agents/photo-checker.md`) checks the result zoomed in. Words: the loop the chain goes through is the
    **bail** (ухо / халка за синджира); the small round ring joining it to the pendant is the **jump ring** (халкичка).
72. **A white photo made from yellow keeps the gold's pink glow outside the metal (owner, 2026-11-07: "check all the
    places").** The backdrop seen through openwork, the walls of the openings and the shadow round a sign were pink,
    because metal-swap.cjs only changes clearly gold pixels. `photography/white-neutral.cjs` gives everything that is
    not metal the backdrop's own tint, keeping its brightness; strongly coloured pixels (a stone's fire, a ruby) and
    `--stone` boxes (a pearl) are left alone. Part of `recolour-piece.cjs`. Ring 01 (ring A) is the only piece whose
    backdrop is not exactly 251, 251, 253 (252–253, one or two levels, not visible); ring 11's corner is its shadow.
73. **A pearl needs protecting in the yellow and rose colour pass too (2026-11-07, pearl pendant).** `gold-look-match.cjs`
    and `gold-deepen.cjs` map every warm pixel, so a pearl's lustre came out in yellow blotches and the white inherited
    them. `recolour-piece.cjs --stone` now gives back the old pixels inside the box except clearly gold ones;
    `--pearl-reflect` for pearls that mirror the gold (studs, pendant 01): reflections stay in yellow and rose, and in
    white they take the pearl's own colour.
74. **Background on a 4k render with a long shadow: `tile-shadow-even.cjs` (2026-11-08, red earrings and pendant).**
    `bg-even.cjs` cut the shadow at a tile 5 levels lighter; `tile-even.cjs` divided the piece too and, in tiles mostly
    covered by the piece, turned a stone magenta and left blue patches. The new script reads each tile's level from
    its background only and never touches the piece. Tile lines in these renders: x 983, 1950, 2916, 3890; y 983, 1966,
    2916, 3480 (check the contrast view: stretch 235–255). `check-photo.cjs` counts a red stone as metal: measure gold
    alone (hue 25–70).
75. **A stone's pale facets can turn peach in rose, even inside `--stone` boxes (2026-11-08, bezel pendant).** The
    soft-rose step of `metals-from-yellow.cjs` reads cream facets (red − blue 6 to 45) as pale gold and does not look at
    the boxes. After rose, copy the stone's pale pixels back from the finished yellow inside an ellipse just within the
    stone (red − blue under 45 in yellow, full strength; fading out by 60), and check the rose zoomed in.
76. **White gold looks like the white floor when a piece is cut out (2026-11-09, home tile).** `collection-compose.cjs`
    made the white ring's band see-through and punched a dark reflection out of a rose band as a hole. White and rose
    have the yellow photo's exact shape, so pass `--mask <yellow photo>` after each white or rose `--piece`, and look
    at every placed ring zoomed in. Its pixel report above 0 also means another ring is covering this one: move them apart.
77. **Scene pictures with several pieces: the AI makes the whole picture (owner, 2026-11-09, home tile: "use ai for the
    pictures ... not you to cut").** Pasted rings looked like stickers: white-studio light, no contact with the cloth.
    Nano Banana 2.1 at 4k, the finished photos as references and each ring's stone counts in the prompt, gave rich light
    and real contact in one try. The rings are redrawn, so compare each with its original zoomed in and tell the owner
    what differs. Ask for the rings inside the safe zone; here they span 20–82% of the height, too tall for the tile.
78. **Yellow 209, 167, 111 and white 3% darker since 2026-11-12** (owner, on the red ring: yellow "between the 1 one
    and the 3" = ring A's and 2026-11-07's; white "a little bit darker because right now it is to bright", 3% chosen
    from 3/6/9%). Finished photos moved with a fixed ratio on the metal only: the metal is where the yellow and white
    photos of the same view differ (warm pixels for yellow, neutral ones for white), so skin, stones and the floor stay.
    Show colour choices on one finished piece side by side, never as flat swatches (owner: "a picture of the ring").
79. **Design details come only from the owner's piece, never from the model's idea of "luxury"** (2026-11-12, bracelet 01: the model added diamond-cut lines to a plain heart because the beads had them). Say "plain, smooth" for every part that is plain. When an edit is merged back, take only the changed part's pixels (a colour mask), never a box: a box carried the edit's lighter background and showed as a square.

80. **Bracelets (2026-11-12): the model can leave a faint blurred copy of the piece above it** (5 of 14 red-cord results). It sits on background only, so `ghost-clear.cjs` paints the rows above the bracelet with the background colour (no credits); adding "ONE bracelet only in the picture, nothing above it" to the prompt stopped it in the next three. Name what a piece does NOT have when the model likes to add it: "toes" became stones until the prompt said "NO stones anywhere: the toes are gold". Dark patches on polished gold in phone photos are reflections; say "no black on the piece" or the model paints it dark.

81. **Worn bracelets sit on the BACK of the wrist, never the inside (owner, 2026-11-12: "don't ever put on the oposite side of the wrist the braclets").** "Hand relaxed and softly closed" made the model turn 5 of 13 wrists palm up. Every worn-bracelet prompt says: "THE BACK OF THE HAND FACES THE CAMERA: the top of the hand and the knuckles, the palm turned down and never visible, never the inside of the wrist; the bracelet lies across the BACK (outer side) of the wrist". Check the side before saving. Pose and size come from the owner's own wrist photo of the same piece (second reference). The nsfw filter refused two wrist prompts that said "flawless skin with no visible hair" and named "the man's arm"; "a slender lady's hand and wrist, smooth skin" passed.

82. **A red cord (or any red part that is not a stone box) spoils `metal-swap.cjs`** (2026-11-12, bracelets): the cord counts as gold in the average, so rose came out pale and blotchy. `red-cord.cjs mask` before the swap and `back` after it; then rose and white measure like every other piece.

83. **Colour drift came from stacking edits and matching only the mean (2026-11-17).** Every new yellow photo starts from the AI original and goes through `gold-standard.cjs` (whole tone scale, metal only, spill check), never through gold-match.cjs on an edited copy. **bg-even.cjs can cut a long soft shadow** (ring A: ragged end at the left); use `bg-soft.cjs`, which keeps the shadow whole, and look at the shadow's ends zoomed in.

84. **Worn photos: turn the hue, keep the scene's light (2026-11-17, ring A's hand).** Skin and gold share the hue (15–30°) and colour, so the ring's outline comes from the AI white-gold version of the same photo: where saturation drops between yellow and white is exactly the ring (shrunk 6 px at 4K, feathered) → `gold-standard.cjs --only mask.png`. The studio tone map (and `--keep-light`) lifted or flattened the gold to studio values and read pale or olive; `--turn -6` (only the hue, toward yellow) matched the approved F main photo by eye. On pink skin a full numeric turn (−13.5°) reads olive: judge next to the main photo, not by the number.

85. **Worn photos with stones and two-tone metal: outline with BiRefNet, recolour only inside it (2026-11-22, set 21).** On the new AI worn photos `metal-swap.cjs --hand` painted the skin (skin and gold share hue and saturation). Instead, `photography/worn-metals/masked_swap.py` outlines the piece with BiRefNet on tight crops (600-1100 px round the piece; along a chain, a grid of 1024 px tiles; a tile read as one solid area is dropped, small far blobs too) and keeps metal-swap's result only inside that outline. Rose this way is clean. **White from two-tone**: metal-swap's white came out grey (about 135 against the rhodium parts' 205) with a grey rim; `white_from_two_tone.py` works on the original photo instead: the gold parts are found as areas (b* > 16 inside the outline, closed so their highlights join), their tones are remapped to the piece's own white parts and given that white's colour, so all metal reads as one white and stones, skin and the white parts keep their pixels. Saturation, G-B or (R-B)/R thresholds each failed (highlights stayed yellow, or warm rhodium was touched): pick the gold as areas, not pixel by pixel.

## Ads with several pieces: lay them out first (2026-11-19, set 25)

Two rounds drew the star pendant almost twice a stud's width though every prompt gave the ratio; the owner: "the
pendant is a little bit bigger than the earrings". A model guesses relative sizes. Fix that worked first time:
`photography/ad-layout.py` cuts each piece from its finished yellow 01 photo and lays them out at true relative size on
grey; that layout goes in as image 1 ("keep the pieces exactly where and as big as they are; replace only the grey"),
the product photos as detail references. The AI still makes the whole picture (no pasting into the final).
- Do not give an earlier picture as "scene reference" when the layout changes: the model copies the earlier sizes
  and ignores the new layout (round 4, 6 credits lost). Describe the scene in words and give only the layout and
  the product photos. Owner, 2026-11-19: do not retouch the gold colour of ad pictures afterwards unless asked.

86. **Earring pairs from a phone photo: the angle must be ordered, and a stone reference can leak (2026-12-07, pieces
    34–42).** With three references (raw crop, ring G, ring A) one result drew ring G next to the earrings, and three
    turned low-angle hoops into tall upright hoops with big stones. The redo that worked first time: only the raw crop
    and ring A, "keep only the pair of earrings of image 1 (image 2 is only a reference for light; never draw its
    ring)", and "same camera angle and orientation as image 1; do not stand them upright, do not enlarge the stones".
    Stones still came out crisp from the words alone.
87. **Every new photo: gold-standard.cjs --keep-sat on the AI original (owner, 2026-12-07: "do your work how you did it on
    the zodiac signs that are ажурни so every product can look perfect").** Without --keep-sat the script paints the
    warm floor, contact shadow and gaps gold (41 standing: gold puddles under the feet), and hand-made masks after it
    leave grey smudges on the metal. With --keep-sat the metal alone becomes gold F; then bg-soft, frame c, check, and
    if the shadow is warm, make only low-saturation pixels (under about 38) neutral grey. No masks, no composites.

- 2026-12-07 (40): rhodium-off.cjs needs a real photo with clear stone outlines in cups; on a small AI picture where
  the claws are separate balls between stones, the hand-drawn ellipses left grey patches and gold spill. There one
  Nano Banana edit "change only the claws and rims to yellow gold" kept the model exactly (3 credits).

88. **Worn photos: size from the raw, fit from real life, a new scene each time (owner, 2026-12-09).** The 49–52 worn
    photos copied his raw literally: one grey backdrop on all four, rings halfway up the finger as on his hand. Owner:
    the ring goes "how a normal person who knows their size would wear" it, the background differs on every photo, the
    pose may differ, and the size on the hand stays as in his photo; the same for every kind of jewellery. Prompt:
    "pushed all the way down to the base of the finger, snug ... keep the ring's size compared with the finger exactly
    as in the first photo", a scene chosen per piece.

89. **Rose and white of a worn photo fail locally when the AI's gold has the skin's hue (2026-12-09, rings 46, 49–52).**
    Gold at 14–18° against skin at 10–22°: metal-swap --hand, GrabCut and hand-drawn outlines each left gold band ends
    or grey patches on the skin. Check the hue of the gold against the skin in the yellow worn photo before promising
    three metals; when they overlap, ask the owner how to proceed rather than spend hours on outlines.

- **Worn photos in another metal: keep the scene's light (owner, 2026-12-22: "too bright, not real").** Recolouring a
  worn silver photo to the studio main photo's gold brightness makes the piece glow as if pasted on. Keep each pixel's
  own brightness (only a slight lift of the patina, 0.8; white 0.68) and take only the colour (hue and saturation) from
  the approved main photo's gold at the same brightness.

- **Real-looking jewellery comes from the 3D model, not from a prompt (owner, 2026-12-25: "real but ugly", then "go in
  ijewel.design").** For the Christmas video the AI-drawn Коледна звезда pendant was wrong in design, then too rough.
  The shop's own model on ijewel.design (yellow gold, 11th studio light, soft edges, quality Ultra, black background,
  floor hidden) gives the exact design with real reflections, still or turning (turntable MP4, exported at 2160 px on
  the free plan). The AI makes only the scene and its motion; the turning pendant is laid in frame by frame, behind the ribbon.
- **A piece that moves in a video (owner, 2026-12-25, three rounds):** it must belong to the scene, never slide over a
  picture. It passes *between* things (behind the loops that are nearer, in front of those farther away), casts its
  shadow on what is behind it and takes the shadow of what is in front; soft things answer (the ribbon lifts, then
  springs back); it hangs from its ring and swings with weight. At the end it is in front, straight, facing the camera
  and still, then it shines. Kling smears fine openwork while it moves, so take the scene from Kling and the piece from
  the iJewel turntable. Plan each keyframe as "what must be seen now", one change per keyframe; check it on a phone.
- **One film, not parts (owner, 2026-12-25, Christmas video 3 rejected: "the whole video is on parts"):** version 3 was two
  Kling clips and then a still picture, so the snow fell at 4.5, 10 and 1.5 px a frame, the tree froze, and the pendant
  was cut up behind the loops and moved stop-go. What works: one Kling 4.0 clip for the whole length (3-30 s) with the
  scene kept alive by keyframes that lean slightly left and right; no snow in the clip; one snow layer over everything in
  screen space (a camera move must not change its speed); the piece on a circle **wider than the object it goes round**
  (radius = half-width + half the piece) so nothing is ever cut; path timed by its length, soft start and end; the
  shadow on satin is a deeper pink, never grey. Measure the speed of the piece and the snow over the whole film.
  The precision analysis then rejected two fast turns: behind the wide part of the tree the star became dark, soft pieces.
  Final: **one slow turn** that passes behind only near the narrow top, the piece kept sharp and bright there, really turning
  (52 degrees on the turntable, so its depth shows), about 14 px a frame, the ribbon tip gives when it lands, and the shine
  falls on a strong piano note.
- **What rests on a moving thing moves with it (owner, 2026-12-25, Christmas video 5):** the star stood still while the ribbon
  tip swayed about 25 px under it. Track the support frame by frame (optical flow) and give the piece the same sideways
  movement, lean and dip after it lands. **Pace:** the owner asked for 50% faster; about 12 s suits this film. Speed up by
  rendering again at 30 frames a second with calculated in-between frames, never by dropping frames, and place the music
  again so its strongest note falls on the shine.
