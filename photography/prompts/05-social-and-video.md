# Prompts for main photos, post and ad pictures, and videos (tested 27 December 2026)

Short, concrete, positive. From the makers' own guides (Google, Kling, Seedance), Astria's jewellery prompts and our own test
(`reports/AI model test 2026-12-27.md`). For these uses it replaces the long „never / not / luxury / flawless“ prompts.

## Rules that made the difference

1. **Real phone photos first, cropped close to the piece.** Three of the design (above, side, three-quarter) and one of its size on a
   body. Not our finished picture: its even gold is copied and looks like a toy. No words or cups in the crop if possible.
2. **Give every picture one job:** „Image 1: copy the face. Image 2: read the mane. Image 4: the size.“
3. **Describe what the metal reflects, not that it is beautiful:** „a bright line from the window lies next to dark brown reflections
   of the room“. Never: luxury, premium, flawless, ultra realistic, rich warm gold.
4. **One light, with a side and a time:** „one window from the left, overcast, 5500K, the right side falls into soft shadow“.
5. **Ordinary skin:** age, pores, creases, veins, short nails.
6. **A camera:** lens, aperture, height, distance, where the piece sits, what is out of focus.
7. **Say what you want.** Negatives only for: no cuts, no text, no other jewellery.
8. **Name the finger by counting**: „the ring finger, the one beside the little finger“. (The test picture put a ring on the middle one.)
9. **Hand photo as size reference:** say „size only, a different hand“, or the model copies its marks (it copied a wound).
10. Change one thing between two tries. A weak picture never becomes a good video.

## A. Raw photo → main photo (GPT Image 2.6, high, 1:1)

> Turn the phone photo in image 1 into a studio catalogue photograph of the same [ring]. Keep the camera angle, proportions and
> thickness from image 1. Images 2 and 3 show the same piece from above and from the side: use them to read the details.
> THE PIECE: [counts and shapes only: stones, claws, beads, splits, openings]. Edges are thin and crisp, flat faces meet at clear lines.
> METAL: polished 14K yellow gold. Bright window-like strips lie next to dark brown reflections, as in image 1, so every flat face
> reads as a mirror.
> STONE: transparent [colour] with crisp facets, dark ones beside bright ones.
> SET: stands upright on a seamless off-white surface, colour #FBFBFD, the same tone edge to edge. A large softbox from the upper right,
> two narrow black cards beside the piece. A soft neutral grey shadow falls to the left, a thin dark contact line under it.
> CAMERA: 100 mm macro, focus stacked, everything sharp. Centred, about half of the frame height.

Then the usual local finish (`gold-standard.cjs --keep-sat`, `bg-soft.cjs`, `frame-photo.cjs c`, `check-photo.cjs`). **The finish and the
owner's OK on the new look are still open**; products already on the site stay as they are.

## B. Post or ad picture, worn (GPT Image 2.6 when the piece is large; Nano Banana 3 for a wide scene)

> Photograph a [woman of 35] wearing the exact [ring] from images 1 to 4. Images 1, 2 and 3 show the same piece from [..]: use them for its
> design, its pale 14K yellow gold and its reflections. Image 4 shows only its true size, on a different hand.
> THE PIECE: [counts].
> SCENE: [one ordinary moment: where, what the hand rests on, what the fingers do, what gives way under them].
> The ring sits at the base of the ring finger, the one beside the little finger, stone to the camera.
> LIGHT: [one window, side, weather, Kelvin]. The other side falls into soft shadow. In the polished gold a bright line from the window
> lies next to dark brown reflections of the room.
> CAMERA: 85 mm, f/4, vertical, 40 cm away. The piece takes about a quarter of the width, a little above the centre.
> SKIN: visible pores, fine creases, faint veins, uneven tone, short natural nails. Fine film grain, muted natural colour.

## C. Video, 11 s, filmed like the brands (MiniMax H3, 2K, 9:16)

Rewritten the same day: the owner rejected the 6 s single shot with a slow zoom and a tapping finger. How brands film and why:
`reports/How brands film jewellery 2026-12-27.md`.

1. **A small story with a reason to move**, about seven steps (set Жар: strike a match, light a candle, put on the ring, blow it out).
2. **One portrait first** (GPT Image 2.6): the person wearing the pieces, clothes, place, light. Approve it.
3. **One first frame per shot**, each made from the portrait plus the photo of the piece in that shot: „Another shot of the same film as picture 1:
   same woman, same dress, same light. Close-up of …“. Zoom in: claws, finger, size.
4. **Each shot 4 s from its frame**, 8 credits; keep the best 1–2 s:

> Static camera on a tripod, the framing never changes. One shot at normal speed.
> From the first moment [the action, already going on: who moves what, where to, what gives way], then [how it ends].
> [What the piece does because of it: the earring swings from the clasp and comes to rest.]
> The [piece] is rigid metal and keeps its exact shape. Candlelight slides along the gold; the stone stays the same deep [colour] with small
> bright facets. Real skin.

5. **Cut:** action in the first half second; three close views of the jewel in the first 3 s; 1–1.7 s a shot; the last shot about 2 s. Cut while
   something moves. A closer view is another shot, never a zoom.

- Never write „push-in“, „closer“, „handheld“. Never fingers that move for no reason.
- Never write that a stone „lights up“, „glows“ or „flashes“: the lion's eye became a pink lamp.
- Animals or faces in metal: „a solid cast metal object: the face keeps exactly the shape of the first frame“.

## Time and credits

Seven shots: portrait 2, frames 12, videos 56 = about 70 credits, about 25 minutes of rendering side by side. Fewer shots cost less.
Check each clip's first, middle and last frames and the piece enlarged before cutting.

## D. One trick, one piece (owner's examples, 27 December 2026)

The Tiffany and MoonMagic posts the owner sent have one simple idea, one piece and a plain background, almost no hands. Take the idea
and make our own; do not copy the post.

1. **The pose is the current shop main photo's** (after looking at every photo of the piece). The raw view from above goes in as a second
   picture, or the model invents the band (the candle film of ring Жар had a V-shaped slot and was rejected).
2. **Swipe post:** make the last picture first and check it against the shop photo. Make the earlier ones as edits of it: „adding snow
   only. Do not move, turn or resize the ring, pixel for pixel“ (Nano Banana 3). The ring then stays in the same place in all of them.
3. **Video from the same pictures:** MiniMax H3 with the first picture as `start_image` and the last as `end_image`, so the ring is fixed
   at the end. A closer view is a second shot, never a zoom.
4. **Taller frame (3:4 to 9:16):** extend the background locally. Higgsfield's outpaint redrew the scene with a tiny ring.

## E. Ring on a hand from the website photos (2 January 2027, ring Лотос; first try that got the ring right)

Before it, four versions made by editing and repairing one picture were wrong. Sources: blurbly.ai and ai-media-studio.com (tested prompts).

1. Image 1 = the shop main photo (the design). Image 2 = a tight close-up of the ring from the shop worn photo, **turned so the ring
   points the way it must in the new picture** (`rotate`, no fingertip or wrist visible). No rough composites, no earlier AI tries.
2. Fingers pointing up; say which way the ring points („its tip pointing straight up to the fingernail“).
3. GPT Image 2.6, high, 2k, **count 1–2 (2 credits each), more only if they are wrong**. Keep the right one, drop the rest: finger, direction, band, loops, stone count. No repairs.

> Image 1 is the product: [piece, metal]. Image 2 is the same ring seen from above on a finger: copy the flower and its direction from image 2.
> Close-up jewellery photo: this exact ring on the ring finger of an adult woman's left hand. [Where the hand rests], fingers pointing up.
> Keep the ring identical: [every part once, with count and place]. The band leaves the flower once on the left and once on the right, lies on
> top of the skin straight across the finger and wraps round both sides out of sight.
> Real size: the flower is about three quarters as wide as the finger, not larger.
> [Skin, nails, five fingers.] Soft window light from the left with one small hard light for the stones. [Background.] 100mm macro look, f/11.
> No second band, no extra petals, no extra stones, no other jewellery, no text.

## F. Brooch on a coat (2 January 2027, brooch Роза)

**Show the woman.** The owner rejected a close shot with only the coat („looks like a zoomed picture“, „where is body“): lips, chin, neck,
shoulders and the open coat must be seen. Image 1 = shop main photo in the direction worn (upright); Image 2 = shop worn photo, for size only.
Real size as a comparison: „5 cm high, as long as her lips are wide; the lapel is twice as wide as the brooch is high; about one sixth of the
picture height“. 85mm, f/8. GPT Image 2.6, high, 2k: all four tries were right. Ask for „no star-shaped glints“. Never shrink a piece locally.
**Make one or two pictures at a time, not four** (owner asked why four, 2 January 2027); more only if those come out wrong.
**Real place, real light** (owner, same day: „why are you making the background pink … make the photo look real“): no pink wall behind a person.
An ordinary old street far out of focus, overcast daylight, neutral colours, „uneven natural skin with pores, wool with creases and lint, light
film grain, no retouching, no studio light“; the brooch „shorter than her lips are wide, one eighth of the picture height“. Chosen: 714eefa1.
The owner then wanted the **blouse pink** (background neutral): our pink goes on the clothes, recoloured locally for free.

## G. Pendant alone on a real thing (2 January 2027, pendant Пчела; right at the first try, 4 credits)

Shop main photo as the only reference, count 2. Seen from above, lying on one real material that belongs to the piece (bee: pale capped honeycomb,
so gold wings stand out; amber honey only in a corner). Size in that material's own units („as wide as four honeycomb cells“), parts counted, window
light from one side, „real wax texture with tiny scratches, a few crumbs, light film grain, no glow“.
The owner then wanted the surface behind in **our Instagram pink, 220, 156, 156** (the Слънчоглед wall): jewellery-alone pictures get this pink, recoloured locally for free, or asked for in the first prompt.

## H. A whole set on one idea: circles in the water (2 January 2027, set 21 Орбита)

**REJECTED by the owner the same day: no idea, empty wall, not luxury. Do not repeat; see READ-FIRST §3. Kept only for the gold correction note.**

One idea taken from the shape of the pieces: round stone + circles = a drop and its rings. Same place for every piece: dusty rose plaster wall,
still pink water, window from the left. Pendant on a chain, its lowest edge just touching the water (right at the first try, 4 credits). Plan, if the
owner agrees: earrings (two sets of rings that meet), the set worn by a woman (real daylight, middle column), ring standing in the water.
On a pink wall the model makes yellow gold rosy: check it against the shop photo (about 220, 184, 123) and correct it locally.

## I. Орбита on rose agate (2 January 2027)

**REJECTED: pink from edge to edge. See J.**

Name first: orbit. Real thing: a polished rose agate slab whose own growth rings circle the pendant, seen from above, centre of the rings behind the
large stone, paler stone inside the circles, low window light from the upper left, corners darker. Our pink is in the stone. The agate picture kept the gold
yellow (no correction). Ideas for the other pieces, not agreed: ring round a pink stone ball like Saturn's ring; earrings (a mirrored pair) as day and night.

## J. Орбита as a solar system (2 January 2027; waiting for the owner)

Pendant = sun, lying on a midnight blue marble table with thin inlaid cream circles; five stone balls of different sizes (jasper, malachite, cream marble,
terracotta, one rose quartz as the only pink) = planets; low warm sun, long shadows; much empty table. Warm light tints clear stones brown and white
gold pink: make only those neutral locally and keep the yellow gold.
