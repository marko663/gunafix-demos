# DESIGN: Bar Café Duplex — Bilbao (listed on Google as "Buen Cafe Duplex")

Batch H · lead 2 · slug `bar-cafe-duplex-bilbao` · design spec v1 (9 Dec 2026)
Sources: research pack `/workspace/gunafix-leads/research/bar-cafe-duplex-bilbao.md`, photos in `…/bar-cafe-duplex-bilbao-photos/`, saved own-site HTML `…/batchH/barcafeduplex.weebly.com_.html` and `…_menu-y-pinchos.html.html` (404 page).
Language of the site: **Spanish (es-ES)**. Nothing contacted, nothing published.

## 0. Flags for the builder / Marko

| # | Flag | Handling |
|---|---|---|
| 1 | **Name:** own site, window logo, DISH page and YouTube say "Bar Café Duplex"; Google and directories say "Buen Cafe Duplex" (same business, same address; own Facebook page title is "Buen Café Duplex"). | Use **Bar Café Duplex / Duplex** as the brand. Put "Buen Café Duplex" in the footer small print and in `alternateName` JSON-LD so Google users recognise it. |
| 2 | **No menu, no prices on the old site** (section says "Próximamente...", the menu URL is a 404). Only prices visible anywhere are handwritten tags on the wine bottles in photo 03 (≥2019). | The design does NOT invent a menu. Section "La barra" shows what the business itself shows (their own pintxo and wine photos, the wine tags exactly as photographed) and customer-reported prices as attributed quotes. A `menu.json` slot is specified. Flagged "Carta completa por confirmar con el local". |
| 3 | **Phone conflict:** +34 652 71 00 70 (Sluurpy, PosDo, InTravel, GastroRanking, Firmania, cafe-restaurante-bar.es) vs +34 637 72 08 55 (DISH mini-site). The own site shows no phone. | Use **652 71 00 70** (most sources) with a builder note to confirm. |
| 4 | **Hours conflict.** Own site (2019): Lun–Vie 8:00–20:00, Fin de semana 9:00–15:00. Most recent directories (Firmania set 19.06.2026, PosDo, InTravel): Lun–Vie 08:00–22:00, Sáb–Dom 09:00–16:00. DISH: 08:00–21:00 daily. TuCofre: split hours. | Show the 2026 directory consensus (Lun–Vie 8:00–22:00, Sáb–Dom 9:00–16:00) with the badge "HORARIO POR CONFIRMAR". Own-site hours kept in the inventory. |
| 5 | **Photos 05, 06, 07 come from Google Maps via aggregators**, so they may be customer uploads, not the owner's. 05 is almost certainly the thumbnail of the business's own 2019 YouTube video (it carries the play button). Photo resolution is small (512 px). | Used only small, and flagged "owner of photo to confirm". |
| 6 | Photos 01 and 04 are low-resolution and already blurred at the source. | Used as blurred atmosphere only (frosted-glass treatment), never as crisp hero details. |
| 7 | The site's page background (glasses + succulent on white) and the four DISH images are generic stock. | Excluded (not even downloaded). |
| 8 | Several Sluurpy review dates end in "-01-27" and look like placeholders. | Show review dates only for the GastroRanking 2026 reviews (22 Jul 2026, 04 Jun 2026) and where the pack gives a date; otherwise omit dates. |
| 9 | Email: own site barcafeduplex@gmail.com vs TuCofre BuenCafeDuplex@gmail.com. | Use the own-site address. |
| 10 | The window decal "Duplex" (white frosted script with a big swash D) exists only inside photo 01; there is no logo file. | Logo is typeset in code with Yellowtail (approximation), flagged "ask client for the vector". |

## 1. Concept and mood

**"Duplex: dos plantas, un buen rato."** A neighbourhood café-bar in Uribarri (Anselma de Salces 1) where Bilbao's pintxo bar culture meets a modern, bright room: pale marble counter, wood-clad bar with a warm amber LED strip, mint-green metal stools, slate boards of pintxos (tortilla on olive bread with piquillo and ham, croquetas), Rioja bottles with handwritten price tags, a covered terrace, a dining room with a wall of framed pictures, and an upstairs room that can be booked for birthdays (one Google review: "se puede reservar la parte de arriba"). Their line: "BUEN SABOR, BUEN TIEMPO." and "Café y pinchos gourmet."

The design translates the name literally: **two floors on one page.** The "planta baja" is the dark slate-and-copper bar world (pintxos, wine, LED glow); the "planta de arriba" is the bright marble-and-mint world (breakfast, terrace, reviews, hours). A **copper LED line** (the amber strip along the real bar) runs through the page as the structural device and seam between the floors. Hero is the real shop window: the frosted "Duplex" script in the glass, wooden bar glowing behind.

Voice (Spanish, informal "tú" exactly like their own copy): short, warm, practical. "¿Te apetece escuchar buena música en un lugar moderno con buena atmósfera? Somos lo que necesitas." Never invent history, awards, owners, "desde 20xx".

Tone words: luminoso · de barrio · pintxo · cobre · mármol · menta · música.

This demo is deliberately the **light, airy** one of batch H (marble paper with slate bands), unlike Foresteria (dark wood) and Capuccino (navy and gold night).

## 2. Palette (sampled from the business's own site CSS and photos)

Main three:

| Role | Name | Hex | Where it came from |
|---|---|---|---|
| Accent / brand | **Cobre** | `#DA8044` | Copper/terracotta on the current own site (hours labels, name in the contact block; pack section 6). Echoes the amber LED and wooden bar in photo 01. Graphics, large display accents, LED line, buttons (with Pizarra text). **Never as text on Mármol (2.8:1).** |
| Light surface | **Mármol** | `#FDF9F9` | Off-white of the own site (`#FDF9F9` / `#F8F4F4` in the CSS), and the white marble bar top in photos 03/07 (sample `#FDFDFB`). Page background of the "planta de arriba". |
| Dark surface | **Pizarra** | `#171C28` | Slate board under the pintxos in photo 02 (sampled `#171C28`). Page background of the "planta baja", footer base (own site footer is `#000000`; use `#0B0E16` for the very bottom). |

Supporting:

| Role | Name | Hex | Source |
|---|---|---|---|
| Signature secondary | **Menta** | `#77A096` | Mint-green metal stools (sample from photo 07 stool `#779F96` and photo 01 `#5F8169` in shadow). Chips, hover fills, icons, stool-green stripes. |
| Text mint on light | **Menta oscuro** | `#3E6B5F` | Derived from Menta (darkened) so it passes 5.8:1 on Mármol. Text and links on light sections. |
| LED / deep copper | **Ámbar LED** | `#A55D1B` | Sampled from the amber LED strip in photo 01. Glow colour (box-shadow, gradients). |
| Copper for text on light | **Cobre profundo** | `#A8531F` | Derived from Cobre (darkened) to reach 5.1:1 on Mármol for small copper text, e.g. hours labels. |
| Peach | **Melocotón** | `#E0915C` | Own site CSS lighter peach. Hover states of copper. |
| Wood brown | **Madera** | `#513C2D` | Own site CSS dark brown (`#513C2D`, also `#8D5024`). Text on Mármol (9.9:1). Wood tone of the bar front (photo 01 sample `#6E5037`). |
| Ink | **Tinta** | `#2B1E16` | Derived: Madera darkened for body text on Mármol (15.5:1). |
| Wine / rose | **Pétalo** | `#CB2630` | Red rose petals in photo 03 (sample). Only on the "Vinos" block and rating hearts. |
| Croqueta gold | **Croqueta** | `#C77732` | Croquetas in photo 02 (sample). Tiny highlights, price dots. |
| Kraft tag | **Etiqueta** | `#C0B284` | Cardboard price tags in photo 03 (sample). Wine tag labels. |

Contrast (computed): Tinta on Mármol 15.5:1 · Madera on Mármol 9.9:1 · Mármol on Pizarra 16.3:1 · Cobre on Pizarra 5.8:1 · Menta on Pizarra 5.9:1 · Menta oscuro on Mármol 5.8:1 · Cobre profundo on Mármol 5.1:1 · Pizarra on Cobre 5.8:1 (button text) · White on Cobre 2.9:1 (**never**) · Pétalo on Mármol 5.2:1.

Signature gradient "LED": `linear-gradient(90deg, rgba(165,93,27,0) 0%, #DA8044 20%, #E0915C 50%, #DA8044 80%, rgba(165,93,27,0) 100%)` with a 12px glow (`box-shadow: 0 0 24px 4px rgba(218,128,68,.55)`). 3px high line.

## 3. Typography (Google Fonts)

| Use | Font | Notes |
|---|---|---|
| Display headlines | **Fraunces** (variable, opsz 144, wght 500–700, italic for emphasis) | A soft, warm serif. It keeps the serif lineage of the current site (Droid Serif headings, bold uppercase) but is far more characterful. Headlines uppercase for H1, sentence case for H2/H3. |
| Script logo / accents | **Yellowtail** | Closest free match to the flowing window script with the swash D. Used for the "Duplex" logo, the hero script overlay and 2–3 accent words ("buen", "pintxos"). Never for body or small text. |
| Body / UI | **Open Sans** 400/600/700 | The own site's hero sub-line already uses Open Sans. Nav in 600, uppercase, tracking .2em. |
| Price-tag handwriting | **Caveat** 600 | Only for wine tags and "recomendado" tags, set on the kraft Etiqueta chips, echoing the handwritten tags in photo 03. |

Type scale:

| Token | Laptop ≥1025 | iPad 768–1024 | Phone ≤767 | Tracking | Leading |
|---|---|---|---|---|---|
| H1 "BUEN SABOR, BUEN TIEMPO." (Fraunces 600, uppercase) | 10vw ≈ 144px, 2 lines | portrait 11vw ≈ 90px, landscape 9vw ≈ 106px, 2 lines | 18vw ≈ 70px, 4 lines (BUEN / SABOR, / BUEN / TIEMPO.) | −0.02em | 0.9 |
| Script logo / overlay (Yellowtail) | 180px (hero overlay) · 44px (nav) | 130px · 36px | 96px · 32px | 0 | 1 |
| H2 (Fraunces 600) | clamp(56px, 5.6vw, 88px) | 52px | 40px | −0.01em | 1.0 |
| H3 | 32px Fraunces 500 | 28px | 24px | 0 | 1.15 |
| Lead | 22px/1.5 Open Sans 400 | 20px/1.5 | 18px/1.5 | 0 | 1.5 |
| Body | 17px | 17px | 16px | 0 | 1.65 |
| Review quote (Fraunces italic 400) | 26px | 22px | 19px | 0 | 1.35 |
| Nav / label (Open Sans 600 uppercase) | 12px | 12px | 11px | 0.2em | 1 |
| Price / numerals (Fraunces 600, tabular) | 44px | 36px | 32px | 0 | 1 |
| Tag handwriting (Caveat 600) | 26px | 24px | 22px | 0 | 1.1 |
| Marquee outline | 12vw | 14vw | 22vw | 0 | 1 |

## 4. Spacing, grid and components

**Base unit 8px.** Tokens: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 160. Section padding: laptop 144px, iPad 96px, phone 64px. Radii: 2px on slate boards and photos (they are boards, not pills), 16px cards, 999px pills/buttons. Shadows: `0 24px 48px rgba(23,28,40,.18)` on Mármol; on Pizarra use the LED glow instead of shadows.

Grid: laptop 12 col, 96px margins, 32px gutter (max 1248). iPad 8 col, 48px margins, 24px gutter. Phone 4 col, 20px margins, 16px gutter.

| Component | Spec |
|---|---|
| **Nav (laptop)** | Fixed, 88px. Three zones: left links "LA BARRA · EL LOCAL", centre logo "Duplex" in Yellowtail 44px with a small caps line "BAR CAFÉ" under it (Open Sans 10px .3em), right links "OPINIONES · HORARIO" + pill "LLAMAR" (Cobre, Pizarra text, 44px). Over the hero the bar is transparent with Mármol text; after the hero it becomes Mármol 90% with `backdrop-filter: blur(14px)` and Tinta text; a 3px LED line sits on its bottom edge and grows left→right with scroll progress (the page progress bar). |
| **Buttons** | Pill 48px (laptop) / 52px (phone). Primary: Cobre bg, Pizarra text, Open Sans 700 13px .14em. Secondary: 2px Pizarra (on light) or Mármol (on dark) outline. Hover: translateY(−2px) + LED glow (laptop only). Focus ring: 3px Menta with 2px offset. |
| **Slate board (photo card)** | Photo in a 10px Pizarra frame with 2px radius, 1px Cobre inner line, top-left tiny label chip (Open Sans 10px .2em). The standard container for the real photos. |
| **Tag chip** | Etiqueta kraft chip with a punched hole circle (CSS radial-gradient) and a string (1px line), Caveat text; used for wine prices from photo 03 and customer-reported prices. 28px tall. |
| **Menu row** | Item name Fraunces 500 22px, description Open Sans 15px at 70%, dotted leader (`2px dotted #DA8044`), price Fraunces 600 24px. Row height 72px laptop / 64px phone. No prices exist yet, so rows render with the chip "POR CONFIRMAR". |
| **Review card** | Mármol card on Pizarra bands (and Pizarra card on Mármol bands). 16px radius, 32px padding, Cobre quote mark (Fraunces 80px), quote in Fraunces italic, name Open Sans 700 13px uppercase .1em, rating shown as 5 Cobre dots (not stars), source chip "Google". Laptop 420px wide, iPad 360px, phone 86vw. |
| **Hours block** | Two-row table (Lunes–Viernes / Sábado–Domingo) with times in Fraunces 600 40px, a live "Abierto ahora / Cerrado ahora" pill (Menta / Pizarra) computed in Europe/Madrid, badge "HORARIO POR CONFIRMAR" (Cobre outline). Terraza line: "Terraza cubierta" only with the attributed review. |
| **Map card** | 16px radius, 440px high laptop, 320px iPad, 240px phone. OSM tiles filtered desaturated (`grayscale(.8) contrast(1.05)`), marker = Cobre circle with a Yellowtail "D". Coordinates 43.2662309, −2.9233345 (own site map), PosDo 43.2662473, −2.92314. |
| **Footer** | Pizarra, LED line on top. Left: script "Duplex" 96px + "Bar Café Duplex · Anselma de Salces Kalea, 1 · 48007 Bilbo, Bizkaia". Middle: links. Right: Facebook, Instagram, YouTube (own icons). Small print: "También en Google como Buen Café Duplex". Demo notice line (removed at launch). |
| **Sticky bar (phone)** | 60px, Pizarra with LED top line, 3 buttons: LLAMAR · CÓMO LLEGAR · INSTAGRAM. Hides on scroll down. |

## 5. Photo plan (all 7 photos viewed; screenshots are reference only)

Rule: only the business's own real photos. No stock, no AI, no illustration.

| File | Px | What it shows (viewed) | Verdict | Where / treatment |
|---|---|---|---|---|
| `01-own-site-header-window-duplex-logo-bar.jpg` | 1285×961 | Shop window with the frosted white "Duplex" script, wooden bar with amber LED strip, mint stools, pendant lamps, a street building reflected on the right. **Soft/blurred at the source.** | **USE (own site). Hero.** | Full-bleed hero background (`object-fit: cover; object-position: 30% 55%` laptop, `20% 50%` phone). Because it is already soft, treat it as a frosted window: overlay 8% Pizarra gradient at the bottom, 4% grain, a "glass" panel (`backdrop-filter: blur(18px) saturate(1.1)`, 1px Mármol 30% border) carries the headline. The real decal "Duplex" stays visible and is the hero logo; the nav script logo is typeset (Yellowtail). Never display crisper than native: max 1285 css px wide for a 1x screen; on 1440 screens it is upscaled 1.12×, acceptable because of the blur. Also texture for the 3D plane "La ventana" (Section 6, board 1). |
| `02-own-site-pintxos-tortilla-croquetas.jpg` | 961×962 | Olive baguette pintxos with tortilla/egg, piquillo pepper and ham in the foreground on slate; croquetas on bread behind; bar back-lit. **Best photo of the set.** | **USE (own site).** | (1) 3D runway board 2 (hero pintxo, largest). (2) "Pintxos" editorial section, square 560×560 (laptop) with a Cobre LED line offset 16px. (3) Open-graph image (crop 1200×630 around the croquetas row). Max display 961 css px (1x). Crop for phone: 4:5, `object-position: 50% 70%`. |
| `03-own-site-wine-bottles-rose-petals.jpg` | 956×962 | Rioja bottles (Pies Negros, Biga de Luberri, David Moreno, "Monte…" and a fifth label partly cut off) with handwritten kraft tags (legible: Pies Negros "Copa: 2'20 / Botella: 17€"; Biga Luberri "Botella: 14€", the copa price is partly cut off), red rose petals, gold glass rack above. | **USE (own site).** | "Vinos" block and runway board 3. Rose petals give the one saturated red of the page (Pétalo). The tags are real data from ≥2019; show them only as the photo caption "Vinos de la barra (precios según la foto)", never as a live price list. Crop laptop 4:5; phone 1:1. |
| `04-own-site-menu-section-bg-pintxos-bar.jpg` | 715×964 | Long marble bar with slate trays of pintxos, croquetas, tomato/cucumber, bottles with tags, pendant lamps. **Blurred at the source.** | **USE as atmosphere only.** | Background behind the "La barra" copy and the runway horizon: blurred, tinted Pizarra at 70%, `background-size: cover` (never sharp). Phone: skip (saves bandwidth), use the Pizarra field. |
| `05-google-photo-via-gastroranking-bar-pinchos-zumos.jpg` | 512×282 | Marble bar top, Amstel beer taps, jugs of orange juice, pintxos on slate, breakfast spread, mint stool; **a YouTube play button overlay is baked into the centre** (it is the thumbnail of the business's own 2019 video). | **USE with caution** (Google photo, flag 5). | Only as the **poster of the video block** "Comidas y bebidas" (the baked-in play button is then correct: click loads the real embed `youtube-nocookie.com/embed/K7CnJrBNyhY`, video from 23 May 2019). Display 512 css px max. Do not use as a plain photo anywhere (play icon would look like a bug). |
| `06-google-photo-via-gastroranking-dining-room-framed-pictures.jpg` | 512×342 | Dining room: white-tablecloth tables, wooden chairs, wall of framed pictures, wooden slat partition, TV, ceiling lights. | **USE small** (Google photo, flag 5). | "El local" slate board, 512 css px max (laptop), 100% width phone (≤ 390 px so it is not upscaled), runway board 4. |
| `07-google-photo-via-tucofre-bar-counter-glasses.jpg` | 512×384 | Long marble bar with mint stools, shelves of spirits, rows of hanging glasses, pintxo display, olives. | **USE small** (Google photo, flag 5). | Runway board 5 and the "Desayunos / la barra" thumbnail, 512 css px max. |
| `90-screenshot-own-site-desktop.png`, `91-screenshot-own-site-mobile.png` | — | Screenshots of the current site. | **Reference only.** | Never shipped. |
| Site page background (glasses + succulent, not saved), DISH cocktail image (not saved) | — | Generic stock. | **Excluded.** | Never. |

**Shortage level:** adequate (4 own-site photos, 3 small Google photos). No photo of the terrace, the upstairs room, the staff or the exterior. The terrace and upstairs are therefore described in words only and the layout never shows a placeholder box for them.
Ask the client (via Marko) for: terrace photo, upstairs room, coffee/breakfast close-ups, a vector or large file of the "Duplex" window lettering.

## 6. The 3D centrepiece: "La Barra": a camera dolly down the marble bar

Unique to this demo: **walk the bar.** A long marble counter in true CSS perspective (looking down its length, LED strip glowing along the front edge) with the real photos standing on it as slate pintxo boards. Scrolling moves the camera along the bar so the boards "arrive" one by one. CSS 3D only (no WebGL, no libraries beyond GSAP).

### Construction
```
section.barra (pinned, height 100svh, runs for 420vh on laptop)
  .viewport { perspective: 900px; perspective-origin: 50% 30%; overflow: hidden; }
    .rig   { transform-style: preserve-3d;
             transform: translateZ(var(--dolly)) rotateY(var(--yaw)); }       /* camera */
      .bar { width: 1100px; height: 6000px;        /* the marble top, long axis = depth */
             transform-style: preserve-3d;
             transform: translateX(-50%) rotateX(62deg); transform-origin: 50% 0;
             background: linear-gradient(90deg, #E9E5E3, #FDFDFB 20%, #FDFDFB 80%, #E9E5E3); }
        .led   { position:absolute; left:0; right:0; bottom:0; height:6px;
                 background: var(--LED); box-shadow: 0 0 40px 10px rgba(218,128,68,.55); }  /* front edge strip */
        .front { width:1100px; height:220px; transform: rotateX(-90deg); transform-origin: 0 0;
                 background: repeating-linear-gradient(90deg,#6E5037 0 140px,#5F452F 140px 144px); } /* wood-clad front, CSS only */
        .board x 5 { position:absolute; left: X; top: Y_i;  /* Y_i = 900px * i along the bar */
                 width: 520px; transform-style: preserve-3d;
                 transform: rotateX(-62deg) rotateX(var(--lift_i)) translateZ(0);   /* stands upright, tilts forward when 'unserved' */
                 -webkit-box-reflect: below 2px linear-gradient(transparent 70%, rgba(255,255,255,.25)); }
          img/frame  (slate 10px frame, real photo)
          .label     (Etiqueta kraft tag, Caveat: "Pintxos", "Vinos", "La barra", "El local", "Desayunos")
    .stools-glow x 4  (mint #77A096 discs, 64px, radial-gradient, blurred, at the near edge of the bar, hint of the mint stools without drawing them)
    .light  (radial copper bloom following the pointer; 60vmin; mix-blend-mode: screen on the slate background)
```
Boards in order along the bar (nearest to farthest): **1** `01` (the window, 640px wide, frame), **2** `02` pintxos (largest, 560px), **3** `03` wine + roses, **4** `06` dining room (512px native), **5** `07` bar counter (512px native). Photos 05 (video poster) and 04 (blurred background plate behind the far end) are not boards. Photo 04 is the "horizon" billboard at the far end (`translateZ(-4200px)`, blurred, Pizarra 60%).

### Behaviour
- **Scroll (pinned, scrub 1):** `--dolly` tweens 0 → 3600px so the camera travels the bar; each board's `--lift` goes from `−28deg` (leaning back, "being placed") to `0deg` as it reaches the focus line (about 38% down the viewport) then eases to `+6deg` as it passes. At focus the board's kraft tag label slides in (Caveat) and an HTML caption block (left, Fraunces 36px + one line of copy) swaps with a 400ms masked reveal: 1 "La ventana: Bar Café Duplex." · 2 "Pintxos." · 3 "Vinos." · 4 "El local." · 5 "La barra." Copy lines use only facts from the own site and attributed reviews (Section 9).
- **Pointer (laptop only):** `--yaw` ±5° and `translateX` ±30px to the pointer with lerp 0.07; the copper bloom follows the cursor; hovering a board raises it `translateZ(40px)` and adds the LED glow outline (200ms).
- **Idle:** boards bob 3px with staggered 5–7s sine phase; the LED strip pulses between 0.85 and 1.0 opacity every 6s; the horizon billboard drifts 6px.
- **Link between floors:** at the end of the pin the rig keeps moving forward through the far wall (horizon fades) and the background wipes from Pizarra to Mármol with the copper LED line sweeping up the screen (the "stairs to the planta de arriba").
- **iPad:** perspective 700px, `rotateX(54deg)`, bar width 800px, boards 380px (portrait) / 440px (landscape), 5 boards but dolly length 300vh; tap a board to lift it (and show its tag), no pointer yaw; optional device-orientation yaw ±3° only if permission is not required.
- **Phone:** perspective 520px, `rotateX(50deg)`, bar width 520px, boards 76vw, 4 boards (drop `07`), no `box-reflect` (perf), no pointer light; pin length 260vh; tap a board to open it in a full-screen sheet with its caption.
- **Perf:** only transform/opacity animate; boards use `will-change: transform` only inside the pin; images decoded async; tween via CSS variables on one parent so a single style recalc per frame; pause idle loops when the section is off-screen (IntersectionObserver).
- **Reduced motion / no-JS fallback:** no pin and no dolly. The bar becomes a static tilted band (`rotateX(8deg)` on the container) with the five boards in a horizontal `scroll-snap-type: x mandatory` strip (no reflection animation, no bob), captions visible beneath each board. Same photos, same copy.

## 7. Motion system

Lenis 1.1 + GSAP 3.12 + ScrollTrigger + SplitType 0.3 from CDN (`defer`, pinned versions, SRI).
```
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) { const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
```
- **Hero:** photo 01 slow zoom 1.08 → 1.0 over 2.4s on load; H1 split into lines then chars, masked slide-up (`yPercent 110 → 0`, stagger .025). The glass panel fades in with a 20px blur→0 reveal. The Yellowtail overlay word "Duplex" is **not** repeated (the real decal is in the photo); instead a small script phrase "café y pinchos gourmet" is handwritten on with an SVG stroke-dash mask (1.4s) under the H1. Parallax: photo moves −12% over the hero, glass panel −4%.
- **Reveals:** slate boards slide up 48px with a clip-path wipe from the bottom; review cards stagger .08s; the copper LED lines draw left→right (`scaleX 0 → 1`, origin left, 0.9s).
- **Pinned section:** "La barra" (Section 6). One pin only.
- **Marquee:** giant outline script/serif band between hero and the barra: `CAFÉ Y PINCHOS GOURMET ✦ BUEN SABOR, BUEN TIEMPO ✦` in Fraunces uppercase outline (`-webkit-text-stroke: 2px #DA8044`) with the word "pinchos" filled Cobre; direction flips on scroll direction, speed follows scroll velocity. A second row under the reviews: `MÚSICA BAILABLE ✦ TERRAZA ✦ DESAYUNOS ✦ VINOS` (from the own copy and reviews). Reduced motion: static.
- **Transitions ("el mármol"):** section-to-section and menu-sheet transitions use a **marble panel** (Mármol) that slides up from the bottom (`yPercent 100 → 0`, 600ms `expo.inOut`) with a 4px copper LED edge, content swaps, panel exits upward. Reduced motion: 150ms fade.
- **Cursor (laptop):** a 12px copper dot with a 40px ring that grows to 72px and shows "VER" over boards and photos. Touch: none.
- **Hover → tap:** board lift → tap lifts/opens; cursor "VER" → tap opens; nav hover underline → none; reviews carousel pause on hover → pause on touch-hold.
- Transform/opacity only; no layout animation; 60 fps target on iPhone 12.

## 8. Layouts per device (three genuinely different compositions)

### 8.1 Laptop ≥1025px (preview 1440×900): "Dos plantas": editorial asymmetry with a dolly
- **Grid:** 12 col, 96px margins. Asymmetric compositions: copy in cols 1–5 and imagery bleeding off the right edge, alternating sides. Planta baja (Pizarra) first, planta de arriba (Mármol) second, LED seam between.
- **Nav:** split-zone fixed bar (Section 4), LED progress line, custom cursor.
- **Hero (100vh, not pinned):** full-bleed photo 01 (the window). H1 "BUEN SABOR, BUEN TIEMPO." 10vw bottom-left, white, overlapping the glass panel's left edge (type partly over the glass, partly over the photo). Top-right: tiny label stack "CAFÉ Y PINCHOS GOURMET" / "ANSELMA DE SALCES KALEA, 1 · BILBAO" / the live "Abierto ahora" pill. Bottom-right: round 96px "Ver la barra ↓" button.
- **Marquee** (Pizarra, outline Cobre).
- **La barra (pinned 3D dolly, Pizarra, ~420vh):** the CSS-3D bar fills the viewport; caption block fixed left at cols 1–4; boards appear on the right two thirds; photo 04 blurred behind.
- **Pintxos y café (Mármol):** 2 columns. Left cols 1–5: H2 "Buen sabor" + the own text ("¿Te apetece escuchar buena música en un lugar moderno con buena atmósfera? Somos lo que necesitas. Bar Café Duplex te dará la bienvenida con una amplia carta de bebidas y música bailable que te pondrá de buen humor. No dejes de venir a vernos y tomar algo en nuestra terraza.") at 22px; right cols 7–12: photo 02 square 560px with a Cobre LED line; photo 03 overlapping it 300px, rotated 3°, with kraft tags.
- **Comidas y bebidas:** video block (photo 05 poster, 512px) left, "Vinos" board (photo 03 crop) right; wine tags as attributed caption.
- **El local:** photo 06 (512px) in a slate board offset right, copy left with the reviewers' words about the terrace and the upstairs room (attributed).
- **Opiniones:** a **3-column staggered masonry** of review cards (420px) that parallax at different speeds (col 2 offset +80px, moves −8%); header "4,6 ★ · 114 reseñas en Google" (PosDo) and "9,2/10 · 126 reseñas" (GastroRanking).
- **Horario y ubicación (Pizarra):** hours (cols 1–5) + map card (cols 6–12, 440px) + contact lines + social icons.
- **Footer.**

### 8.2 iPad 768–1024px (preview 820×1180 portrait, 1180×820 landscape): "El menú de la barra": stacked boards with a sliding rail
- **Grid:** 8 col, 48px margins. Sections are **full-width bands with a horizontal rail of boards** that scroll sideways (scroll-snap), because a tablet is held and swiped.
- **Nav:** compact bar 72px: script logo centre, hamburger left (48px), "LLAMAR" pill right. Hamburger opens a **top sheet** (marble panel slides down, links 32px Fraunces, 2 columns in landscape). Landscape ≥ 1100px shows 3 inline links beside the logo.
- **Hero:** *Portrait:* photo 01 fills the top 62vh (cropped `object-position: 30% 50%`), H1 sits on a **frosted glass card overlapping the photo's lower edge** (card 88% wide, 11vw type, 2 lines), below it the tagline and the call pill. *Landscape:* photo right 60%, glass card left 45% overlapping the seam.
- **La barra (pinned dolly, 300vh):** perspective 700px, boards 380/440px, caption block sits at the top (portrait) or left column (landscape); tap a board to lift it.
- **Pintxos y café:** 2 columns (copy left, photos right, photo 02 at 420px) in portrait it becomes copy on top, photos in a 2-up row under it.
- **Comidas y bebidas / El local:** a swipeable rail of 3 slate boards (video poster, wine, local) with snap and 16px peek of the next card.
- **Opiniones:** 2-column grid of cards (360px), the first 4 visible, "VER MÁS" expands; aggregate in a banner.
- **Horario y ubicación:** hours card and map side by side in landscape (map 320px high), stacked in portrait. Map is tap-to-activate.
- **Hover → tap:** boards lift on tap; cursor ring removed; "VER" labels hidden; marquee has no hover.

### 8.3 Phone ≤767px (preview 390×844): "Barra de bolsillo": a vertical, thumb-first feed
- **Grid:** 4 col, 20px margins, single column, cards full width, large type.
- **Nav:** 56px bar: script "Duplex" left (32px), 44px hamburger right. Hamburger opens a **full-screen marble sheet** sliding up with the links at 40px Fraunces, the phone number as a 52px Cobre pill, social links. A **sticky bottom bar** (Section 4) holds LLAMAR · CÓMO LLEGAR · INSTAGRAM.
- **Hero (100svh):** photo 01 as full-bleed background (`object-position: 20% 50%`), glass card pinned to the bottom with the 4-line H1 at 18vw, tagline and the live status pill. The photo parallaxes slowly (−8%).
- **La barra (pinned, 260vh):** vertical dolly, 4 boards at 76vw, caption chip above each board; tap opens a full-screen photo sheet with the caption.
- **Pintxos y café:** the own paragraph at 18px, then photo 02 full width at 4:5 (`object-position: 50% 70%`), then photo 03 as a 1:1 with its kraft tags below.
- **Comidas y bebidas / El local:** photo 05 poster full width with the baked play button (tap loads video); photo 06 at its native 390 css width; photo 07 under it as a half-width pair.
- **Opiniones:** **horizontal swipe carousel** (scroll-snap, 86vw cards), dots, plus a "Ver todas" bottom sheet listing every review.
- **Horario y ubicación:** today's row first (big times), "Toda la semana" accordion; map is a static card with the address and the "ABRIR EN MAPAS" button (no Leaflet on phone); social icons row.
- **Footer:** centred, giant script "Duplex" 96px, 96px bottom padding to clear the sticky bar.
- **Hover → tap:** none needed; all targets ≥48px. No cursor, no tilt, no reflections.

## 9. Content inventory (Spanish; nothing invented)

Tags: [own] own Weebly site, [YT] YouTube, [dir] directories, [DISH] DISH mini-site, [REV] review.

| Section | Content (verbatim) |
|---|---|
| Page title | "Bar Café Duplex - Página Principal" [own] → new title "Bar Café Duplex · Café y pinchos gourmet · Bilbao". |
| Header / hero | "BAR CAFÉ DUPLEX" · tagline "Café y pinchos gourmet." [own] |
| Heading | "BUEN SABOR, BUEN TIEMPO." [own] |
| About | "¿Te apetece escuchar buena música en un lugar moderno con buena atmósfera? Somos lo que necesitas. Bar Café Duplex te dará la bienvenida con una amplia carta de bebidas y música bailable que te pondrá de buen humor. No dejes de venir a vernos y tomar algo en nuestra terraza." [own] No founding story, no owner bio exists. |
| "COMIDAS Y BEBIDAS" | Section title [own] containing the embedded YouTube video "Bar Café Duplex" (https://www.youtube.com/embed/K7CnJrBNyhY, published 23 May 2019, 157 views) and a photo of wine bottles (photo 03). |
| "MENÚ Y PINCHOS" | Section title [own]; old text: "Próximamente..." and menu URL `/menu-y-pinchos.html` = 404. **There is no menu data.** New section "La barra" uses only: pintxos shown in photos 02/04/07 (tortilla/egg on olive baguette with piquillo and ham; croquetas), café and "amplia carta de bebidas" [own], wines on tags [photo 03]. Customer-reported prices as attributed quotes: "tortilla… €3" (Tali Z), "3 meals and 2 coffees only for 8€" (Rauno Pisa, mentioned in the pack's notes), "1 café americano, 2 pintxos de tortilla GRANDES y un zumo de naranja 6€" (Manu Dev), "about 6€ per person" (Alessio Solar). Badge: "Carta completa por confirmar con el local". |
| Wine tags (from photo 03, ≥2019) | "Pies Negros / Copa: 2'20 / Botella: 17€"; "Biga Luberri / Botella: 14€" (copa price partly cut off). Caption "Precios según la foto; pueden haber cambiado". |
| "HORARIO Y UBICACIÓN" | Own site (2019): "Lunes — Viernes 8:00 — 20:00" · "Fin de Semana 9:00 — 15:00". 2026 directories: Lun–Vie 08:00–22:00, Sáb–Dom 09:00–16:00 (Firmania 19.06.2026, PosDo, InTravel). cafe-restaurante-bar.es: Vie until 23:00. DISH: 08:00–21:00 every day. TuCofre: 08:00–14:00 and 17:00–23:30 (Mon "Día festivo"), Sat–Sun 09:00–23:59. **Display the 2026 consensus + badge "HORARIO POR CONFIRMAR".** |
| Address | "Anselma de Salces Kalea, 1, 48007 Bilbo, Bizkaia." [own] |
| Map | Coordinates 43.2662309, −2.9233345 [own embed]. Google Maps place: https://maps.google.com/?cid=2519330983261519709 |
| Email | barcafeduplex@gmail.com [own] |
| Phone | Not on the own site. +34 652 71 00 70 [dir, most] / +34 637 72 08 55 [DISH]. Use 652 71 00 70, flagged. |
| Social | Facebook https://www.facebook.com/pages/Buen-Caf%C3%A9-Duplex/1552204161766631 · Instagram https://instagram.com/barcafeduplex (@barcafeduplex) · YouTube https://www.youtube.com/channel/UCOEqraflrFa_kHOlrDFzzjQ (@barcafeduplex7802). TikTok / TripAdvisor: not found, no icons. |
| Booking | None on the site. InTravel: "Reservations available". Review: "se puede reservar la parte de arriba" (Juantxu Puente). CTA = "Llamar para reservar" is an inference, so label it "Llamar" and show the attributed review next to it. No booking form. |
| Terrace | "nuestra terraza" [own]; "terraza en la que si llueve no te mojas…" (Luisalberto Crespo, attributed). |
| Music | "música bailable" [own]. |
| Services mentioned elsewhere | Happy hour (reviewer / Sluurpy / InTravel features: mention only as attributed), cubatas, Rioja wines, zumo de naranja, café con leche / cappuccino (reviews). |
| Alternate names | Buen Café Duplex (Google, Facebook), Cafeteria Duplex-Buen Café (PosDo), Cafe Duplex (InTravel). |
| Weebly-specific strings to drop | "Search by typing & pressing enter", "YOUR CART", "Powered by weebly / Create your own unique website…", "Get Started". |
| Tax number | "Local Tax Number: 34080534P" (DISH imprint). Do not print; ask the client. |
| Allergens / languages | **Missing** in all sources. Site in Spanish only (the pack gives no other languages). Do not invent an allergen line. |
| Missing | Menu with prices, certain phone, certain hours, owner/staff names beyond one review (Javier and Díana in Magaly Robles' review), founding year, photos of terrace/upstairs. |

## 10. Reviews, copied verbatim from the research pack (Section 3 of the pack)

Display plan: laptop masonry shows 9 cards chosen from the list (Tali Z, Stephen, pedro antonio galvez, Dirk S, Raquel D, Alessio Solar, Manu Dev, Magaly Robles, Karmele Matellan) and "Ver todas" opens a full list with **every** quote below, including the critical ones (A D 4★, José Rufete Hernández 1★, Monika Tato Ceballos 2★, Juantxu Puente 4★, Luisalberto Crespo 4★), unedited. Aggregate: **4,6/5 from 114 Google reviews** (PosDo "Verified by owner"; Sluurpy same) and **9,2/10 from 126 Google reviews** (GastroRanking, newer count). All reviews are Google reviews republished by aggregators; show the chip "Google" and, for the 2026 ones, the date given by GastroRanking. English reviews stay in English (never translated).
The text below is a verbatim copy of the pack's review section.

### Pack section 3 (verbatim)

**Overall rating:**
- **4.6/5 from 114 Google reviews** (PosDo, "Verified by owner"; Sluurpy also shows "4.6/5 · 114 reseñas de Google").
- **9.2/10 from 126 Google reviews** (GastroRanking, fetched 7 Dec 2026; the higher count suggests it's more recent).
- 4.5 from 111 Google reviews (InTravel).

Star breakdown (PosDo): 5★ 70%, 4★ 18%, 3★ 9%, 2★ 2%, 1★ 1%.

All quotes below are **Google reviews republished by aggregators**. Google Maps itself couldn't be fetched. Star ratings are the star icons shown by PosDo. Dates are given only where a source states them.

1. **Tali Z**, 5★, date not shown. Source: PosDo.
   > "I had a lovely cup of Cappuccino and a slice of something with eggs, tuna, and potatoes for €3! 🥺🥺🥺
   > The man serving it was very nice and friendly too! I would highly recommend it and I will definitely come back! 🤎"
   (GastroRanking shows what is probably a machine translation of this review, dated "20 Noviembre 2025" in a search snippet. Not confirmed.)

2. **Stephen**, 5★, date not shown. Source: PosDo.
   > "Small neighborhood cafe for a quick snack and coffee"

3. **pedro antonio galvez**, 10,0/10 (schema ratingValue 5/5), **22 Julio 2026**. Source: GastroRanking.
   > "Local muy acogedor, servicio atento y con buena energía."

4. **Dirk S**, 10,0/10, **04 Junio 2026**. Source: GastroRanking.
   > "Un café pequeño y encantador; desayunamos aquí. Excelente calidad, servicio muy amable."

5. **Raquel D**, 5★, **2025-03-29**. Source: Sluurpy ("Fecha de la reseña"), also on PosDo.
   > "Hemos desayunado 3 personas. Pitxo (Sandwich de huevo, tomate y jamón serrano) y café con leche. Muy rico. Calidad/precio muy buena. Recomendado"

6. **Alessio Solar**, 5★, date not shown. Source: PosDo.
   > "Simple little bar in a residential area which is going to surprise you!
   > had 2 good tapas each (tortilla) and had some Cappuccino as well, which was really really good.
   >
   > In all of this, we spent about 6€ per person.
   > Honestly, this is one of the best places you can go for breakfast if you're close by."
   The same PosDo review continues on the next line: "Unassuming and good value 👍🏻"

7. **Manu Dev**, 5★, Sluurpy date 2023-01-27 (unreliable, see note). Source: PosDo / Sluurpy.
   > "Espectacular! Estábamos en el hotel Barceló Nervión donde te cobran 14€ por persona el desayuno, hemos venido aquí y hemos desayunado los dos por 6€!!!
   > Tortilla espectacular! 1 café americano, 2 pintxos de tortilla GRANDES y un zumo de naranja 6€! Y encima acogedor y rápido! GENIAL!"

8. **A D**, 4★, **2025-01-27** (Sluurpy). Source: PosDo / Sluurpy. (Critical)
   > "Cafetería normalita. Se está bien fuera pero no tienen servicio en mesa. El café normal, no está demasiado bueno. Y casi todo lo que tienen de comer es salado, dulce casi no tienen."

Other verbatim quotes worth having, all from PosDo (Google reviews), no dates shown:
- **Magaly Robles**, 5★: "Sus espacios son cómodos y muy agradables para disfrutar de un buen café o un vino. La atención que brindan Javier y Díana es excelente. Lo recomiendo 100%."
- **Juantxu Puente**, 4★: "Un buen bar para tomar un desayuno en el barrio o una cervecita a media tarde en su terraza. Tambien es buen sitio para celebrar el cumpleaños ya que se puede reservar la parte de arriba."
- **Luisalberto Crespo**, 4★: "Gente maja y terraza en la que si llueve no te mojas y si hace mucho calor y no lo soportas corre un aire fresquito muy rico"
- **Esther Gras**, 5★: "Hace honor a nombre :Buen café"
- **Karmele Matellan**, 5★: "El mejor café de Bilbao!"
- **José Rufete Hernández**, 1★: "Atención penosa, hemos tardado 50 minutos en desayunar. La chica de la barra era una maleducada. No lo recomiendo para nada."
- **Monika Tato Ceballos**, 2★: "Cambian constantemente de personal (mal presagio)"

Note on dates: several Sluurpy dates end in "-01-27" (2018, 2019, 2023, 2024, 2025), which looks like placeholder days. Only use the 2025-03-29 date with caution. The 2026 dates from GastroRanking are the most reliable recent dates.

---

## 11. How this demo beats the current site

| Current site (verified in pack) | This demo |
|---|---|
| Free Weebly subdomain with a "POWERED BY weebly" ad banner. | Clean, own-domain-ready static site, no ads. |
| Menu "Próximamente..." and `/menu-y-pinchos.html` returns 404. | "La barra" shows real pintxo and wine photos plus attributed prices and a clear "por confirmar" flag; a ready `menu.json` component for the real carta. |
| Last updated 2019 (sitemap lastmod 2019-06-06; video from May 2019). | 2026 facts: hours consensus, reviews dated Jun/Jul 2026, current rating. |
| Hours on the site (20:00 close) are shorter than every directory. | Hours block with a live open/closed pill and a flagged confirm badge. |
| No phone number, email only; no booking info. | Click-to-call everywhere (flagged number), sticky call bar on phone, directions button. |
| Header title duplicated on mobile; low-contrast text (#d5d5d5 on a light blurred photo). | One title; AA contrast checked on every pairing (Section 2). |
| English UI strings on a Spanish site, `lang="en"`, unused shop/cart UI. | `lang="es"`, Spanish only, no shop UI. |
| jQuery 1.8.3, 1.2 MB, alt="Picture", no meta description. | Light static build, descriptive alt text, meta description from their own copy, LocalBusiness JSON-LD with confirmed fields. |
| Old map embed redirecting to editmysite.com. | Own map card with coordinates and a Google Maps link. |
| 114+ Google reviews invisible on their site. | Verbatim review wall with ratings and source chips. |
| Plain http returns HTTP 500; occasional Cloudflare challenge page. | HTTPS static hosting with correct redirects. |

## 12. Builder checklist

- [ ] Spanish only; brand "Bar Café Duplex"; footer "También en Google como Buen Café Duplex".
- [ ] Images shipped: 01, 02, 03, 04 (blurred bg), 05 (video poster only), 06, 07 (small). No screenshots, no stock, no DISH images, no weebly background.
- [ ] Each photo within its native size (see Section 5); 05–07 never above 512 css px; 01/04 only blurred/frosted treatment.
- [ ] Palette tokens exactly as Section 2; Cobre never used as text on Mármol; white never on Cobre.
- [ ] Fonts self-hosted: Fraunces, Yellowtail, Open Sans, Caveat (latin + latin-ext).
- [ ] "La barra" 3D dolly: laptop pinned 420vh, iPad 300vh, phone 260vh; reduced-motion = static band + scroll-snap strip; test Safari iOS (box-reflect off on phone).
- [ ] Lenis + GSAP/ScrollTrigger + SplitType from CDN with `defer`; Lenis off for reduced motion and touch.
- [ ] Marquee (2), marble-panel transition, LED progress line, cursor ring (laptop only).
- [ ] Menu: no invented items or prices; "por confirmar" badge; `menu.json` slot.
- [ ] Hours live pill (Europe/Madrid) with badge; phone 652 71 00 70 flagged; email barcafeduplex@gmail.com.
- [ ] Reviews: exact text, names, ratings, chips; no translation; no placeholder dates.
- [ ] Video: lazy facade with photo 05 poster; embed via youtube-nocookie only on click.
- [ ] Screenshots at 1440×900, 820×1180, 1180×820, 390×844; no horizontal scroll at 320–1920.
- [ ] `SOURCES.md`: photos 01–04 from the business's own Weebly site; 05–07 Google Maps photos via GastroRanking/TuCofre (owner unconfirmed).
- [ ] Lighthouse mobile ≥ 90; JS < 150 KB gz excluding CDN libs; no AI generation, no stock, no illustrations.
- [ ] Demo banner present, nothing published, nobody contacted.

## Appendix A. Old-site and source facts, verbatim from the research pack (builder's source of truth)

### Pack section 1: current website, all details

Own site: https://barcafeduplex.weebly.com/ (free Weebly subdomain). It is a single page. The sitemap lists only `/index.html`, last modified **2019-06-06**.

### Text on the page (verbatim, Spanish)
- Header title: "BAR CAFÉ DUPLEX"
- Tagline under it: "Café y pinchos gourmet."
- Heading: "BUEN SABOR, BUEN TIEMPO."
- Body: "¿Te apetece escuchar buena música en un lugar moderno con buena atmósfera? Somos lo que necesitas. Bar Café Duplex te dará la bienvenida con una amplia carta de bebidas y música bailable que te pondrá de buen humor. No dejes de venir a vernos y tomar algo en nuestra terraza."
- Section: "COMIDAS Y BEBIDAS", with an embedded YouTube video ("Bar Café Duplex", published 23 May 2019, 157 views) and a photo of wine bottles.
- Section: "MENÚ Y PINCHOS", followed only by "Próximamente..." ("coming soon").
- Section: "HORARIO Y UBICACIÓN"
- Footer: "Correo electrónico: barcafeduplex@gmail.com" plus Facebook, Instagram and YouTube icons.

### Menu with prices
- **No menu and no prices on the site.** The menu section says "Próximamente...".
- `/menu-y-pinchos.html` returns **HTTP 404** ("404 - Page Not Found"). The Wayback Machine has no archived copy of that page.
- The only price visible anywhere is on a handwritten tag in the site's wine photo: "Pies Negros / Copa: 2'20 / Botella: 17€". The photo dates from at least 2019, so the price may be out of date.
- Reviewers mention prices (not a menu): cappuccino plus "a slice of something with eggs, tuna, and potatoes for €3" (Tali Z); "3 meals and 2 coffees only for 8€" (Rauno Pisa); "1 café americano, 2 pintxos de tortilla GRANDES y un zumo de naranja 6€" (Manu Dev).

### Opening hours (sources conflict)
| Source | Mon–Fri | Sat–Sun |
|---|---|---|
| **Own Weebly site** | 8:00 — 20:00 | 9:00 — 15:00 |
| Firmania (set 19.06.2026) | 08:00–22:00 | 09:00–16:00 |
| PosDo ("Hours Today 8AM-10PM"; about text: Mon–Fri 8–22, Sat–Sun 9–16) | 8:00–22:00 | 9:00–16:00 |
| InTravel | 08:00AM–10:00PM | 09:00AM–04:00PM |
| cafe-restaurante-bar.es | 8:00–22:00 (Fri 8:00–23:00) | 9:00–16:00 |
| DISH mini-site bar-cafe-duplex.eatbu.com | 08:00–21:00 every day | 08:00–21:00 every day |
| TuCofre | split 08:00–14:00, 17:00–23:30 (Mon "Día festivo") | 09:00–23:59 |

The own site's hours (closes 20:00 weekdays, 15:00 weekends) are **shorter than every directory listing**. Most recent directory data says Mon–Fri 8:00–22:00 and Sat–Sun 9:00–16:00.

### Story / about
Only the "BUEN SABOR, BUEN TIEMPO." paragraph quoted above. There is no founding story and no owner bio on the site. The DISH mini-site uses template copy: "¿Una cita a ciegas, un ligue apasionante o un reencuentro después de mucho tiempo? Esta noche no podrás olvidarla fácilmente. El bar te recibe con una amplia carta de bebidas y música bailable que te pondrá de buen humor. Ven a visitarnos los días soleados y disfruta de nuestra terraza."

### Contact
- **Email:** `barcafeduplex@gmail.com`. It appears on the own site (Cloudflare-decoded) and on the DISH mini-site. TuCofre lists a different address, `BuenCafeDuplex@gmail.com`.
- **Phone: not on the own site.**
  - +34 652 71 00 70: Sluurpy, PosDo, InTravel, GastroRanking, Firmania, cafe-restaurante-bar.es.
  - **+34 637 72 08 55:** the DISH mini-site `https://bar-cafe-duplex.eatbu.com/?lang=en`. This conflicts with the number above.
- **Address:** "Anselma de Salces Kalea, 1, 48007 Bilbo, Bizkaia." This matches all directories. The site's embedded map uses lat 43.2662309, long -2.9233345. PosDo gives 43.2662473, -2.92314.
- **Booking:** none on the site. There is no booking widget, form or phone number. InTravel lists "Reservations available". A Google review says "se puede reservar la parte de arriba".
- **Tax number on the DISH mini-site imprint:** "Local Tax Number: 34080534P". This is public on that page.

### Social links (from own site footer)
- Facebook: https://www.facebook.com/pages/Buen-Caf%C3%A9-Duplex/1552204161766631 (page title "Buen Café Duplex")
- Instagram: //instagram.com/barcafeduplex (InTravel also lists "@barcafeduplex"). Its content couldn't be read.
- YouTube: https://www.youtube.com/channel/UCOEqraflrFa_kHOlrDFzzjQ (handle @barcafeduplex7802). One video: https://www.youtube.com/embed/K7CnJrBNyhY, 23 May 2019.
- TikTok / TripAdvisor: not found.

### Other web presence
- DISH (Metro/DISH Digital Solutions) mini-site: https://bar-cafe-duplex.eatbu.com/?lang=en. It uses the name "Bar Café Duplex", has a different phone number, and its four images are all the same stock cocktail photo, not the café.
- Google Maps (CID from GastroRanking's "en Google" link): https://maps.google.com/?cid=2519330983261519709 . Google place ID used by PosDo: ChIJv7R6MMRPTg0RXT_waC529iI

### Conflicts between sources (summary)
1. **Name:** Bar Café Duplex vs Buen Cafe Duplex vs Cafeteria Duplex-Buen Café (same business, see section 0).
2. **Phone:** 652 71 00 70 (most directories) vs 637 72 08 55 (DISH site). The own site has no phone.
3. **Email:** barcafeduplex@gmail (own site, DISH) vs BuenCafeDuplex@gmail (TuCofre).
4. **Hours:** own site is shorter than all directories (see table).

---
