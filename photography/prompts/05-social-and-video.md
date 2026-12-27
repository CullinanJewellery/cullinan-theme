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

## C. Video, 5–6 s (MiniMax H3, 2K, 9:16, the approved picture B as `start_image`)

Order: one shot → who and where → what moves from the first moment → one small human action → what the material does → the piece → camera → room.

> One continuous shot, no cuts. [Who, where, the piece.]
> From the first moment [the light moves / she breathes in: sleeve and hand rise about one centimetre, then settle].
> After a moment [one action, with centimetres and what gives way]; the fingers move a little unevenly, the last one arrives half a beat late.
> Then the hand rests.
> The ring is rigid metal and stays fixed at the base of the finger, moving only with it. As the hand tilts by a few degrees, the window
> reflection slides along the gold; the stone stays the same deep [colour] with the same small bright facets.
> Handheld camera at arm's length, slight irregular sway, a very slow move closer to the ring. [Light], steady exposure. Quiet room.

- Safe actions: breathing, a stroke over cloth, one or two taps, a small wrist turn, light crossing. Not yet: opening or closing a hand,
  putting a piece on, a head turning fast.
- **Never write that a stone „lights up“, „glows“ or „flashes“**: the lion's eye became a pink lamp. Describe the light on the metal instead.
- The first 10–14 frames start slowly: cut them, so something moves at once.
- Animals or faces in metal: „a solid cast metal object: the face keeps exactly the shape of the first frame“.

## About ten minutes and 12–25 credits

1. Crop four raw photos (1 min). 2. Picture B, two versions (2 min, 4 credits). 3. Zoom beside the raw photo: stones, claws, finger, size;
fix here, never in the video. 4. Video C (render 6–7 min, about 12 credits). 5. Look at the first, middle and last frames and the piece enlarged.
6. Light grain and music locally. A second take only if step 5 fails.
