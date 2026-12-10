# DESIGN: Campbell's Irish Bar & Restaurant — « The Swinging Signs » (Calle Remedios s/n, Señorío de Roda, Murcia)

Batch H · lead 6 (small tier, up to $600) · slug `campbells-irish-bar-roda` · design spec v1 (9 Dec 2026)
Sources: research pack `/workspace/gunafix-leads/research/campbells-irish-bar-roda.md`, photos in `…/campbells-irish-bar-roda-photos/` (28 files + 7 screenshots), saved own-site HTML `…/batchH/campbellsrestaurantroda.weebly.com_.html` and `…_contact.html.html`.
Language of the site: **English (en-GB) primary** (the old site is English; the owners and most customers are Irish/British), with Spanish only where the old site already used it (the nav item "Carta Español a la Carte" and the subsidy sentence). A Spanish version needs copy from the client; none is invented. Nothing contacted, nothing published.

## 0. Flags for the builder / Marko

| # | Flag | Handling |
|---|---|---|
| 1 | **The old site has NO menu and NO prices.** Evening Menu and Drinks contain only icons and the address; Wines / Vinos and Carta Español a la Carte are completely blank. | **No dish and no price is invented.** The food section is built from (a) the business's real photos, (b) dishes named by guests in the reviews, shown as quotes, and (c) the weekly-specials wording from the business's own flyer. A "Menu" placeholder component (PDF/list) is specified but stays empty until the client supplies it. |
| 2 | **Sunday roast is the signature dish and has NO photo** in the folder (lamb, beef, chicken are all named in reviews). | A typographic tile with three review quotes. Ask the client for a roast photo. |
| 3 | **Photo 45 is a beer-tap tower, not a group of owners.** The pack's table describes gallery-45 as "Group of family/owners with small child". Viewed: it is a chrome tap tower on a polished bar with a spirits shelf behind (no people). | Used as the **Guinness/draught** detail photo. The pack label is wrong. |
| 4 | **Photo 06 is listed in the pack but not in the folder** (`gallery-06_4974075.jpg`: corner table, red leather chairs). | Not used. The red dining room is shown with 12 instead. |
| 5 | **Site background "lit footbridge Roda night" EXCLUDED.** Viewed: the pack's label is wrong, it appears to be Dublin's Ha'penny Bridge (the same bridge as the mural on the restaurant wall in gallery-15 and 49), not a place in Roda. A generic landmark picture, probably third-party. | Not used as a photo. The mural is visible as decor inside 15 and 49 (the business's own photos). |
| 6 | **Homepage banner (cheese board with red text) EXCLUDED:** stock-style template banner; shows food that is not on any known menu. **Subsidy-notice image EXCLUDED as a visual;** its content is kept as text (Section 9). **Flyer 69 is used for its facts only**, not as an image (undated, old phone numbers and hours). | See Section 5. |
| 7 | **Identifiable people:** gallery-56 (two people at the bar front, faces blurred), gallery-61 (crowded terrace) and the party in 64's background. | 56 and 61 **excluded**. 64 is optional (see Section 5; no faces visible). |
| 8 | **Photo 38's caption says "Tempura Prawn Starter."** Viewed: the plate shows whole prawns with lemon on salad leaves, which does not look like tempura. | Caption on the site is neutral: "Prawn starter". Client to confirm the dish name. |
| 9 | **Logo is only 104×100 px.** | Use at ≤ 52 css px; the name is typeset in code (Young Serif) next to it. Request the original/vector. |
| 10 | **Phone numbers conflict:** own site and flyer: 0034 696096042 / 0034 968173687; Euro Weekly News (2025, 2026) and Facebook 2026: **634 34 08 49**. | The booking button uses **634 34 08 49** (the most recent public use: Facebook 2026 "For Bookings Please Call 634340849"); the others stay in the inventory. **Client must confirm.** |
| 11 | **Hours are not on the old site and the sources conflict** (Tuesday closed on the old flyer, open 17:00–22:00 on Facebook March 2026; closing time 02:00 on aggregators). | Hours block uses: Mon closed; Tue 17:00–22:00 (Facebook 18 Mar 2026); Wed–Fri from 16:00; Sat–Sun from 13:00 (EncuentreAbierto set 19 Jun 2026, TripAdvisor). Closing shown as "late" (aggregators say 02:00). Confirm with owner. |
| 12 | **Thursday conflict:** flyer says Thursday Burger Night; Euro Weekly News (Jul 2025) and a 2026 review say slow-cooked ribs on Thursdays. | Both are quoted with their sources in the spec; the site shows the flyer wording and "Ribs on Thursdays" only after the client confirms. |
| 13 | **Email and street conflict:** gmail on the old site vs yahoo in a 2025 press piece; Calle Remedios vs Avenida Marqués de Rozalejo. | Use the old site's `campbellsrestaurant@gmail.com` and "Calle Remedios s/n, Señorío de Roda, 30739 Roda" (spelled with the accent the old site missed). |
| 14 | **Old COVID-19 notice and the subsidy image** are still on the homepage. | The COVID text is retired from the prime position (kept in the inventory). The subsidy disclosure is a small footer line (the Spanish sentence verbatim) because it may be a legal duty; the client decides. |
| 15 | **Per-review star ratings are not in the sources** (the aggregator shows 5★ icons even on a critical review). | No stars are drawn per review. Only the aggregate ratings (TripAdvisor 4.4 / Google 4.7) are shown, with their sources. |
| 16 | **Many gallery photos are old** (captions 2014, file names 2019). The newest-looking: 01, 02 (terrace), 62 (food collage), 13 (used by Euro Weekly News in Feb 2026). | Hero uses the newest. Old ones are fine as interior shots; the hog roast keeps its own caption "April 2014". |

## 1. Concept and mood

**« A proper pub sign over a sunny Spanish lawn. »** Campbell's has been Irish-owned and family-run since 2009: a whitewashed restaurant front with burgundy lettering and a Guinness sign, a dark-wood bar with "M. CAMPBELL'S Bar" in white letters, a red-walled dining room, a bar with a "GUINNESS" panel, and a large terrace on artificial grass with the old hacienda and chapel behind it. The old site shows none of it and has no menu.

The signature object is a **row of hanging pub signs**. Every pub has one, and Campbell's own photos already show two (Guinness at the restaurant, Estrella Levante at the bar). Four wooden signs hang from an iron-coloured rail and **swing, twist and flip with the scroll** to show the outside on one face and the inside (or the dish) on the other. It is physical, a little comic, unmistakably pub, and it is built entirely from their real photos.

Mood: **snug-dark in the evening, whitewash and lawn by day.** Pub Black and burgundy panelling, whisky gold type, one strong Roda Blue taken from the logo. No shamrocks, no leprechauns, no fake Celtic knots (the logo's real trinity knot is the only one), no cartoon style.

Voice (English, warm, short; the owners' own lines first): « Welcome » · « good food, value for money and friendly service in a warm inviting atmosphere » · « we have the best pint of Guinness around » (theirs, quoted as theirs) · « Irish owned » · « choose sun or shade ».

## 2. Palette (sampled from the logo, building, bar, dining room, lawn and plates)

Main three:

| Role | Name | Hex | Where it came from |
|---|---|---|---|
| Main 1 | **Roda Blue** | `#003399` | The logo's royal-blue field (sampled `#003399` from the PNG; the pack measured the same). Section bands, buttons' focus colour, the "sky" side of the sign rail. |
| Main 2 | **Burgundy** | `#6A1410` | The red textured walls of the dining room in gallery-12 (4,657 px mean `#6A1410`); echoes the burgundy "CAMPBELL'S Restaurant & Bar" lettering on the façade. Dining, menu and review bands. |
| Main 3 | **Whisky** | `#D69128` | The polished bar top and amber lights in gallery-13 (2,032 px mean `#D69128`); matches the gold/cream lettering of the logo. Headlines on dark, rules, prices (when they exist). **Whisky light** `#E8B04F` (a lightened step) is the text tint on blue because `#D69128` on blue is only 4.11:1. |

Supporting:

| Name | Hex | Source |
|---|---|---|
| **Snug Wood** | `#3F2E26` | Dark wood cladding of the bar front in gallery-11 (1,544 px mean `#3F2E26`). Sign frames, raised cards. |
| **Pub Black** | `#1C130F` | Snug Wood taken to ~45 % depth. Page base on dark sections. |
| **Cream** | `#F4EBDD` | A warm step derived from the logo's cream lettering and the whitewashed façade (the façade itself photographs grey in shade, so the value is derived, not sampled). Paper sections and text on dark. |
| **Lawn** | `#44681E` | The artificial-grass terrace in gallery-01 (8,662 px mean `#44681E`). Terrace section accents, "open now" dot. |
| **Plate Blue** | `#293F75` | Blue-and-white plate rim in gallery-04 (424 px mean). Pattern tint (tile border), quiet. |
| **Sky** | `#8EABDA` | Sky over the terrace in gallery-02. Used only for tiny details and the map style. |

Not used on purpose: the old flyer's black + yellow `#F8F830` and the old banner red `#f00` (poor contrast and not the building).

Contrast (computed):

| Pair | Ratio | Use |
|---|---|---|
| Cream `#F4EBDD` on Pub Black `#1C130F` | 15.46 | body on dark |
| Whisky `#D69128` on Pub Black | 6.91 | headlines, links on dark |
| Whisky light `#E8B04F` on Pub Black | 9.36 | small labels on dark |
| Pub Black on Whisky light | 9.36 | **button label** (primary button fill = Whisky light) |
| Cream on Roda Blue `#003399` | 9.19 | text on blue bands |
| Whisky light on Roda Blue | 5.56 | headings/labels on blue |
| Whisky `#D69128` on Roda Blue | 4.11 | **large text/graphics only** |
| Cream on Burgundy `#6A1410` | 10.33 | text on dining band |
| Whisky light on Burgundy | 6.25 | headings on burgundy |
| Burgundy on Cream | 10.33 | headings on paper |
| Roda Blue on Cream | 9.19 | links on paper |
| Lawn `#44681E` on Cream | 5.48 | terrace accents on paper |
| Cream on Snug Wood `#3F2E26` | 10.90 | text on cards |
| Whisky `#D69128` on Snug Wood | 4.87 | large labels on cards |

Page rhythm: Pub Black (hero) → Cream (welcome, specials) → Burgundy (food) → Pub Black (bar) → Cream with Lawn accents (terrace) → Roda Blue (reviews) → Pub Black (find us, footer).

## 3. Typography (Google Fonts, free; two of them are on the old site, so the client recognises them)

| Role | Font | Weights | Why |
|---|---|---|---|
| Display / headings | **Young Serif** | 400 | A heavy, friendly, slightly old-fashioned serif: pub-sign lettering without a costume. |
| Labels / day names / small caps | **Amaranth** | 700 (and 400 italic) | **The old site's own title font** (their custom CSS), kept for continuity in labels and the nav. |
| Body / UI | **Ubuntu** | 400, 500, 700 | **The old site's navigation font** (bold uppercase there). Humanist, very readable at small sizes. |

Scale (size / line-height, tracking):

| Style | Laptop ≥1025 | iPad 768–1024 | Phone ≤767 | Tracking |
|---|---|---|---|---|
| H1 hero | 72/76 Young Serif | 54/60 | 40/46 | −0.01em |
| H2 section | 52/58 Young Serif | 42/48 | 32/38 | −0.005em |
| H3 card / day | 30/36 Young Serif | 26/32 | 24/30 | 0 |
| Lead | 24/36 Ubuntu 400 | 21/32 | 19/29 | 0 |
| Body | 18/29 Ubuntu 400 | 17/27 | 16/25 | 0 |
| Review quote | 22/33 Ubuntu 400 (no italics) in Cream, opening quote mark in Whisky, 72 px Young Serif | 20/30 | 18/28 | 0 |
| Label / nav / button | 14/16 Amaranth 700 uppercase | 14/16 | 13/16 | +0.12em |
| Sign plaque (on boards) | 22/24 Young Serif uppercase | 18/20 | 15/17 | +0.08em |
| Caption / legal | 13/19 Ubuntu 400 | 13/19 | 12/18 | +0.02em |

Rules: measure ≤ 64 characters; `text-wrap: balance` on headings; quotes keep their own spelling and emoji exactly (the review emoji are rendered with the system emoji font, not removed).

## 4. Spacing, grid and components

**Base unit 8 px.** Tokens: 4, 8, 12, 16, 24, 32, 48, 64, 96, 112, 144. Section padding: laptop 112, iPad 88, phone 64 (the pinned hero excepted). Radii: **photos and cards 4 px** (pub pictures are square-cornered); buttons 4 px; the signs themselves have 10 px corners and a Snug Wood frame. No pills, no arches.

**Photo frame** (reused everywhere, like the framed pictures on the walls in gallery-12 and 46): 10 px Snug Wood `#3F2E26` border, 1 px Whisky `#D69128` inner line at 4 px inset, soft shadow `0 14px 28px rgba(0,0,0,.35)`. On Cream sections the shadow is `rgba(28,19,15,.22)`.

| Grid | Laptop ≥1025 | iPad 768–1024 | Phone ≤767 |
|---|---|---|---|
| Columns | 12 | 8 | 4 |
| Max content width | 1240 | fluid | fluid |
| Side margin | 56 | 36 | 20 |
| Gutter | 28 | 24 | 16 |

| Component | Laptop | iPad | Phone |
|---|---|---|---|
| **Nav bar** | fixed 72 high; Pub Black 88 % + blur after 60 px; left: real logo (52×50) + wordmark "CAMPBELL'S" Young Serif 26 + sub-line "IRISH BAR & RESTAURANT · RODA" Amaranth 11 +0.2em; centre links: Welcome · This week · Food · The bar · Terrace · Reviews · Find us (Amaranth 14 uppercase, gap 32); right: **Book** button. | 64 high, logo + wordmark, links in a slide-in panel from the right (width 360) | 56 high, logo + short wordmark, burger (44×44); a **bottom action bar** (56 high): Call · Book · Directions |
| **Primary button** | 52 high, padding 0 28, radius 4, fill Whisky light `#E8B04F`, label Pub Black Amaranth 14 uppercase +0.12em. Hover: fill Cream, 200 ms, 2 px lift. | 52 | 56, full width in stacked sheets |
| **Secondary button** | 52 high, 2 px Cream border, transparent, label Cream. | | |
| **Link** | Whisky light on dark, Roda Blue on Cream, underline 1 px offset 4. | | |
| **Focus ring** | 3 px Cream + 3 px Roda Blue outer (visible on every background). | | |
| **Sign (hero object)** | 280×210 at 1440 (`clamp(220px, 19.5vw, 300px)` wide, 4:3), 12 px corners, 10 px Snug Wood frame, brass-coloured eyelet (a 10 px Whisky circle, CSS only), a 28 px **plaque strip** at the bottom (Pub Black, Whisky Young Serif caps text). | 280×210 (2×2) or 230×172 (4 across, landscape) | 160×120 (2×2 on two rails) |
| **Day tile (this week)** | 220×260, Snug Wood, 2 px Whisky top border; day name Amaranth 700 20 uppercase Whisky; event Young Serif 26/30 Cream; time/line Ubuntu 15/22. Today's tile (computed in `Europe/Madrid`) gets a Lawn dot and a Whisky glow. | 2 per row (w/ third full-width) | vertical list, 100 % width, 96 high rows |
| **Dish / quote tile** | Photo tile: photo in the picture frame + caption below; quote tile: Burgundy card, 28 padding, opening mark Young Serif 72 in Whisky, quote Ubuntu 400 20/30, attribution Amaranth 13 uppercase (name · source · date). | | |
| **Review card** | Snug Wood card on the Roda Blue band, width 420, quote Ubuntu 18/28, attribution as above, no stars (flag 15). | 380 | 86 vw snap |
| **Hours block** | 7 rows, Cream on Pub Black, day left Amaranth 700 14, times right Ubuntu 18 tabular; "Closed" in Whisky; today marked. Notes line under it: "Hours to be confirmed" lives in this spec only. | | |
| **Footer** | Pub Black, 4 columns (logo/wordmark · find us · hours short · social + legal), Whisky hairline top, legal strip with the verbatim subsidy sentence in 12/18 Cream 70 %; height ≈ 440. | 2 columns | 1 column + 72 bottom padding for the action bar |

## 5. Photo plan (all 28 photos and 7 screenshots viewed; ONLY the business's own real photos; screenshots reference only)

Shortages (honest): **no photo of the Sunday roast, pizzas, ribs, pies, fish and chips on its own, or the cheesecakes; no photo of staff or the owners; no recent interior shots (most are 2014–2019).** The food gallery therefore combines six real food photos with review-quote tiles.

| File | Verdict | Where it goes | Crop / treatment |
|---|---|---|---|
| `logo-campbells-irish-bar-restaurant-roda.png` (104×100) | **USE (small)** | Nav 52 px, footer 52 px, favicon source | Never upscale; no filters. |
| `gallery-05_6075330.jpg` (1000×665) | **USE** | **Sign 1 front**; Open Graph image; reduced-motion hero poster | Sign: crop 887×665 (x 5–93 %). OG: 1200×630 from the full frame (cover). |
| `gallery-52_128552255-….jpg` (732×566) | USE (small) | "Welcome" section, framed, ≤ 560 css | Same façade, different angle; no crop. |
| `gallery-11_3485737.jpg` (828×800) | **USE** | **Sign 2 front** (bar front, "M. CAMPBELL'S Bar") | Crop 828×621 (y 3–81 %), keep the lettering and door. |
| `gallery-56_345937847-….jpg` | **EXCLUDED** | – | Two identifiable people (faces blurred in the source). |
| `gallery-01_273720304-….jpg` (720×540) | **USE** | **Sign 3 back** (the lawn); Terrace section hero | Native 4:3. |
| `gallery-02_274535808-….jpg` (720×540) | **USE** | **Sign 3 front** (covered terrace, chapel behind); Welcome strip | Native 4:3. |
| `gallery-68_346155870-….jpg` (1100×619) | USE | Terrace section wide image | 16:9 native, ≤ 1100 css. |
| `gallery-59_346039876-….jpg` (1100×618) | USE | Terrace (white tables at dusk), "Groups" background strip | 16:9; no people visible. |
| `gallery-57_345993952-….jpg` (1100×694) | USE (detail) | Terrace detail tile: branded beer cooler, hedges | Crop x 35–100 % (the Heineken unit), ≤ 480 css. Brand cooler is on their terrace. |
| `gallery-61_346050843-….jpg` | **EXCLUDED** | – | Crowded terrace with many identifiable guests (faces blurred in source). |
| `gallery-13_7189695.jpg` (1000×665) | **USE** | **Sign 2 back** (bar with the GUINNESS front panel); Bar section hero | Crop 887×665 (x 3–91 %). Used by Euro Weekly News in Feb 2026, so current. |
| `gallery-10_2741245.jpg` (493×800) | USE (portrait, small) | Bar section tile | ≤ 360 css wide; no upscaling. |
| `gallery-45_128354066-….jpg` (762×960) | USE | Bar section tile "On tap" (flag 3: **not a group photo**) | ≤ 380 css; crop top 62 % for a landscape version. |
| `gallery-46_128354066-….jpg` (960×720) | USE | Bar lounge tile (high tables, trophies, TVs) | 4:3 native. |
| `gallery-12_5285306.jpg` (1000×665) | **USE** | **Sign 1 back**; Food section background | Crop 887×665 (x 6–94 %). |
| `gallery-15_7967648.jpg` (1000×665) | USE | Dining tile (mural of the bridge, black chairs) | Native; caption "The dining room". |
| `gallery-49_128525685-….jpg` (730×960) | USE (portrait) | Dining tile, phone gallery | ≤ 360 css. |
| `gallery-06` | **Missing from the folder** (flag 4) | – | – |
| `gallery-64_346077777-….jpg` (960×540) | OPTIONAL | "Parties & groups" band | Restaurant at night with balloons, no faces visible; skip if the owner prefers. |
| `gallery-04_275045112-….jpg` (720×540) | **USE** | **Sign 4 front** (grilled steak, peppercorn sauce, chips); Food tile | Native 4:3. |
| `gallery-32_9601736.jpg` (1066×800) | **USE** | **Sign 4 back** (Beef Wellington, own caption); Food tile | Native 4:3. |
| `gallery-38_9338785.jpg` (600×800) | USE | Food tile "Prawn starter" (flag 8) | ≤ 420 css wide; portrait. |
| `gallery-62_346066389-….jpg` (920×917) | USE | Food collage tile: fish & chips, steak, creamy dish, cheese/pâté platter, Beef Wellington | Show whole (square); caption lists only what is visible. |
| `gallery-40_9274361.jpg` (1066×800) | USE (events) | "Events" tile with its own caption « Hog Roast April 2014 » | Keep the date in the caption; do not pass it off as current. |
| `gallery-69_advery-roda-fiesta.jpg` | **Facts only** | Section 9 | Flyer image not displayed (undated, old numbers). |
| `homepage-header-banner-cheese-board.jpg` | **EXCLUDED** (flag 6) | – | – |
| `site-background-lit-footbridge-roda-night.jpg` | **EXCLUDED** (flag 5) | – | – |
| `homepage-subsidy-notice-….png` | **EXCLUDED** as a visual (flag 14) | text only in footer | – |
| `screenshot-*.png` (7) | Reference only | – | – |

Treatment of all photos: no filters except a unified +3 % warmth and a 10 % Pub Black vignette in the frame; WebP/AVIF, max 1600 px on the long edge; `width`/`height` set; lazy except the four sign faces (preloaded: the front faces are above the fold).

**Photos to request from the owner** (none invented, none generated): Sunday roast (lamb/beef/chicken), steak pie / beef and ale pie, fish & chips, ribs, pizza, Baileys cheesecake; a current interior; the team; the Guinness pour; live-music night.

## 6. The 3D centrepiece: « The Swinging Signs » (four double-sided pub signs on a rail, spring-physics, CSS 3D)

**What it is.** A heavy dark rail across the top of the hero with **four wooden pub signs** hanging from it on short chains, like the Guinness and Estrella Levante signs in Campbell's own photos. Each sign is a real **two-sided object**: the front shows the outside (restaurant front, bar front, terrace, steak) and the back shows the inside (red dining room, Guinness bar, the lawn, Beef Wellington). Scroll twists the signs round on their chains one after another; the twist sets them **swinging like pendulums** and they settle by themselves. Dragging or flicking a sign sets it swinging too. Distinct from the other Batch H centrepieces (cylinder arc, bar runway, WebGL table, tile wall, order rail, turntable, folding screen, cloth bunting): this one is **a set of hanging, swinging, two-faced objects driven by a spring/pendulum simulation**.

| Sign | Front (outside) | Plaque | Back (inside) | Plaque |
|---|---|---|---|---|
| 1 | gallery-05 restaurant front | RESTAURANT | gallery-12 red dining room | THE DINING ROOM |
| 2 | gallery-11 bar front | BAR | gallery-13 bar with the GUINNESS panel | THE GUINNESS BAR |
| 3 | gallery-02 covered terrace and chapel | TERRACE | gallery-01 the lawn | THE LAWN |
| 4 | gallery-04 steak, peppercorn sauce, chips | STEAKS | gallery-32 Beef Wellington (own caption) | BEEF WELLINGTON |

### Construction (CSS 3D + a 60-line spring loop, no WebGL)
- Stage `perspective: 1400px; perspective-origin: 50% 20%`. The **rail** is a 14 px bar (Snug Wood to Pub Black gradient, with a 2 px Whisky highlight line) spanning the content width at `top: 88px`, with four hooks (6 px circles).
- Each sign = `.hang` (chain, 54 px of repeated 6×10 px oval links drawn with a CSS `repeating-linear-gradient` and `mask`, Whisky at 60 %) + `.sign` (the board). `.sign` has `transform-style: preserve-3d`, **front face** and **back face** (`backface-visibility: hidden`; back rotated 180°), plus a 6 px **edge** (two thin vertical strips at `±3px translateZ` with a Snug Wood fill) so the board shows thickness when it is edge-on.
- Transform origin of the whole hanging unit is the hook: `transform-origin: 50% 0`. Per frame: `transform: rotateZ(φ) rotateY(ψ)` where φ (swing, degrees) and ψ (twist, degrees) are separate 1-D simulations.
- **Physics (per sign k, semi-implicit Euler at the GSAP ticker, dt capped at 1/30 s):**
  - Twist ψ follows the scroll target T_k (0° or 180°, set by the timeline) with a critically-under-damped spring: ψ'' = 55·(T_k − ψ) − 6.5·ψ'. It overshoots by ~10° and settles in ~0.9 s.
  - Swing φ is a damped pendulum: φ'' = −ω²·φ − 2ζω·φ' + F, with ω = 2.6 rad/s, ζ = 0.12 (≈ 4–5 visible swings), and a different chain length per sign (ω scaled 1.00, 0.93, 1.08, 0.97) so they never move in unison.
  - Forcing F: **scroll velocity** × 0.0018 (stronger the faster the visitor scrolls), the **twist acceleration** of that sign × 0.02 (the spin kicks the swing), **pointer flicks** (pointer speed over the sign × 0.01, laptop), and a quiet **breeze**: 0.35° sinusoid, period 5.3 s, each sign offset by 0.9 s.
  - Clamp: |φ| ≤ 14°. Shadows: a soft contact shadow on the wall behind each sign moves with φ (CSS `filter: drop-shadow`, opacity falls with |φ|).
- The back of the stage is a **dark wood wall** (Pub Black with a 1 px vertical plank pattern in Snug Wood at 8 % opacity). The H1 and buttons sit below the signs in normal flow.

### Behaviour
- **Entrance (0–12 % of the pin):** the four signs drop in from above the viewport on their chains (stagger 0.12 s), swing and settle. Logo and wordmark fade in.
- **Scroll (pin 300 vh laptop, 280 iPad, 260 phone, ScrollTrigger scrub 0.5):**
  - 12–35 %: signs 1 → 4 twist from front to back one after another (T_k: 0° → 180°, 6 % of scroll apart), captions below the rail change from the **outside** line (« The restaurant · The bar · The terrace · The steaks ») to the **inside** line (« …the dining room · the Guinness bar · the lawn · Beef Wellington »).
  - 35–60 %: hold with all backs showing; H1 « Irish bar & restaurant, Roda » and the sub-line (« Opened 2009 · steaks over hot coals · the best pint of Guinness around (their words) ») settle; buttons appear (« Book a table », « See what's on this week »).
  - 60–85 %: signs twist back to the fronts and swing once more.
  - 85–100 %: the rail and signs lift out (translateY −120 px, opacity 0.2) as the Welcome section slides under.
- **Pointer (laptop):** hovering a sign tilts it ±6° towards the cursor and gives it a small swing; **click = flip that sign** (ψ target toggles 0 ↔ 180°). Cursor becomes a 40 px Whisky ring labelled « Turn » over a sign.
- **Touch (iPad/phone):** **tap a sign to flip it**; **drag** it sideways to twist it by hand (`touch-action: pan-y` on the stage so vertical page scroll is never blocked), release to let the spring decide the nearest face; device motion is NOT used.
- **Idle:** the breeze alone keeps the signs gently moving (±0.35°); the ticker pauses when the hero is off-screen or the tab is hidden.
- **Reduced motion (`prefers-reduced-motion: reduce`):** no pin, no physics, no breeze. The hero shows the **four signs as a static row** (front faces, flat, no chains animation) and each sign has a visible « Turn » button (`<button aria-pressed>`) that **cross-fades** to the back face (no rotation). The H1 and buttons are as above. Lenis off.
- **Accessibility and performance:** signs are decorative (`aria-hidden` on the rail, chains and plaque strips); each sign's two photos have real `alt` text (« Campbell's Restaurant & Bar front, Roda », « Dining room with red walls », …) in a visually hidden list; flip buttons are real buttons. 8 faces at ≤ 600 px wide each (≈ 40 KB WebP each). `will-change: transform` only on the four signs during the pin. Low-power devices (`hardwareConcurrency ≤ 4`): drop the contact shadows and the breeze.

## 7. Motion system

Libraries (CDN, `defer`): **Lenis 1.1** (`lerp 0.09`; off for reduced motion; native momentum on touch), **GSAP 3.12 + ScrollTrigger**, **SplitType 0.3** (headings by words/lines). Lenis drives ScrollTrigger.

| Moment | Effect | Timing | Reduced motion |
|---|---|---|---|
| Intro | Pub Black curtain lifts upward like a roller shutter (clip-path), logo and wordmark in the middle | 1.0 s, once per session | none |
| Hero (pinned) | The swinging signs (Section 6) | scrub | static row + Turn buttons |
| Welcome | The owners' text rises line by line; the façade photo "hangs" into its frame with a 3° rotateZ swing that settles | 0.9 s | fade only |
| This week | The five day tiles slide in from the right in a stagger of 0.08 s; **today's tile** pulses once (Whisky glow) | 0.7 s | static |
| Specials **marquee** | « SUNDAY ROAST · WEDNESDAY STEAK NIGHT · THURSDAY BURGER NIGHT · FRIDAY FISH & CHIPS · SATURDAY PIZZA NIGHT & LIVE MUSIC · SUNDAY QUIZ NIGHT » in Young Serif 64/64 uppercase (phone 36), Whisky outline text on Pub Black, separators are the logo knot at 28 px; 70 px/s; pauses on hover (laptop) and off-screen | continuous | a static wrapped list |
| Food | Photo tiles and quote tiles reveal in a masonry order (fade + 24 px); quote marks scale in; tiles lift 8 px on hover (laptop) | 0.6 s | none |
| Bar and Terrace | Image parallax ±24 px (`scrub: true`) inside the frames; text fades up | scrub | none |
| Reviews | Cards slide in from the right; a draggable snap row; auto-advance off | 0.6 s | static |
| Page transitions (anchors, "Book") | A **"last orders" bar-towel wipe**: a Burgundy panel with a Whisky edge wipes left-to-right while the page jumps (Lenis `immediate`) | 0.6 s | instant |
| Cursor (laptop) | 14 px Whisky ring → 40 px with « Turn » over signs and « View » over photos | 0.2 s | hidden |

One pinned section only (the hero). JS budget ≈ 85 KB gzip (GSAP + ScrollTrigger 38, Lenis 5, SplitType 5, spring loop + UI ≈ 12). All animation uses `transform`/`opacity`.

## 8. Layouts per device (three genuinely different compositions)

Detection: laptop = `min-width: 1025px` and `pointer: fine`; **iPad landscape 1180×820 is wider than 1024 but is touch**, so the iPad layout applies whenever `(min-width: 768px) and (pointer: coarse)`; phone = `max-width: 767px`. Hover is never the only way to do anything.

### 8.1 Laptop ≥1025px (preview 1440×900): « The Pub Wall »: horizontal wood-and-whitewash bands, big left-aligned type

- **Grid:** 12 columns, 1240 max, margin 56, gutter 28. Sections are full-bleed bands in the rhythm of Section 2; each band's heading hangs in columns 1–4 and its content in columns 5–12 (a "plaque on the left, shelf on the right" structure).
- **Nav:** logo + wordmark left, seven links, **Book** button right (Section 4).
- **Hero:** pinned 300 vh; four 280×210 signs on one rail across 1240; H1 72/76 centred under the rail; two buttons; the logo knot sits 52 px in the nav only.
- **Welcome (Cream):** columns 1–4: « Welcome » H2; columns 5–12: the owners' paragraph in 24/36 lead + 18/29 body, façade photo 52 framed beside it; under it a **facts rail** of four chips: « Opened 2009 » · « #1 of 3 restaurants in Roda (TripAdvisor) » · « 4.4 TripAdvisor · 4.7 Google » · « Free WiFi · terrace · groups & golf societies ». Ratings carry their source.
- **This week:** five 220×260 day tiles in a row (Wed → Sun; Mon/Tue shown as hours only), today highlighted; the **specials marquee** above; small print « Weekly specials as on our flyer · see Facebook for updates » with a real, clickable Facebook link (the old site typed it as red text).
- **Food (Burgundy):** masonry of 3 columns: photo tiles (04 steak, 32 Beef Wellington, 62 collage, 38 prawn starter, 40 hog roast with its date) interleaved with **quote tiles** that name dishes in the guests' own words (Section 9.4) and a typographic **Sunday roast** tile that is twice as tall as the others. A final tile: « Full menu: ask us or see Facebook » with phone link, until the client supplies the menu (flag 1).
- **The bar (Pub Black):** split: 13 large (columns 5–10), 45 and 10 as narrow tiles (columns 11–12, stacked), 46 below; the Bar paragraph verbatim; two quotes (Terry C on the beers; Tommylansdale on the quiz).
- **Terrace (Cream with Lawn accents):** 68 full-width at the top, 01 and 02 overlapping frames (offset), 59 and 57 as small tiles; text: « choose sun or shade, the ideal chill out location… ».
- **Groups & golf societies:** a slim Roda Blue band with the flyer line « Large Groups & Golf Societies Catered For », phone button, optional 64.
- **Reviews (Roda Blue):** three 420 px cards visible, snap row, arrows (44×44); header shows the two aggregates.
- **Find us (Pub Black):** three columns: hours block; address, phone, e-mail, Facebook; the **map** (Google embed, lat 37.771633, lng −0.859549) in a framed 4:3, plus the reservation form (« Reserve a table or contact us »: Name, Email, Comment).
- **Hover equivalents:** sign tilt, tile lift, cursor ring are enhancements only.

### 8.2 iPad 768–1024px (preview 820×1180 portrait and 1180×820 landscape): « The Menu Board »: a tabbed, card-based board

- **Grid:** 8 columns, margin 36, gutter 24. Landscape keeps 8 columns with two-up cards.
- **Nav:** 64 px top bar; links in a right-side panel; the **Book** button stays visible. A **segmented control** (Food · Bar · Terrace, 48 high) appears at the top of the gallery area and is the main way through the photos.
- **Hero:** pinned 280 vh. **Portrait:** two rails of two 280×210 signs (rail 1: Restaurant and Bar; rail 2: Terrace and Steaks), H1 54/60 beneath. **Landscape:** one rail, four 230×172 signs, H1 centred under the rail (keeps the row readable).
- **Welcome:** single column with the façade photo as a wide frame; facts rail wraps to two lines.
- **This week:** 2-per-row tiles (the fifth, Sunday, is full width and shows both lunch and quiz). Marquee at 48 px.
- **Food / Bar / Terrace:** one **tabbed gallery** instead of three long sections: tab content is a two-column masonry (landscape three columns); quote tiles are interleaved; the Sunday roast tile always leads the Food tab. Tab changes cross-fade (200 ms). The tab state is in the URL hash for sharing.
- **Reviews:** snap carousel, 1.2 cards visible portrait / 2.2 landscape.
- **Find us:** hours and map side by side in landscape, stacked in portrait; the form full width.
- **Centrepiece adaptation:** two rails in portrait, one in landscape; tap to flip, drag to twist; no pointer forces; breeze kept.
- **Tap equivalents:** « Turn » ring becomes a visible « Tap to turn » chip under each sign for the first visit; tile hover lifts removed; all targets ≥ 44×44.

### 8.3 Phone ≤767px (preview 390×844): « The Bar Tab »: one thumb-friendly column with a bottom action bar

- **Grid:** 4 columns, margin 20, gutter 16.
- **Nav:** 56 px bar with logo, short wordmark and burger; **bottom action bar** (56 px) always visible: Call (`tel:+34634340849`) · Book (anchor to the form) · Directions (maps link).
- **Hero:** pinned 260 vh with **two short rails** of two signs (160×120 each); H1 40/46 under; buttons full width 56 high. Tap a sign to turn; drag to twist.
- **Welcome:** the paragraph (16/25), the façade photo full width framed, the facts as a vertical list of four rows.
- **This week:** a vertical list of five 96 px rows (day · event · time), today pinned to the top with a Lawn dot; the marquee at 36 px above it.
- **Food:** a **horizontal film strip** (snap, tiles 78 vw) mixing photo tiles and quote tiles, with the Sunday roast tile first; dots below; nothing is hidden behind an accordion.
- **Bar and Terrace:** each a film strip of three to five photos (tile 82 vw) with the paragraph above; quotes below as swipe cards.
- **Reviews:** snap carousel, 86 vw cards, two aggregate lines above.
- **Find us:** call button first, then the hours block (today highlighted), then the address with a **Directions** button, the lazy map, and the form (Name, Email, Comment; 56 high submit).
- **Centrepiece adaptation:** two rails, smaller signs, simple physics (no pointer force, breeze off on low-power devices).
- **Tap equivalents:** every « hover » caption is visible text under the photo; the cursor ring does not exist; press states scale 98 %.

## 9. Content inventory (English; nothing invented; everything below is from the old site unless tagged)

### 9.1 Pages on the old site (8 pages) and what the new site does with them
| Old page | Old content | New site |
|---|---|---|
| HOME | Welcome, Restaurant and Bar paragraphs (below), COVID notice, subsidy sentence + image, cheese-board banner | Hero + Welcome; COVID notice retired (flag 14); subsidy line in the footer |
| EVENING MENU | none (icons + address only) | « Food » section (flag 1) |
| DRINKS | none | Bar section: the Bar paragraph + « a great selection of local beers & wines » (no list exists) |
| WINES / VINOS | blank | Not shown. Wine list only when supplied |
| CARTA ESPAÑOL A LA CARTE | blank | Not shown. A Spanish menu only when supplied |
| WEEKLY EVENTS / OFERTAS | « PLEASE SEE OUR FACEBOOK PAGE FOR REGULAR UPDATES », Facebook URL typed (not a link), « DELICIOUS SUNDAY LUNCH SERVED 1-4.30PM EVERY SUNDAY », « QUIZ NIGHT EVERY SUNDAY 6PM - 8PM, ALL ARE WELCOME!! » | « This week » section (large, readable, real Facebook link) |
| GALLERY | 75 images | Curated real photos (Section 5) |
| CONTACT | Address, telephone, email, Facebook + mail icons, Google map (lat 37.771633, long -0.859549), form « REserve a table or contact us: » (Name, Email, Comment, Submit) | « Find us » section; heading corrected to « Reserve a table or contact us » |

### 9.2 Homepage text, verbatim from the pack
### Story / about text (verbatim, homepage)
> *Welcome*
> *Our bar and restaurant opened in 2009 and since then, we have worked hard to make it one of the most popular bar restaurants in the Roda & Los Alcazares area. We are proud of our reputation for good food, value for money and friendly service in a warm inviting atmosphere.*

> *Restaurant*
> *We offer a range of premium cuts of aged steaks  (dry aged up to 21 days) fired up over hot coals, delivering perfectly cooked meat, with that moorish crispy seared finish. Alongside the steaks, guests can order a selection of poultry and locally sourced fresh fish. Our aim is to produce quality food at an affordable price, focusing on fresh local produce with every meal being cooked to order.*

> *Bar*
> *If you fancy a pre dinner tipple or evening drinks, we have a separate bar which shows all major sporting events, serves delicious food, Free WiFi and Live Music Events. There is also a large seating area outside, choose sun or shade the ideal chill out location to take in the views of the old hacienda & church on a warm Spanish evening. Campbell's is Irish owned so you can guess, we have the best pint of Guinness around, along with a great selection of local beers & wines.*

> *COVID 19 A MESSAGE OF ASSURANCE - At Campbell's Bar and Restaurant the health and safety of our customers and staff is our priority. As the COVID 19 outbreak continues we have in place stringent and thorough procedures to help protect our customers and staff. We have fully instructed and trained our team, all of whom have your well being as their number one priority. We are monitoring developments and strictly following government guidance.*

> *esta empresa ha recibido una subvención de la Comunidad Autónoma de la Región de Murcia mediante la financiación del Gobierno de España,para el apoyo a la solvencia empresarial en respuesta a la pandemia de la covid-19*

Below that is an image of a subsidy notice: "LÍNEA MANTENIMIENTO DE EMPLEO … BENEFICIARIO: RESTAURANTE CAMPBELL, SL … IMPORTE DE LA AYUDA: 3000 € … MODALIDAD: MODALIDAD VERDE". So the legal entity appears to be **Restaurante Campbell, SL**.

TripAdvisor's About text calls it "**family run**": "Our family run bar and restaurant opened in 2009…". It lists cuisines "Steakhouse, Irish, Bar, European, British, Pub", a price range of €4–€30, and features including reservations, free off-street parking, free Wi-Fi, full bar and highchairs.

### 9.3 Weekly specials (from the business's own flyer, undated) and events, verbatim from the pack
- **Weekly specials** from a flyer image in the site's own gallery (`advery-roda-fiesta.jpg`, undated):
  > "Weekly Specials
  > Wednesday Steak Night, Thursday Burger Night, Friday Fish & Chips
  > Saturday Pizza Night & Live Music, Sunday Lunch 1pm - 5pm & Quiz Night 6pm - 8pm"
  > "A La Carte & Take Away Menu Available, Booking Advised"
  > "Large Outdoor Terrace, Sun or Shade"
  > "Large Groups & Golf Societies Catered For"
Hours shown by default: see flag 11 and the table above.

### 9.4 Dishes named by guests (the Food section's quote tiles; verbatim quotes are in Section 10 and must be used unchanged)
| Dish named | Where it is named | Photo available? |
|---|---|---|
| Sunday roast (lamb, beef, chicken) | cathydyakiewicz (Sept 2026), review "Fantastic Sunday Roast" (12 Apr 2026), "A very enjoyable Sunday lunch" (17 Nov 2025), Keith, Jacqui, Dorothy M | **No** (flag 2) |
| Steak / steak pies | Terry C (7 Jul 2026); Ralph (steak pie "fantastic") | Steak: yes (04). Pies: no |
| Beef and Ale Pie, Homemade Pizza, fish and chips (Friday) | Keith | Fish & chips: only inside collage 62 |
| Ribs (Thursday) | Vikki; Euro Weekly News (Jul 2025: "new slow-cooked ribs" every Thursday) | No |
| Baileys cheesecake / cheesecake | Vikki; cathydyakiewicz | No |
| Garlic mushrooms, apple pie with custard | Jacqui | No |
| Beef Wellington, prawn starter, hog roast | the business's own gallery captions | Yes (32, 38, 40) |
| Dry-aged steaks fired over hot coals, poultry, locally sourced fresh fish | the owners' Restaurant paragraph | no dedicated photo |
**No prices and no dish descriptions beyond these words are shown** (the only prices the pack knows are the 2016 WordPress menu and an unreliable aggregator, both explicitly not to be used).

### 9.5 Contact, social and legal (conflicts in Appendix A)
Address: Campbell's Irish Bar & Restaurant, Calle Remedios s/n, Señorío de Roda, Roda, 30739, Murcia, Spain · Telephone shown: **634 34 08 49** (flag 10); also on file: 0034 696096042, 0034 968173687 · Email: campbellsrestaurant@gmail.com · Facebook: https://www.facebook.com/pages/Campbells-Restaurant-Bar-Roda/177811385590576 · TripAdvisor listing (managed by the business) · Legal entity named on the subsidy notice: **Restaurante Campbell, SL** · Euro Weekly News feature, 28 Feb 2026 (can be quoted as « Featured in Euro Weekly News » with the link; its text is not copied here) · Instagram/TikTok: none found.

### 9.6 Missing (not invented)
Menu and prices, drinks list, wine list, Spanish menu, allergen information, opening hours from the owner, photos of the roast and most dishes, staff and owner photos, a story beyond the two paragraphs, booking system (phone and form only), WhatsApp number, parking details (TripAdvisor lists free off-street parking and highchairs; no detail).

## 10. Reviews, copied verbatim from the research pack (Section 3 of the pack)

Use as unedited quotes with name, source and date as given. The pack could not read Google Maps itself; Google reviews are as republished by menuweb.menu (its dates are the aggregator's "last update", not the review dates). The two critical TripAdvisor reviews and Ralph's mixed Google review are included here for completeness; whether they appear on the public site is the client's editorial choice (never edit a quote). Suggested public set: Terry C, cathydyakiewicz, Tommylansdale, the 12 April 2026 roast review, the 17 Nov 2025 Sunday lunch review, Keith, Jacqui, Vikki, fergal and the 12 July 2026 "Fantastic!!" review.

## 3. Reviews (verbatim)

**Overall ratings:**
- **TripAdvisor: 4.4/5, 245–248 reviews** (count varies by snapshot; 248 on the French/Dutch pages), **"Ranked #1 of 3 Restaurants in Roda"**, Travellers' Choice badge shown. Source: TripAdvisor listing via search snippets, Dec 2026.
- **Google: 4.7★ from 344 reviews**, as republished by carta.menu ("Google … Última actualización: 03.03.2026"). Google Maps itself couldn't be fetched.
- Other aggregators listed on carta.menu: Facebook 4.5★ (427), Restaurantguru 4.6★ (925).

**Google Maps reviews:** couldn't be fetched from the shell (Google consent page). Below are TripAdvisor reviews (English originals from search snippets of TripAdvisor pages) and Google reviews as republished in English by the aggregator menuweb.menu. **Per-review star ratings were not visible in the snippets, so they're marked "not shown".**

### TripAdvisor (English)
1. **Dorothy M** (Carlisle, UK), stars not shown, **written 8 November 2026**, visit Nov 2026. Title "Dissappointing" (sic). Critical.
   > "Full disclosure... I reviewed Campbell's in February when I wasn't overly impressed.
   > However, I was invited to dine with friends today, so decided to give it another go.
   > It's a very busy place and clearly very popular. Staff all very friendly and efficient.
   > BUT... How do you justify charging €5.50 more for lamb than beef? I have not seen that differential in price elsewhere, either in restaurants or at the butchers.
   > The cauliflower cheese that was €2 in February is now €3.
   > I've no idea what those "stuffing" balls are made from, but they bear no relation to anything I would ever serve.
   > The same gravy is served regardless of what meat is ordered, so clearly not made from scratch with the pan juices deglazed.
   > Some of my companions enjoyed their meal, so this is solely my experience,
   > Unfortunately, this will be my last visit so no further reviews will be forthcoming."

2. Review titled "Did not meet expectations", stars not shown, **written 11 October 2026**, couples. Critical. (Reviewer name not shown in the English snippet; the French page lists "Dorothy M" for Oct 2026.)
   > "Went today for my husbands birthday as we had heard lots of good things, unfortunately I didn't agree, the meat was not seasoned the vegetables were hard, even the cauliflower cheese was more like a bechamel sauce. Sorry as I don't like to leave poor reviews but sadly we won't return 😔"

3. **cathydyakiewicz** (Ciudad Quesada, Spain), stars not shown, **Sept 2026** (visit September 2026). Title "Fantastic".
   > "We really enjoyed the Sunday roast . Best in a while since we moved to Spain 8 years ago . The cheesecake was pretty nice too. To top it off they had our favourite drink - Guinness 00. We will be back ! Thanks 🙏"

4. **Tommylansdale**, stars not shown, **reviewed 5 August 2026**, family. Title "Family holiday".
   > "2 meals here both times really good, always friendly and welcoming. The quiz is good fun too.
   > All round good place to frequent"

5. Review titled "Fantastic!!", stars not shown, **reviewed 12 July 2026** via mobile, couples. (The French page lists this one as "clare m r · juil. 2026".)
   > "We visited for the first time, as we were staying on Roda Golf. We received a warm welcome and the meal we had, was very good indeed.
   > Spotless toilet facilities.
   > Also need to acknowledge the very hard-working waiting staff, who were very friendly and attentive."

6. **Terry C** (Pontefract, UK), stars not shown, **reviewed 7 July 2026**, couples. Title "Exceptional beers,lagers, food and hospitality!"
   > "Mike and the guys are amazing! The beers on draught are always perfect. The food is absolutely delicious. The steak pies and the steak are especially great menu selections. If you like having the craic, along with great hospitality, drinks and food....... This is your venue in Roda! 10 out of 10!"

7. Review titled "Fantastic Sunday Roast", stars not shown, **reviewed 12 April 2026** via mobile, couples.
   > "This is our 3rd Sunday Roast at Campbell's. Each time has been fantastic and will definitely be booking again. Great service, fantastic food, gravy to die for in a nice setting. Fair prices too!"

8. Review titled "A very enjoyable Sunday lunch", stars not shown, **reviewed 17 November 2025** via mobile, family.
   > "Sunday lunch…sooo enjoyable. Booked for 3pm, all tables were taken on our arrival so we had a drink in the bar. Twenty minutes later we were called to our table. Although it was a 'full house' Janet and her team made sure the food and drinks were delivered with little waiting time, how they never stopped but were so profesional and efficient all the time. We both had the lamb, it was cooked to perfection, so were all the vegetables. Big shoutout to the chef Martin and his team. A very enjoyable few hours spent. We will certainly be going back soon…to try the beef or will it be the chicken?"

### Google reviews republished by menuweb.menu (English version)
The aggregator dates all of these "03.03.2026" (its "last update" date, not necessarily the review date). It shows 5 filled stars next to each one, **including the critical Ralph review**, so the star icons on that aggregator are not reliable.

9. **Keith**, 5★ icons (unreliable), 03.03.2026. Source: menuweb.menu, Google.
   > "Went to Campbell’s on a Friday evening, we hadn’t booked but they were really accommodating and found us a table. They do weekly specials evenings and Friday was fish and chips, it was great, others in my group had the Beef and Ale Pie and the Home Made Pizza, which they said said were really great too. All the staff here are really polite friendly and work really hard. Would highly recommend to all and can’t wait to go back. The Sunday Roasts are fantastic too."

10. **fergal**, 5★ icons, 03.03.2026. Source: menuweb.menu, Google.
   > "Nice place for a quite drink. Food very good."

11. **Jacqui**, 5★ icons, 03.03.2026. Source: menuweb.menu, Google.
   > "I visited this restaurant for the first time on Sunday after receiving several recommendations online. For starters, I had the garlic mushrooms; they were enjoyable, though I have tasted better elsewhere. The Sunday roast beef dinner, however, was excellent—flavorful and well-prepared. For dessert, I chose the apple pie with custard. I was expecting a traditional apple pie, but it was more of a sponge-style pie with a strong cinnamon flavor, which may not be to everyone’s taste. The staff were warm, welcoming, and very efficient, which added to the overall positive experience."

12. **Vikki**, 5★ icons, 03.03.2026. Source: menuweb.menu, Google.
   > "Thank you for fitting us in on our first night in Roda Saturday night it was and we enjoyed our visit . And booked the Ribs for Thursday night and they were great . Very friendly happy ladies serving us . Bailey’s cheesecake is spot on delish ."

13. **Ralph**, 5★ icons (unreliable, text is critical), 03.03.2026. Source: menuweb.menu, Google.
   > "Disappointed with the expensive steak, however my partner said the steak pie was fantastic"

Note: carta.menu shows the same Google reviews in Spanish (e.g. Emi: "Ambiente muy bueno como si estuvieras en Inglaterra, los camareros son ingleses…"). I used the English versions from menuweb.menu to avoid quoting translations.

---

## 11. How this demo beats the current site

| Current site (tested 7 and 9 Dec 2026) | This demo |
|---|---|
| Free Weebly subdomain with a "Powered by Weebly" banner; http returns **HTTP 500** | Own domain, https only with a redirect, no builder branding |
| **No menu**; two menu pages **completely blank**; two more have only icons | A Food section made of real photos and real guest words, no invention; a clear slot for the real menu when the client supplies it |
| Old **COVID-19 notice** and a huge **subsidy image** on the homepage | COVID text retired; subsidy shown as one small, legible footer line |
| **No opening hours** anywhere | Hours block with "today" highlighted, and sources reconciled in this spec |
| Weekly events page is **red text on a dark photo** and the Facebook URL is not a link | Five readable day tiles + marquee; real Facebook link |
| Hidden nav (« MORE… ») and **no viewport tag** | One clear nav, mobile-first layout, bottom call/book bar |
| Template banner « Welcome To Our Site » over a cheese board | Their own façade, bar, dining room, terrace |
| jQuery 1.8.3 and ≈ 2.4 MB per page load | ≈ 85 KB gzip JS, WebP photos |
| Typos (« REserve », « ESPANOL », « Señorio ») | Corrected |
| No meta description; page title « HOME » | Titles, description, Open Graph (gallery-05), `Restaurant`/`BarOrPub` JSON-LD, aggregate ratings with sources |
| Booking = a form and a phone number buried in the footer | Phone and form up front, bottom action bar on phones, directions button |
| Generic look | A hanging-sign centrepiece that only a pub would have, built from their own photos |

## 12. Builder checklist

- [ ] Build the four signs from the exact crops in Section 5 (front/back table in Section 6); confirm no person is identifiable in any export.
- [ ] Do NOT import: cheese-board banner, site-background bridge, subsidy image (as a visual), gallery-56, gallery-61, the flyer image, any screenshot.
- [ ] Do NOT invent any dish, price, hours, staff name or slogan; quotes unchanged, spelling and emoji included.
- [ ] Food section: six photo tiles, quote tiles (Section 9.4), Sunday roast typographic tile, « menu coming from the client » slot.
- [ ] Spring/pendulum loop as specified (ω, ζ, spring constants), dt cap, forcing from scroll velocity, flicks and breeze; reduced-motion = static signs + Turn buttons with a cross-fade.
- [ ] One pinned section only; Lenis off for reduced motion; marquee paused off-screen and in reduced motion (static list).
- [ ] Fonts: Young Serif, Amaranth (700, 400 italic), Ubuntu (400/500/700), `display: swap`, Latin + Latin-ext (Señorío, Español).
- [ ] Palette tokens exactly as Section 2; no Whisky `#D69128` small text on Roda Blue.
- [ ] Layouts per Section 8: iPad landscape treated as touch (`pointer: coarse`), tabbed gallery on iPad, bottom action bar on phone, 44×44 targets.
- [ ] Hours computed in `Europe/Madrid` from one config object; mark as « to confirm » in the config until the owner answers.
- [ ] Contact: phone 634 34 08 49 (confirm), gmail address, map embed, working Facebook link, form heading fixed.
- [ ] Footer: Spanish subsidy sentence verbatim in 12/18 (confirm legal need); legal entity line only if the client wants it.
- [ ] Metadata, redirects, 404, privacy text from the client; Lighthouse mobile ≥ 90, CLS < 0.05.
- [ ] Nothing is published and nobody is contacted: demo for the owner pitch only.

## Appendix A. Old-site and source facts, verbatim from the research pack (builder's source of truth)

### Opening hours (sources conflict, none on own site)
**The own site shows no opening hours.** Other sources:

| Source | Hours stated |
|---|---|
| Own-gallery flyer (undated) | "Open Mon-Fri 4pm-Late, Closed Tues, Sat & Sun 1pm-Late" (reads: Mon, Wed, Thu, Fri from 4pm; closed Tue; Sat & Sun from 1pm) |
| Facebook post, 18 Mar 2026 | "we're now open Tuesdays from 5–10 PM" |
| TripAdvisor (search snippet) | Sun 13:00–02:00; Mon–Fri 16:00–02:00; Sat 13:00–02:00 |
| carta.menu / menuweb.menu | Tue–Fri 16:00–02:00; Sat–Sun 13:00–02:00 (Monday not listed) |
| EncuentreAbierto (set 19.06.2026) | Mon "Cerrado"; Tue–Fri 16:00–02:00; Sat–Sun 13:00–02:00 |
| MyMenuWeb | "abierto 6 días a la semana"; Mon 13:00–02:00; Wed–Sat 16:00–02:00; Sun 13:00–02:00 (Tuesday not listed) |
| Sunday lunch / quiz | Own weekly-events page: Sunday lunch 1–4.30pm, quiz 6–8pm. Flyer: Sunday lunch 1–5pm, quiz 6–8pm. Euro Weekly News (Jul 2025): Sunday lunch 1:00–4:30pm, quiz 6:00pm. |

→ Design team: **hours must be confirmed**; they clearly changed over time (Tuesday went from closed to open).

### Contact
| Field | Own site | Other sources (conflicts) |
|---|---|---|
| Address | "Campbell's Irish Bar & Restaurant, Calle Remedios S/N, Señorio de Roda, Roda, 30739, Murcia, Spain." | carta.menu/menuweb: "C. Remedios, 2, 30739 Roda". Euro Weekly News (2025, 2026) and the own-gallery flyer: "Avenida Marqués de Rozalejo, Senorio De Roda". (Street names differ between sources.) |
| Phone | "Tel: 0034 696096042 or 0034 968173687" | Euro Weekly News 2025 and 2026, and Facebook posts 2026: **"634 34 08 49"**. carta.menu lists both +34696096042 and +34634340849. The flyer gives 696096042 or 968173687. |
| Email | **campbellsrestaurant@gmail.com** (homepage, contact page, footer of most pages) | Euro Weekly News 18 Jul 2025: **campbellsrestaurant@yahoo.com**. Old directory spainmadesimple.com: **nataliemike28@gmail.com**. |
| Booking | Contact form "REserve a table or contact us" + phone | Facebook 2026: "For Bookings Please Call 634340849". Flyer: "Booking Advised". TripAdvisor: "Reservations". |
| Map | Google map embed on contact page (lat 37.771633, long -0.859549), labelled "Campbell's Bar & Restaurant" | |

### Social links
- **Facebook:** https://www.facebook.com/pages/Campbells-Restaurant-Bar-Roda/177811385590576 (icon on most pages). Weekly-events page also prints https://www.facebook.com/Campbells-Restaurant-Bar-Roda-177811385590576/ as plain text. Facebook page name: "Campbell's Restaurant & Bar, Roda." Page id used in post URLs: 100048414676444.
- **Instagram:** not found.
- **TikTok:** not found.
- **TripAdvisor:** https://www.tripadvisor.com/Restaurant_Review-g13362032-d2173174-Reviews-Campbell_s_Irish_Bar_Restaurant-Roda.html ("Someone from this business manages this listing.") Not linked from the own site.
- **Old WordPress.com site:** https://campbellsbarandrestaurantspain.wordpress.com/ (2016, abandoned).

### Conflicts between sources (summary)
1. **Phone:** 696 09 60 42 / 968 17 36 87 (own site, flyer) vs **634 34 08 49** (Euro Weekly News 2025 + 2026, Facebook 2026). The 634 number looks like the current booking number.
2. **Email:** gmail (own site) vs yahoo (Euro Weekly News 2025) vs nataliemike28@gmail (old directory).
3. **Address/street:** Calle Remedios vs Avenida Marqués de Rozalejo.
4. **Hours:** see the hours table. Tuesday is closed on the flyer but open per Facebook March 2026.
5. **Name variants:** "Campbell's Irish Bar & Restaurant" (site, TripAdvisor), "Campbell's Restaurant & Bar, Roda." (Facebook), "Campbell's Bar Restaurant" (aggregators), "Campbell's Bar & Restaurant" (Euro Weekly News). Building signs in the gallery photos read **"CAMPBELL'S Restaurant & Bar"** (restaurant front) and **"M. CAMPBELL'S Bar"** (bar front, dark wood).

---

