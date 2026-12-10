# DESIGN: La Terra Z (Cafetería · Restaurant), Barcelona

> Lead: batch H #5 · Pack: /workspace/gunafix-leads/research/la-terra-z-barcelona.md · Old site: https://laterra-z.com/ (WordPress 5.0, noindex, © 2017–2019)
> Language of the page: **Spanish (es-ES)**. Catalan: the old site only has a Google-Translate Catalan; do NOT ship machine Catalan. Show the "ES" label only, and list "CA" as a post-approval add-on if the owner supplies copy.
> This file is a build spec for the demo preview. Nothing here has been sent to the business. Nothing is published.

---

## 0. Pack digest, flags and decisions needed (read first)

| # | Flag | What the builder does |
|---|---|---|
| F1 | **Reviews are Google's English machine translation**, not the original Spanish/Catalan (pack addendum, Google Maps seen in a browser 7 Dec 2026). Rating 4.2★ from 147 Google reviews. | Copy them exactly as given in section 11. Add a small label on every card: "Reseña de Google · texto traducido por Google". Do not re-translate or edit. Ask the owner / pull originals before launch. |
| F2 | **Menú del día price conflict**: 10.80€ (own site) · 12,50€ (window poster in photo 02) · 13.50€ (Facebook intro, 2026). | Show 10.80€ (own site) with a preview-only chip "confirmar precio" (class .preview-chip, removed at launch). Same for the breakfast combo (4,5€ site vs 5,00€ poster). |
| F3 | **Hours conflict**: site 7–17h L–V; Instagram bio 8–17h; Google Maps 22:14 Mon showed "Opens 8:30 am Tue"; MyMenuWeb Tue–Sat 08:30–16:30. | Show the own-site hours (Lunes a Viernes 7–17h), preview-only chip "confirmar horario". Do NOT compute a live "Abierto ahora" badge until hours are confirmed. |
| F4 | **Status**: still trading (Google reviews ~1 month old, Instagram to 8 May 2026). | none |
| F5 | **Photo resolution is low** (most 450–650 px wide, 2018 shoot; Instagram 512–640 px). | Never upscale a photo more than 1.12×. Design around small prints (see section 6 and the "contact sheet" gallery). Ask owner for originals. |
| F6 | **Mislabelled files in the pack folder**: photos/10-stew-with-wine is actually the Caprese plate; photos/13-caprese-style is actually a bean/lentil stew; photos/14-instagram-…-longaniza is a text graphic ("LUNES A VIERNES DESAYUNOS MENÚ DIARIO"), not a photo (the real longaniza photo is la-terra-z-work/ig/ig_January132026.jpg). | Use the descriptions in section 6, not the file names. |
| F7 | **Stock images exist in the old site's media library** (stadium: barça.jpg, barça-1.jpg, futbol.jpg; wine toast: grupos.jpg, grupos-1.jpg; home4.jpg, home7.jpg, small-img1-3.jpg, menu-1col-1..4.jpg; contacto-e1546964021438.jpg unclear). | EXCLUDED. The football and groups sections use the business's own terrace photos instead. |
| F8 | No booking form, no TikTok/TripAdvisor/Google-review widget on the old site. | New site: phone + email only (no fake form). Optional "Escríbenos" = mailto link. |
| F9 | Legal entity on the old Aviso Legal: Naspedonia, S.L · CIF B67180463 · registered Beltrán i Rózpide 4, 08034 Barcelona. | Needed for legal footer pages (Aviso legal, Privacidad, Cookies). Rewrite the three legal pages as real pages; keep these facts. |

---

## 1. Concept and mood

**"El cuaderno del barrio" (the neighbourhood notebook).** La Terra Z is a no-fuss Les Corts café-restaurant: breakfast bocadillo and fresh orange juice from 07h, a homemade menú del día, grilled meats, a terrace with Wi-Fi, and Barça match days a step from the stadium. Its own brand already looks like a notebook: **light-grey grid paper, plum ink, lilac highlighter**, hand-drawn purple sandwich and wine-bottle drawings on the shopfront mural, a brush-script logo with a swash Z.

The demo is a **page of grid paper with a plum pen on it**: huge condensed type like a stamped headline, lilac sticky-tab labels, photos pinned as small prints, prices written in the margin. The 3D centrepiece is a **wall of white tiles** like the real mural wall of the shopfront: tiles flip over to show the day, from breakfast to the terrace.

Mood words: casual, warm, neighbourly, good value, playful (never fussy), "como en casa". Voice: short, direct Spanish, imperative and friendly ("Ven", "Llama", "Pásate"), taken from the business's own texts. No invented slogans: the only taglines allowed are the ones in section 10.

What it must NOT feel like: a luxury restaurant, a chain, a stock-photo template.

---

## 2. Palette (all values sampled from the business itself)

| Role | Name | Hex | Where it comes from |
|---|---|---|---|
| Primary | Plum | **#842C6C** | Site header/section backgrounds (CSS, per pack); carta PDF border sampled #842A6C / #7E1E66 (render of photos/20) |
| Primary dark | Aubergine | **#5A2A4E** | Darkest plum stroke in the Facebook profile logo (photos/18), used for text on lilac and deep footers |
| Highlight | Lilac | **#CD7DE3** | Background of the 2025–26 Instagram graphics (sampled #CD7DE3 / #CC78E4 from photos/14) |
| Paper | Grid paper | **#F4F4F4** (grid lines **#E1E1E1**) | Carta PDF render and the Instagram grid backgrounds (photos/20, photos/14) |
| Paper white | White | #FFFFFF | Shopfront sign, carta |
| Ink | Logo black | **#181818** | The logo PNG (photos/01) |
| Food accent 1 | Orange-juice amber | **#E49C30** | Orange juice in the breakfast photos (sampled from photos/08) |
| Food accent 2 | Tomato | **#DE2A18** | Tomatoes in the Caprese photo (sampled from photos/10) |

Usage ratio: grid paper 55%, plum 25%, ink 8%, lilac 8%, amber/tomato 4% (only for price flags, "bocadillo del día" stamp, star icons).
Contrast (checked): plum on grid paper ≈ 7.9:1 (OK for body); white on plum ≈ 8.6:1; ink on lilac ≈ 7:1; **lilac text on plum is only 3.2:1: use for ≥ 28px display text only**. Amber/tomato never carry text under 20px.
Section rhythm: paper → plum band → paper → lilac band → paper → aubergine footer. Dark-mode is not offered.
Grid-paper texture: CSS only. background-image: linear-gradient(#E1E1E1 1px, transparent 1px), linear-gradient(90deg, #E1E1E1 1px, transparent 1px); background-size: 32px 32px (laptop) / 24px (iPad) / 20px (phone); background-color #F4F4F4. On plum sections: same grid with rgba(255,255,255,.10) lines.

---

## 3. Typography (Google Fonts, free)

| Role | Font | Weights | Why |
|---|---|---|---|
| Display | **Anton** | 400 | Bold condensed caps like the Instagram graphics; tall stacked headlines |
| Body / UI | **Raleway** | 400, 500, 600, 700, 800 | The old site's own font, so the personality carries over |
| Script accent | **Kaushan Script** | 400 | Echoes the brush-script of the logo/carta headings. Only for 1–3 words per section, ≥ 28px, never body |

Load with display=swap and preconnect. Tabular figures for prices: Raleway font-variant-numeric: tabular-nums lining-nums (Raleway default numerals are old-style: force lining).

### Type scale per device
| Token | Laptop ≥1025 (1440 design) | iPad 768–1024 | Phone ≤767 (390 design) |
|---|---|---|---|
| H1 hero (Anton, caps) | clamp(120px, 13vw, 210px) / lh .86 / ls -0.01em | clamp(96px, 14vw, 150px) / .88 / -0.01em | 26vw = ~101px / .9 / 0 |
| H2 section | clamp(64px, 7.5vw, 120px) / .9 / 0 | 64–76px / .92 | 44px / .95 |
| H3 card/chapter | 40px / 1.05 | 32px / 1.05 | 26px / 1.1 |
| Script accent | 56–72px / 1 / 0 | 44–52px | 30–34px |
| Body | 18px / 1.6 / Raleway 500 | 17px / 1.6 | 16px / 1.55 |
| Lead paragraph | 24px / 1.4 / 500 | 21px / 1.45 | 18px / 1.45 |
| Menu item name | 17px / 1.3 / 700, caps ls .04em | 16px / 1.3 | 15px / 1.3 |
| Menu item description | 14px / 1.45 / 500 / #5D5D5D | 14px | 13.5px |
| Price | Anton 22px / 1 / ls .02em | 22px | 20px |
| Nav / label / chip | 12px / 1 / 700 / ls .2em / caps | 12px / ls .16em | 11px / ls .14em |
| Review text | 16px / 1.55 | 16px / 1.55 | 15px / 1.5 |
Rules: Anton always uppercase, never below 20px. Raleway numbers lining. Letter-spacing: display negative/zero, labels +0.2em. Max line length 62ch body, 16ch for H1 lines. Hyphenation off for Anton; lang="es" on html.

---

## 4. Spacing, grid, shape

- Base unit 8px. Scale: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 144 · 200.
- Section padding (top/bottom): laptop 144–200px, iPad 96–120px, phone 64–80px.
- Grid: **laptop** 12 columns, max-width 1320px, margin 60px, gutter 24px; **iPad** 8 columns, margin 40px, gutter 20px; **phone** 4 columns, margin 20px, gutter 12px.
- Radii: pills 999px; cards 4px (paper feel, not bubbly); photo prints 2px with 6px white border + soft shadow (0 10px 24px rgba(90,42,78,.22)); sticky-note labels 2px with a 3° rotation.
- Dividers: 2px plum rule or a dashed 2px #CD7DE3 rule (like a tear-off line) — never 1px grey.
- Shadows: only on pinned prints and floating preview; flat elsewhere.
- Touch targets ≥ 48px (phone and iPad); focus ring: 3px solid #CD7DE3 + 2px offset ink.

---

## 5. Components

**Nav (laptop):** fixed, 72px, transparent over hero; after 80px scroll → grid-paper background with 2px plum bottom rule. Left: logo PNG (white version over plum, black over paper) 160px wide. Centre: the 8 anchors of the old site, in this order: Inicio, Desayunos, Comidas, Grupos, Fútbol, Galería, Localización, Contacto (12px, caps, ls .2em; active link gets a 6px lilac highlighter bar under it). Right: pill "LLAMAR" (plum, 44px, tel:+34934902044) + Instagram and Facebook icon buttons 40px.
**Nav (iPad):** 64px bar: logo (140px) · pill "LLAMAR" · hamburger 48px. Drawer from right, 60vw (max 480px), plum, Anton 40px links, lilac numbering 01–08, close on link tap.
**Nav (phone):** 56px top bar: logo (120px) + hamburger. Full-screen plum sheet, Anton 12vw links stacked, IG/FB and phone at the bottom. **Sticky bottom action bar** 64px (safe-area aware): [LLAMAR] [CÓMO LLEGAR] [CARTA] equal thirds; plum / lilac / paper with ink text; hides while the menu sheet is open.

**Buttons:** pill, 48px high (phone 52px), padding 0 28px, Raleway 800 12px ls .18em caps. Solid plum + white text; outline 2px plum; lilac solid + ink text. Hover (laptop): fill wipes in from the left (clip-path, 320ms, expo.out) and the arrow nudges 4px. Tap (touch): :active scale .97 + fill; no hover-only affordances anywhere.
**Chips / sticky-note labels:** lilac #CD7DE3 rectangle, ink text 11px caps, rotate(-3deg), 2px radius, tape-style 1px darker top edge.
**Preview chips:** 11px caps outlined amber ("confirmar precio"), only in preview builds (class .preview-chip, a build flag removes them).

**Menu rows ("renglones de cuaderno"):** one row = name (left) · dotted leader (2px dots, lilac) · price (right, Anton 22px plum). Description under the name (14px grey). Row min-height 56px, padding 12px 0, hairline bottom 1px #E1E1E1. Variants (A) price right, (B) two-price rows (Alhambra COPA / CAÑA 2,5€ / 1,8€: show two small price tags "COPA 2,5€ · CAÑA 1,8€"), (C) no-price rows (menú del día lists). Rows with a real photo get a small camera dot; laptop hover: a 200×150 print follows the cursor (see "cursor-reactive menu" in section 8); touch: tap the row to expand a 100%-width thumbnail under it (accordion, 250ms).
**Menú del día "ticket":** 520px wide laptop (full-width phone), paper white, 2px plum border, perforated left edge (radial-gradient holes), header "COMIDAS · MENÚ DEL DÍA" Anton, big price 10.80€ (Anton 96px laptop / 72px phone), the line "Ejemplo de menú, cambia según producto de mercado." in italics, two lists (PRIMEROS / SEGUNDOS) with items separated by lilac dashes, and a footer strip "Pan, bebida y postre o café". Stamp "COMIDA CASERA" rotated -8deg in tomato outline.
**Review cards ("post-it"):** 4px radius, laptop 3-col masonry 360px wide; background lilac for 4–5★, paper white with a 2px plum border for ≤ 2★ (no hiding or de-emphasising low reviews: same size and type). Contents: stars (amber, 16px), reviewer name (Raleway 800), "Local Guide" badge only where the pack says so, relative date as given ("a month ago"), text, small source label. Slight random rotation ±1.2° (0 on reduced motion).
**Hours block ("horario"):** a small timetable card: rows "Lunes a Viernes · 7–17h", "Desayunos · 07h–13h", "Menú del día · mediodía" (no time given on old site: do not invent), "Sábados de partido del Barça · apertura especial (ver Instagram)". Preview chip on the hours. Phone: accordion collapsed to "Hoy"/L–V line.
**Contact card:** address (Sabino de Arana, 54 · 08028 Barcelona), phone as tel: link, email as mailto: link, buttons LLAMAR / CÓMO LLEGAR (maps link) / ESCRÍBENOS (mailto).
**Footer:** aubergine #5A2A4E, grid at 8% white; giant outlined "LA TERRA Z" Anton (clamp 80px–18vw), address, phone, email, hours, IG/FB, legal links (Aviso legal · Política de privacidad · Política de cookies), "© 2026 La Terra Z". Preview line: "Propuesta de rediseño · no es la web oficial".
**Lightbox:** dark aubergine 92% overlay, image max 92vw/88vh, arrows + swipe, Esc, focus trap, caption. Used for gallery and the carta render.
**Cursor (laptop, fine pointer only):** 12px plum dot, grows to 72px lilac disc with "VER" over photos/rows; hidden on touch.

---

## 6. Photo plan (real photos of the business only)

Policy: only photos from La Terra Z's own site, Instagram and Facebook (all listed in the pack or in la-terra-z-work). **No AI, no stock, no illustrations.** Their purple wall drawings appear only as part of real photos of the real walls, and in their own carta/profile art. Google Maps photos could not be obtained (consent wall): that is a gap, not filled.
Paths: P = /workspace/gunafix-leads/research/la-terra-z-barcelona-photos/ · W = /workspace/gunafix-leads/research/la-terra-z-work/ . Copy the used files into the demo's assets/ folder (never hot-link). Convert to AVIF/WebP at native size (no upscaling in the file; CSS may scale at most 1.12×).

### 6.1 Usable photos
| ID | File | Native | What it shows | Where it goes | Crop / treatment | Max display width |
|---|---|---|---|---|---|---|
| LT-A | W/site/Foto-28-11-18-12-37-12.jpg | 1024×768 | Close-up of the sandwich mural on the shopfront wall, with the La Terra Z sign on it | **Hero state of the 3D wall** (chapter 0), footer band | none; 4:3 | 900px |
| LT-B | W/site/Foto-28-11-18-12-34-58.jpg | 1024×768 | Best exterior of the 2018 glass-enclosed terrace and sign | Wall chapter 5 "Terraza"; Localización | 4:3 | 900px |
| LT-C | P/03-exterior-terrace-sign-site.jpg | 1024×662 | Exterior with sign "CAFETERIA · La Terra Z · RESTAURANT", white chairs | Grupos section, Open Graph (crop 1024×537) | 3:2 | 900px |
| LT-D | P/02-exterior-terrace-facebook.jpg | 720×960 | Newest exterior: open terrace on green turf, purple murals, window posters | Localización portrait card | 3:4 portrait; a 3°-rotated paper tag "Sabino de Arana 54" is placed over the window-poster area (x 55–62%, y 56–68%) because the poster shows old prices (12,50€ / 5,00€) | 460px |
| LT-E | W/site/Foto-28-11-18-12-35-31.jpg · 12-38-11.jpg · 12-39-05.jpg | 650×867 each | Portrait views of the exterior/mural wall | Gallery (tall tiles) | 3:4 | 440px |
| LT-F | P/05-interior-dining-room-2018-site.jpg | 504×378 | Dining room, dark wood chairs, windows | Gallery; Comidas side print | 4:3 | 504px (never larger) |
| LT-G | P/06-interior-mural-wall-2018-site.jpg | 504×378 | Interior wall with the purple food mural | Gallery | 4:3 | 504px |
| LT-H | W/site/Foto-28-11-18-13-20-49.jpg | 650×488 | Bocadillo, coffee and orange juice (best breakfast frame) | **Wall chapter 1 "Desayuno"**; Desayunos hero print; hover preview for rows "Bocadillo + Café + Zumo natural" | 4:3 | 650px |
| LT-I | P/07-breakfast-bocadillo-coffee-juice-2018-site.jpg | 450×600 | Breakfast with bocadillo, coffee, juice, newspaper | Desayunos strip (portrait) | 3:4 | 450px |
| LT-J | P/08-breakfast-croissant-coffee-juice-2018-site.jpg | 450×600 | Croissant, coffee, juice, newspaper | Hover preview rows "Café + croissant" | 3:4 | 450px |
| LT-K | P/09-bocadillo-closeup-2018-site.jpg | 450×338 | Bocadillo close-up with juice | Desayunos strip | 4:3 | 450px |
| LT-L | W/site/Foto-28-11-18-13-09-05.jpg · 13-12-06.jpg · 13-13-32.jpg · 13-00-17.jpg · 13-06-10.jpg | 450×529 / 554 / 563 / 600 / 338 | More breakfast table shots | Gallery only (use at most 3) | native ratio | 450px |
| LT-M | W/ig/ig_April262026.jpg | 480×640 | "Bocadillo del día" (Instagram 26 Apr 2026, caption "Vegetal de pavo") | Desayunos "Bocadillo del día" sticky-note feature; hover preview for bocadillo rows | 3:4 | 380px |
| LT-N | W/ig/ig_September172025.jpg | 512×640 | Bocadillo + juice + coffee on wooden table with the plate logo | Spare breakfast print | 4:5 | 420px |
| LT-O | P/11-lasagna-cannelloni-2018-site.jpg | 650×488 | Baked pasta dish with wine and beer | **Wall chapter 2 "Menú del día"**; Comidas ticket side print | 4:3 | 650px |
| LT-P | P/15-instagram-2025-11-21-canelones-postres.jpg | 640×640 | Canelones in a black pan, beer (Instagram 21 Nov 2025). Pack calls it "canelones + postres"; it shows the canelones | Hover preview for "Canelones de carne" row; Comidas feature | square | 520px |
| LT-Q | P/10-stew-with-wine-2018-site.jpg (**actually the Caprese plate**) | 650×488 | Tomato, mozzarella, pesto, olives, glass of wine | Hover preview for "Ensalada Caprese" | 4:3 | 650px |
| LT-R | P/13-caprese-style-plate-2018-site.jpg (**actually a bean/lentil stew** in a bowl) | 650×488 | Home-style stew with wine | Comidas gallery; caption only "Cocina casera" | 4:3 | 650px |
| LT-S | P/12-grilled-chicken-potatoes-2018-site.jpg | 650×488 | Grilled chicken breast, chips and tomato | Comidas gallery; wall chapter 3 alternate | 4:3 | 650px |
| LT-T | W/ig/ig_January132026.jpg | 528×640 | Longaniza a la brasa with potatoes and a beer (Instagram, January 2026) | **Wall chapter 3 "A la brasa"** | crop 4:3 centred on the plate (y 40–90%) | 528px |
| LT-U | W/ig/ig_October202025.jpg | 640×640 | Two homemade flan-type desserts with caramel (Instagram 20 Oct 2025) | **Wall chapter 4 "Postre"** | square → 4:3 crop y 15–85% | 640px |
| LT-V | P/16-instagram-2026-04-22-sant-jordi-terrace.jpg | 640×640 | Terrace with striped awning and mural, Sant Jordi | Gallery (seasonal) | crop x ≥ 30% to remove the printed "Feliç Sant Jordi" text; ~448×640 | 440px |
| LT-W | P/17-instagram-2025-12-24-terrace-christmas.jpg | 512×640 | Terrace with patio heater, mural | Gallery (seasonal) | crop y ≤ 82% to remove the "FELIZ NAVIDAD" overlay; 512×525 | 480px |
| LT-X | P/20-carta-menu-pdf-rendered.png (from P/19-carta PDF) | 2777×3804 | The printed carta (grid paper, plum border, purple line drawings) | Carta viewer + lightbox; "Descargar carta (PDF 2019)" link | none | full |
| LT-Y | P/01-logo-la-terra-z-site.png and W/logo_big.png | 218×82 / 654×246 | Brush-script logo, black. logo_big.png looks like a soft 3× enlargement | Nav, hero tag, footer | Black on paper; invert to white on plum. **Ask the owner for the vector**; as a stop-gap run potrace on logo_big.png into an SVG for crisp sizes | nav 160px, footer 320px |
| LT-Z | P/18-facebook-profile-logo-purple.jpg (148×148) | 148×148 | Logo in a purple frame with purple line drawings | Favicon / touch icon source only (≤ 64px) | none | 64px |

### 6.2 Reference only (do not place on the page)
- P/04-collage-exterior-breakfast-interior-site.jpg (collage of other photos), P/22-logo-variant-yellow-frame-site-upload.png (older yellow-frame logo, outdated), P/google-maps-reviews-screenshot.png (screenshot), P/14-instagram-2026-01-09-longaniza-brasa.jpg (it is a text graphic: use only as colour/tone reference), W/ig/ graphics (Nov 2025, Dec 2025, Jan 2026, May 2026 posts: text cards, some with FC Barcelona / Real Madrid / Osasuna crests, which are third-party marks: do not reuse), P/21-instagram-profile-picture.jpg (150px duplicate of 18).

### 6.3 Excluded (stock or third-party): never use
W/site/barça.jpg, barça-1.jpg, futbol.jpg (stadiums), grupos.jpg, grupos-1.jpg (wine toast), home4.jpg (busy café, not theirs), home7.jpg, small-img1/2/3.jpg, menu-1col-1..4.jpg (food stock bowls), contacto-e1546964021438.jpg (unclear provenance: **flag; do not use**), laterra.jpg/laterraz.jpg (same collage as P/04), W/sections_bg.jpg (the old template backdrop).

### 6.4 Shortage handling (honest design)
- Real, usable food and venue photos: about 25, but all small (≤ 650px, many 450px). **No image is allowed full-bleed on laptop.** Photos live as prints (polaroid-like, 6px white border) at ≤ native width, grouped on grid paper, or inside the tile wall (where each tile only shows a slice, which hides softness).
- Hero is typographic + the tile wall; no full-bleed photo hero.
- No photo of the owners/staff, no photo of the football screen, no night view: do not suggest them. Football section is told with type, a terrace print and the club-neutral line "¡Ven a ver los partidos del Barça a La Terra Z!".
- Request from owner: original camera files from the 28-11-18 shoot and the Instagram originals; a photo of the TV area for matches; the current terrace in good light.

---

## 7. 3D centrepiece: "La Pared de Azulejos" (tile-flip wall)

**Idea:** the shopfront mural is a wall of white square tiles with purple drawings. Rebuild that wall as 3D: **an 8 × 6 grid of tile-prisms (48 tiles, 6 × 4 = 24 on phone)**. Each tile is a 4-sided bar that rotates around its horizontal axis, so one tile shows face 0 (a blank white glossy tile with grout) and the other three faces show **slices of the real photos**. Scroll flips the wall, row by row, from one photograph to the next, from the mural at the top of the page (LT-A) through breakfast (LT-H), the menú (LT-O), the grill (LT-T), dessert (LT-U) to the terrace (LT-B). It is different from every earlier demo (fan, fold, cube, ring, coverflow, sign, flip-card): this is a many-part mosaic that flips in a travelling wave.

### 7.1 Construction (CSS 3D, no WebGL needed)
- Container .wall: width laptop min(46vw, 720px), iPad portrait min(78vw, 600px), phone calc(100vw - 40px) max 360px; aspect-ratio 4/3 (phone 3/2 with 6×4 grid); perspective 1400px (phone 1000px); perspective-origin 50% 45%; transform-style preserve-3d; slight resting tilt rotateX(4deg) rotateY(-8deg) (phone 0).
- Each .tile: absolute cell size = wall/8 × wall/6 (square when the wall is 4:3). transform-style preserve-3d; transform: translateZ(-t/2) rotateX(angle); t = tile depth = tile height (a square prism).
- 4 faces .face (backface-visibility hidden): face k = rotateX(k × 90deg) translateZ(tileHeight/2). Face 0 = white tile: background #FFFFFF with inset 1px #E1E1E1 grout, and a soft diagonal gloss (linear-gradient(135deg, rgba(255,255,255,.9), rgba(0,0,0,.04))); faces 1–3 = photo slices: background-image: url(photo); background-size: (cols × 100%) (rows × 100%); background-position: col/(cols-1) × 100% row/(rows-1) × 100%. A 1px inner border rgba(90,42,78,.12) on all faces keeps the grout visible.
- A 2px plum tile border is NOT used (grout only) so the photo reads as a continuous picture.
- A static underlay (same photo) sits 1px behind the wall at opacity 0 for the no-JS / reduced-motion fallback.
- Face assignment: faces hold the chapters in a ring. When a tile rotates away from a face, the JS swaps that hidden face's image for the chapter two steps ahead (so only the 4 largest images are decoded at once; the rest are preloaded with fetchpriority=low).
- Light: each tile has a ::after overlay whose opacity = |sin(angle)| × 0.35 (a dark shade while mid-flip) so the wave catches light; no filters, no box-shadow on tiles (cost).
- Budget: 48 tiles × 4 faces = 192 composited layers max on laptop; will-change: transform only while animating (set/removed by GSAP onStart/onComplete). Phone 24 tiles. Cap devicePixelRatio images by srcset.

### 7.2 Scroll behaviour (the pinned section)
- Hero: wall sits at the right, tiles at angle 0 showing **face 0 with chapter 0 (LT-A mural) already flipped on 6 random tiles** (an invitation), then on page load 400ms after the curtain the wall flips fully to LT-A in a diagonal wave (stagger from top-left, .028s per tile, 0.9s each, ease "power3.inOut").
- Pin: ScrollTrigger pins the "Un día en La Terra Z" section (wall centred; text column left on laptop) for 5 chapters × 90vh (phone 5 × 70vh), scrub 0.6.
- Chapter k progress p: tile (row r, col c) rotates from (k-1)·90° to k·90° with delay = (c + r)/(cols + rows) × 0.6 of the chapter, so a diagonal wave sweeps top-left to bottom-right. Chapter captions (see 7.5) change at 40% of each chapter via a masked split-text swap. A small lilac sticky-note shows the time marker ("07h", "mediodía", "brasa", "postre", "terraza": from the site's own words only).
- Between chapters, the whole wall nudges rotateY ±6° (a breath) and its resting tilt eases to 0 by chapter 5.
- Exit: the wall un-pins and its tiles drop 3% in z with a 12px translateY stagger, scaling to .96, as the Desayunos section scrolls in.

### 7.3 Pointer (laptop and iPad landscape with fine pointer)
- Tiles within 160px of the cursor tilt: rotateY toward the cursor up to ±14° and translateZ +24px with a 0.35s ease (GSAP quickTo per tile, only for tiles inside the radius → ≤ 12 active tiles).
- The whole wall adds rotateX/rotateY ±5° from the cursor position (quickTo, 0.8s).
- Cursor shows the lilac "VER" disc; click (or Enter) on the wall opens the current chapter's photo in the lightbox.

### 7.4 Idle behaviour
- Every 5s a "wink": one random row flips 90° and back (1.2s) revealing a slice of the next photo; a soft light sweep (a 60° gradient moving across the tiles' gloss, 6s loop).
- Pauses when the tab is hidden or the wall is out of view (IntersectionObserver).

### 7.5 Chapter copy (only from the old site / their Instagram; all in Spanish)
| k | Photo | Time marker | Headline | Copy (verbatim source) |
|---|---|---|---|---|
| 0 | LT-A mural | "Cafetería & Restaurante" | COMIDA CASERA, COMO EN CASA. | "Comida casera a buen precio. Desayunos de calidad. Como en casa." (old site) |
| 1 | LT-H | 07h–13h | DESAYUNOS | "Zumo recién exprimido 100% natural, bocadillos recién hechos con embutidos de primera, ¡y bollería fresca!" (old site) |
| 2 | LT-O | Mediodía | MENÚ DEL DÍA | "Comida casera preparada diariamente, ¡comerás como en casa!" + price 10.80€ (+chip) |
| 3 | LT-T | A la brasa | A LA BRASA | Primer: "Butifarra a la brasa – Entraña a la brasa – Pollo al carbón – Cordero a la brasa – Bistec de ternera a la brasa – Lomo a la brasa" (menú segundos, old site); photo credit "Longaniza a la brasa · Instagram" |
| 4 | LT-U | Postre | POSTRE | "Pan, bebida y postre o café" (old site); tag "Postres caseros" is allowed because Instagram calls them so (pack 7) |
| 5 | LT-B | Terraza | TERRAZA Y WIFI | "TERRAZA Y WIFI" (old site) |

### 7.6 Responsive behaviour of the centrepiece
- **Laptop:** 8×6, wall right of its copy (copy col 1–5, wall col 6–12), full pointer behaviour, pin 5 × 90vh.
- **iPad portrait:** 8×6, wall centred on top (min(78vw, 600px)), caption block under it (pinned wall top 12vh, caption bottom), no pointer tilt; tap the wall = next chapter (plays the same wave), tap the sticky-note to go back. Pin 5 × 80vh.
- **iPad landscape 1180×820 (coarse pointer, ≥1025px):** laptop grid, but pointer tilt replaced by touch-drag tilt (touchmove on the wall tilts ±8°), pin heights use svh and the wall max height 62svh.
- **Phone:** 6×4 tiles, 3:2, width 100vw - 40px, pinned at the top 64px under the bar with the caption card below (white card with 2px plum border); scrub pin 5 × 70svh; swipe sideways on the wall = previous/next chapter; reduced stagger (.05s). Tile faces use ≤ 450px images.

### 7.7 Reduced-motion and fallback
- prefers-reduced-motion or no CSS 3D: no pin, no flipping. The wall becomes a **2 × 3 static "contact sheet"** of the six chapter photos as prints on grid paper, each with its caption; the hero shows LT-A as one print. Idle, pointer and scroll effects off.
- If a photo fails to load, the tile shows face 0 (white tile) so the wall is never broken.

---

## 8. Motion system

- **Lenis** smooth scroll (https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js, defer): lerp 0.09, wheelMultiplier 1, smoothWheel true on desktop; **syncTouch false** (native momentum on iPad and phone for 60fps); anchor links call lenis.scrollTo(target, {offset: -72, duration: 1.4}). Wire lenis.on("scroll", ScrollTrigger.update) and gsap.ticker.add(t => lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0).
- **GSAP 3.12 + ScrollTrigger** (cdn.jsdelivr.net/npm/gsap@3.12.5, defer) and **SplitType** 0.3.4 (unpkg.com/split-type@0.3.4).
- **Headline reveal:** SplitType chars/words in an overflow-hidden mask; yPercent 110 → 0, stagger .03 (chars) / .08 (words), 1.1s, ease "expo.out"; triggered at "top 85%". H1 plays once after the curtain.
- **Curtain / wipe:** on first load an 8×6 grid of plum tiles (echoing the wall) covers the viewport and flips away in a diagonal wave (total 1.0s); stored in sessionStorage so it plays once per visit. Anchor navigation uses a quick 0.45s lilac band wipe (left→right) over the destination heading, not a full-page curtain.
- **Image reveals:** prints slide up 40px with a 2° rotation to their resting angle (±1.5°), opacity 0→1, 0.9s, stagger .1; a clip-path inset(100% 0 0 0) → inset(0) variant for large prints.
- **Parallax:** background grid translates at 0.15× scroll; prints at ±(0.05–0.12)× depending on their data-depth; limited to laptop and iPad; none on phone.
- **Pinned section:** the wall (section 7). A second small pin: the menú-del-día ticket "builds itself": its header, primeros, segundos and "Pan, bebida y postre o café" lines appear one by one as you scroll 120vh (laptop), tap-through free scroll on phone (no pin).
- **Marquee:** giant outlined Anton text (stroke 2px plum, transparent fill; laptop 12vw / phone 18vw): "DESAYUNOS ✦ MENÚ DEL DÍA ✦ BOCADILLOS ✦ TAPAS ✦ TERRAZA ✦ FÚTBOL ✦" scrolling left at 60s per loop, direction reverses with scroll velocity (gsap.utils.clamp). Sits behind the hero wall (z -1) and again above the footer.
- **Cursor-reactive menu (laptop):** hovering a menu row shows a 200×150 print following the cursor (quickTo x/y, 0.25s) with the row's photo (only rows with a real photo); leaving fades it. iPad/phone: tap-to-expand thumbnail under the row.
- **Floating idle:** the hero sticky-note labels and the "bocadillo del día" stamp drift 6px up/down (sine, 5–7s, desynchronised).
- **Reduced motion (prefers-reduced-motion: reduce):** Lenis off (native scroll); no curtain; no pin; no split-text (text visible immediately); marquee static (one line, no animation); prints appear without slide; hover previews are replaced by static thumbnails; the wall becomes the contact sheet (7.7). CSS transitions limited to colour/opacity ≤ 150ms.
- **Performance budget:** LCP element = hero H1 (text) < 1.8s on 4G; total JS < 150KB gz (libs from CDN, defer); images AVIF/WebP, lazy below fold; fonts subset (latin + latin-ext) with swap; CLS < 0.02 (reserve aspect-ratio boxes); keep ≥ 55fps on iPhone 12 / iPad 9: ≤ 24 3D tiles on phone, no backdrop-filter, no blur filters.

---

## 9. Layout per device

Breakpoints (by width, plus input): **Laptop ≥1025px** (design 1440×900). **iPad 768–1024px** (820×1180 portrait; 1024×768 landscape). **iPad landscape 1180×820** is ≥1025px and therefore uses the laptop grid **with touch rules** (@media (pointer: coarse): no cursor effects, bigger tap targets, svh pins). **Phone ≤767px** (390×844).

### 9.1 Laptop (≥1025px, 1440×900)
- **Nav:** 72px bar, 8 links inline, LLAMAR pill, social icons.
- **Hero (100svh):** 12-col grid. Left cols 1–7: stack "COMIDA / CASERA, / COMO EN / CASA." in Anton 13vw (4 lines, outline on "COMO EN CASA" in plum stroke, the rest solid plum; one word "CASA" in Kaushan Script lilac 9vw rotated -4°), under it a 24px lead ("Cafetería & Restaurante · Sabino de Arana 54, Barcelona"), pills [LLAMAR] [VER LA CARTA], sticky-note "TERRAZA Y WIFI". Right cols 7–12: the tile wall 720px wide overlapping the grid, floating logo tag. Bottom: marquee. A lilac 140px circle badge "L–V 7–17h" (preview chip) rotating slowly (60s) top-right of the wall.
- **Pinned wall section:** copy column 1–4 (chapter headline Anton 120px + 18px copy + sticky note), wall cols 5–12.
- **Desayunos:** two-column: left sticky title "DESAYUNOS" + the lines "De 07h a 13h" + LT-H print rotated -2° + LT-M "Bocadillo del día" sticky feature; right: the 10 combo rows in a notebook card (rows 64px).
- **Comidas:** menu-del-día ticket (cols 1–6) + two prints (LT-O, LT-P) staggered (cols 8–12) with hover captions; below: full-bleed marquee.
- **Carta:** "notebook spread": two pages side by side (each ~620px) with a spine shadow; left index tabs (Bebidas, Tapas frías, Tapas calientes, Bocadillos fríos, Bocadillos calientes, Extras) sticky as lilac side tabs; hover rows → photo follows cursor; top-right buttons "VER LA CARTA ORIGINAL" (lightbox LT-X) and "DESCARGAR CARTA" (PDF).
- **Grupos:** plum band, full width: left H2 "EVENTOS A MEDIDA PARA GRUPOS", copy, "a partir de 22€ por persona", pill LLAMAR; right LT-C print + LT-W (terrace).
- **Fútbol:** lilac band: H2 "¡VEN A VER LOS PARTIDOS DEL BARÇA!" over two lines, copy, IG note, a terrace print LT-V. No stadium image.
- **Galería:** "contact sheet" 4-column masonry, prints with varied rotation (±2°), 12–14 tiles, hover lifts (translateZ + shadow), click opens the lightbox.
- **Reseñas:** score block ("4,2 ★ · 147 reseñas en Google") sticky left (cols 1–3) + 3-col masonry of 8 post-its (cols 4–12).
- **Localización/Contacto:** left LT-D print + map card (OpenStreetMap embed, 420px, greyscale + plum overlay; link "Cómo llegar" opens Google Maps place URL from the pack), right: hours block, contact card.
- **Footer:** giant outlined name, 4 columns.

### 9.2 iPad (768–1024px; 820×1180 portrait, 1024×768 landscape)
- **Nav:** 64px; logo, LLAMAR pill, hamburger → right drawer (60vw).
- **Hero (portrait):** stacked. H1 in 3 lines "COMIDA CASERA / COMO EN / CASA." at 14vw, lead, pills in a row. The wall (600px) centred beneath, overlapping the H1's last line by 40px (type in front for "CASA"). Marquee under it. Landscape 1024×768: two columns 55/45, H1 11vw.
- **Pinned wall:** wall on top (62svh), caption card below, chapter swap by scroll; tap wall = next.
- **Desayunos:** one column; title row with print to the right (3:2 split); rows in a card with 2-column row layout (name/price) 60px.
- **Comidas:** ticket full width (max 640px) centred with two prints overlapping its sides at the corners.
- **Carta:** single notebook page, chips-tabs sticky under the nav (horizontal chips); rows in 2 columns when ≥ 820px; no cursor preview: tap row → inline thumbnail.
- **Grupos/Fútbol:** stacked bands, each with a print rotated 2°.
- **Galería:** 3 columns masonry; lightbox with swipe.
- **Reseñas:** score block on top, 2-column masonry.
- **Localización:** map card full width (320px high) + hours/contact cards in two columns.
- **Footer:** 2 columns.
- Hover patterns → taps: preview thumbnails open on tap; the cursor disc is removed; buttons show :active state.

### 9.3 Phone (≤767px, 390×844)
- **Nav:** 56px bar + full-screen plum sheet; sticky bottom action bar (LLAMAR · CÓMO LLEGAR · CARTA).
- **Hero (100svh minus bars):** H1 stacked 5 lines "COMIDA / CASERA, / COMO / EN / CASA." at 26vw (~101px), "CASA" is script lilac; lead 18px; two full-width pills (52px); wall (6×4) below, 100vw-40px; marquee at 18vw behind.
- **Pinned wall:** wall at top, caption card below; chapters via scroll or horizontal swipe; sticky-note time marker above caption.
- **Desayunos:** vertical, title, LT-H print full width, rows as 56px tap rows (name left, price right, dotted leader) with description collapsed under tap.
- **Comidas:** the ticket full width; the "builds itself" animation replaced by simple staggered reveals (no pin).
- **Carta:** category chips (horizontal scroll, snap) sticky below the bar; each category is an accordion (open first one); "Ver la carta original" opens LT-X in the lightbox with pinch zoom; PDF link.
- **Grupos / Fútbol:** one column; terrace print above the text.
- **Galería:** 2-column masonry then a "ver más" button; lightbox swipe.
- **Reseñas:** horizontal swipe carousel, cards 82vw, snap-center, dots; score block above.
- **Localización:** map card 280px tall, LT-D print, hours accordion, big tel button.
- **Footer:** single column; bottom padding 80px for the action bar.
- No parallax, no custom cursor, no marquee reverse-on-velocity, curtain shortened to 0.6s.

---

## 10. Content inventory (all from the old site and the pack; original language: Spanish)

Missing in the pack, do not invent: wine list, Google rating before 7 Dec (now 4.2★/147), TripAdvisor, TikTok, menu prices after 2019, opening time for the menú del día, any staff or owner name, any award, any booking system, a job/careers page (none exists on the old site).

### 10.1 Sections and where each fact goes
| Section | Content |
|---|---|
| Header / nav | Logo; links Inicio, Desayunos, Comidas, Grupos, Futbol (use "Fútbol" with accent: the old site's "Futbol" is a typo), Galería La Terra Z, Localización, Contacto; Facebook https://www.facebook.com/laterrazbcn/ ; Instagram https://www.instagram.com/laterra_z/ ; LLAMAR (tel); language switch (ES only, see top) |
| Hero | "Cafetería & Restaurante" · "Restaurante y Bar" · "Comida casera a buen precio. Desayunos de calidad. Como en casa." · "Para disfrutar de buena cocina casera y desayunos de toda la vida a la carta." · "TERRAZA Y WIFI" · buttons LLAMAR / CONTACTO · address, phone, email, hours block |
| Desayunos | Menú Desayunos + 10 combos (10.2) |
| Comidas | Menú del día (10.2) + DESCARGAR CARTA |
| Carta | Full carta (10.3) |
| Grupos | Groups text (10.2) |
| Fútbol | Football text + Instagram note (10.2) |
| Galería | Photos (section 6) |
| Reseñas | Section 11 |
| Localización / Contacto | Address, phone, email, hours, map, booking method (phone/email), legal entity in footer |
| Footer | © 2026; Aviso legal, Política de privacidad, Política de cookies; "Esta web ha sido creada por La Terra Z (Naspedonia, S.L)" is a legal sentence from the old Aviso Legal: keep the entity name and CIF only in the legal page |

### 10.2–10.7 Verbatim content from the research pack (copy exactly; the pack text below is the source of truth)

Reference map: wherever this file says **10.2** it means the pack blocks below titled *Story / about text*, *COMIDAS - MENÚ DEL DÍA*, *MENÚ DESAYUNOS*, *Groups / events* and *Football*; **10.3** means *Full carta*; contact, hours, booking and social blocks are the other headings. Typos in the original ("Sabino de arana", "Futbol mas importantes") are shown as written; correct them on the new page only where section 12 says so.

### Contact details (homepage, header block and footer)
- **Address:** "Dirección: Sabino de arana, 54, Barcelona". The footer writes "Sabino de arana, 54". MyMenuWeb gives "Carrer de Sabino Arana, 54, Les Corts, 08028 Barcelona".
- **Phone:** +34 934 90 20 44. The contact section writes "934 902 044". The call link is `tel://934902044`.
- **Email:** 54Chiringuito@gmail.com (matches the lead).
- **Legal entity:** the Aviso Legal says "Esta web ha sido creada por La Terra Z (Naspedonia, S.L)" and gives "CIF de la sociedad: B67180463" and "Domicilio de la sociedad: Beltrán i Rózpide, 4, 08034 BARCELONA" (registered address).

### Opening hours (sources conflict)
| Source | Hours |
|---|---|
| Own website (header, contact, footer) | "de lunes a viernes de 7h a 17h" / "Lunes a Viernes: 7-17h" |
| Instagram bio | "Abierto de L a V de 8 a 17h" |
| MyMenuWeb listing | Tue–Sat 08:30–16:30 (Monday missing, Saturday listed) |
| Instagram post, 11 Dec 2025 | "Este sábado 13 abrimos a las 13:00h MOTIVO: Barça – Osasuna … A un paso del campo". So they sometimes open on match-day Saturdays. |
| Facebook | Dine-in · Outdoor seating, Price Range · $ |

Breakfast menu window on the site: "De 07h a 13h".

### Story / about text (homepage, verbatim)
- "Cafetería & Restaurante"
- "Restaurante y Bar. Comida casera a buen precio. Desayunos de calidad. Como en casa. Para disfrutar de buena cocina casera y desayunos de toda la vida a la carta."
- "TERRAZA Y WIFI"
- Facebook intro: "Bar Restaurante de comida casera. Desayunos hechos al momento y menú de mediodía con buenísima relación calidad precio por solo 13.50€ con todo incluido."
- Instagram bio: "Cafetería Restaurante / Menú casero 🍽️ / Desayunos de calidad ☕️"

### COMIDAS - MENÚ DEL DÍA (homepage, verbatim)
> Comida casera preparada diariamente, ¡comerás como en casa!
> **10.80€**
> *Ejemplo de menú, cambia según producto de mercado.*
> **PRIMEROS:** Fideuá – Cogollos con atún – Ensalada Caprese – Esqueixada de bacalao – Berenjena a la parmesana – Canelones de carne – Parrillada de verduras – Macarrones a la boloñesa
> **SEGUNDOS:** Butifarra a la brasa – Entraña a la brasa – Pollo al carbón – Cordero a la brasa – Bistec de ternera a la brasa – Lomo a la brasa – Salmón a la plancha – Sepia a la plancha
> Pan, bebida y postre o café

**Menú del día price conflicts:**
| Source | Price |
|---|---|
| Own website | 10.80€ |
| Window poster in a Facebook exterior photo (undated) | 12,50€ |
| Facebook intro text | 13.50€ |

### MENÚ DESAYUNOS (homepage, verbatim)
> Disfruta de nuestros menús desayuno, ¡preparados al momento!
> Zumo recién exprimido 100% natural, bocadillos recién hechos con embutidos de primera, ¡y bollería fresca!
> De 07h a 13h
- Mini bocadillo + Café + Zumo natural 3,1€
- Medio bocadillo + Café + Zumo natural 3,7€
- Bocadillo + Café + Zumo natural 4,5€
- Mini bocadillo + Café 2,2€
- Medio bocadillo + Café 2,7€
- Bocadillo + Café 3,7€
- Mini bocadillo + Zumo natural 2,5€
- Café + croissant 1,9€
- Café + mini croissant de chocolate 1,6€
- Café + caña de chocolate 2,2€

A window poster in the Facebook exterior photo shows "…Bocadillo del día + Café + Zumo Natural 5,00€". The homepage lists the same combo at 4,5€.

### Groups / events (homepage, verbatim)
> EVENTOS A MEDIDA PARA GRUPOS. Reserva La Terra Z para ti y tus amigos: cenas de grupo, familia, eventos corporativos… Hacemos menús a medida a partir de 22€ por persona con bebida, postre y café. ¡Contáctanos y te haremos un menú a medida!

### Football (homepage, verbatim)
> ¡Ven a ver los partidos del Barça a La Terra Z! Ven a ver los partidos de futbol mas importantes del año.

### Full carta (PDF at https://laterra-z.com/carta.pdf, linked as "DESCARGAR CARTA")
The PDF is one page with no text layer (it is drawn art), so I read it from a 300 dpi render.
The file's Last-Modified header is **7 Jan 2019**.
Design: light-grey grid-paper background, plum border, and purple line drawings of a sandwich, tapas and pintxos.

**Bebidas**
| Item | Price |
|---|---|
| COCA COLA | 1,8€ |
| COCA COLA ZERO | 1,8€ |
| AGUA | 1,5€ |
| AGUA CON GAS | 1,5€ |
| AQUARIUS | 2,0€ |
| NESTEA | 2,0€ |
| SPRITE | 1,8€ |
| SCHWEPPES NARANJA | 1,8€ |
| SCHWEPPES LIMÓN | 1,8€ |
| TRINA NARANJA | 1,8€ |
| BITTER KAS | 2,5€ |
| TÓNICA | 2,0€ |
| GASEOSA | 1,8€ |
| ZUMOS PAGO | 2,2€ |
| CACAOLAT | 2,4€ |
| ALHAMBRA ESPECIAL (COPA / CAÑA) | 2,5€ / 1,8€ |
| ALHAMBRA RESERVA 1925 | 3,0€ |
| ALHAMBRA RESERVA TOSTADA | 3,2€ |
| ALHAMBRA 0.0 | 2,5€ |
| CORONITA | 3,5€ |
| CAFÉ | 1,1€ |
| CORTADO | 1,2€ |
| CAFÉ CON LECHE | 1,4€ |
| INFUSIONES | 1,5€ |
| CARAJILLO | 2,2€ |

The Alhambra beer names are partly hidden behind the sandwich drawing on the left edge, but the visible letters match "ALHAMBRA".
The PDF has **no wine list**.

**Tapas frías**
| Item | Price |
|---|---|
| OLIVAS | 2,2€ |
| PATATAS CHIPS TORRES (JAMÓN IBÉRICO, TRUFA BLANCA, PIMIENTOS DE LA VERA Y ACEITE OLIVA) | 1,8€ |
| ENSALADILLA RUSA | 4,0€ |
| QUESO MANCHEGO | 7,0€ |
| JAMÓN IBÉRICO | 12,0€ |

**Tapas calientes**
| Item | Price |
|---|---|
| PATATAS BRAVAS | 4,5€ |
| TEMPURA DE MORCILLA DE BURGOS | 4,5€ |
| CHIPIRONES ANDALUZA | 6,5€ |
| DADOS DE BRIE REBOZADOS | 5,0€ |
| ALCACHOFAS FRITAS CON JAMÓN | 5,5€ |
| SURTIDO DE CROQUETAS | 6,0€ |
| PATAS DE CALAMAR | 6,5€ |
| ALITAS DE POLLO AL HORNO | 5,5€ |
| CHOCOS | 6,5€ |
| PIMIENTOS DEL PADRÓN | 4,0€ |
| MINI BOMBAS | 4,0€ |

**Bocadillos fríos**
| Item | Price |
|---|---|
| JAMÓN IBÉRICO | 6,5€ |
| CHORIZO IBÉRICO | 4,5€ |
| FUET | 4,0€ |
| ATÚN | 4,5€ |
| ATÚN CON OLIVAS Y PIMIENTO | 5,0€ |
| JAMÓN DULCE - FUET - QUESO BRIE | 4,8€ |
| TOMATE - MOZZARELLA - ORÉGANO | 4,0€ |
| BULL BLANCO | 3,8€ |
| BULL NEGRO | 3,8€ |
| QUESO MANCHEGO | 4,2€ |

**Bocadillos calientes**
| Item | Price |
|---|---|
| SALCHICHAS | 4,0€ |
| BACON | 4,2€ |
| FRANKFURT | 3,5€ |
| LOMO | 4,0€ |
| BUTIFARRA | 4,2€ |
| JAMÓN DULCE Y QUESO BRIE | 4,0€ |
| BIKINI | 3,5€ |
| TRIKINI (BIKINI CON HUEVO) | 4,5€ |
| TORTILLA DE PATATA | 4,0€ |
| TORTILLA FRANCESA | 3,0€ |

Extras: "SUPLEMENTO DE QUESO O CEBOLLA 0,50€", "SUPLEMENTO DE PIMIENTO 0,75€".

The PDF has no date printed on it.

### Booking method
- No booking form exists. The Contact Form 7 plugin CSS loads, but the page has **0 `<form>` elements**.
- The menu item "Contacto" goes to an anchor (#wph-section-reservation) whose section is headed "CONTACTO" and lists only the address, phone, email and hours.
- The buttons say "LLAMAR" (tel link) and "CONTACTO".
- Booking or contact is by **phone or email only**.

### Social links
- Instagram: https://www.instagram.com/laterra_z/ (952 followers, 350 following, 503 posts)
- Facebook: https://www.facebook.com/laterrazbcn/ (481 followers, "Not yet rated (0 reviews)")
- TikTok, TripAdvisor, Google review widget: **not found** on the site.
- Language switcher: GTranslate plugin showing Español / Català.

---



---

## 11. Google reviews, verbatim (all 8 in the pack, newest first)

Rating shown on the page: **4.2★ from 147 Google reviews** (Google Maps, seen in a real browser, 7 Dec 2026). The 8 reviews below are copied exactly as the pack has them. They are **Google's machine translation into English**, not the Spanish/Catalan originals (flag F1): show the label "Reseña de Google · texto traducido por Google" on each card, do not edit a single character, do not translate to Spanish, and keep the 2★ and 1★ cards at the same size as the others. Pull the originals from Google Maps before any launch.

### ADDENDUM (7 Dec 2026, 22:15 Berlin): Google Maps checked in a real browser
- **Status:** open, with no permanently or temporarily closed flag. At 22:14 Monday it showed "Closed · Opens 8:30 am Tue", which is normal after hours. **Still trading: YES** (Google reviews from about a month ago).
- Category: Restaurant. Dine-in and takeaway yes, delivery no. Price €10–20. Phone +34 934 90 20 44. Website laterra-z.com.
- **Rating: 4.2★ from 147 Google reviews.**
- Maps URL: https://www.google.com/maps/place/La+Terra+Z/@41.3867895,2.1243335,17z/data=!4m8!3m7!1s0x12a499195b152605:0x3d8d09eccfc991d3!8m2!3d41.3867895!4d2.1243335!9m1!1b1!16s%2Fg%2F11f9ww2z48
- Screenshot: la-terra-z-barcelona-photos/google-maps-reviews-screenshot.png
- Note: the Opens 8:30 time conflicts with the site (7h) and Instagram (8h).

### Google reviews, newest first (verbatim as Google displayed them. NOTE: these are Google's machine translation into English, not the original Spanish/Catalan wording. Pull the originals before quoting them on a site.)
1. **Jose Antonio Vico Vico** (Local Guide), 5★, a month ago. No text; only "Price per person €30–40".
2. **Daniel Salazar** (Local Guide), 4★, a month ago: "The staff are very friendly and the breakfasts are very good"
3. **Fran Alcala**, 5★, 2 months ago: "Good set menu, one of the best in the area for value."
4. **REYNA TÓRREZ _ OFICIAL** (Local Guide), 4★, 4 months ago: "A very welcoming place with excellent service. I recommend this spot to escape the daily grind and enjoy a great coffee shop in a convenient location."
5. **Jaume Lara** (Local Guide), 5★, 4 months ago: "The quality/price/quantity ratio of the school day menu is super good! Kindness and good service!"
6. **Mauricio Adarve**, 2★, 6 months ago: "Poor service. I just went at 2:30 PM, Wednesday, May 13, 2026. They seated me, but took far too long to take my order. There were plenty of empty tables, so it wasn't because they were busy. Slow."
7. **Maite Caru** (Local Guide), 1★, 7 months ago: "I was eating with a relative, the food was good but the service was terrible and they took a long time between courses, at least for us because other tables were faster."
8. **ALVARO HURTADO ALVAREZ** (Local Guide), 5★, 7 months ago: "Inexpensive and good quality set menus. We had eggplant and cannelloni, followed by fried anchovies and sirloin steak with potatoes. We would definitely go back."

Selling points from the reviews: good-value menú del día, friendly staff, good breakfasts. The weak point is slow service at busy times.


### Review card order on the page and display notes
1. Jose Antonio Vico Vico (5★): no review text exists; show the stars, the name and the line "Price per person €30–40" exactly as given.
2–8: in the pack's order. Laptop masonry puts #1–#3 on the first row; phone carousel starts with #2 (a card with text), then #1 is the last card (so the first thing a visitor reads is text), but keep the order of the data array as in the pack.
Highlights used for the section's intro line (taken from the quotes, no paraphrase presented as a quote): "good value menu", "friendly staff", "good breakfasts". The weak point in the reviews (slow service at busy times) stays visible in the 3 critical reviews; do not hide it.

---

## 12. How this demo beats the current site

| Current site (laterra-z.com, tested 7 Dec 2026) | This demo |
|---|---|
| **Hidden from Google**: robots.txt Disallow: / and meta robots noindex | Indexable (the live build; the preview stays noindex), proper title/description, Restaurant JSON-LD (name, address, phone, hours once confirmed), sitemap.xml, Open Graph card from LT-C |
| http:// version returns HTTP 500; no HSTS | HTTPS-only with redirect and HSTS on launch |
| WordPress 5.0 / PHP 7.3 (end of life), Visual Composer 5.1.1 | Static, edge-cached HTML/CSS/JS; no CMS to hack |
| ~4.25 MB page, 65 requests, 0.9s TTFB | Target < 1.2 MB above the fold for phone, AVIF/WebP, ~15 requests, Lighthouse perf ≥ 90 |
| Menu is a 4 MB image-only PDF from Jan 2019 (no text, no wine list, unreadable on mobile) | Whole carta as live HTML text with prices, filterable tabs/accordions; PDF kept as a download; original art viewable in a lightbox |
| Zoom blocked on mobile (user-scalable=no) | Zoom allowed; 16px body; 48px targets; real sticky call/directions bar |
| Prices/hours inconsistent (10.80 vs 12,50 vs 13.50€; 7h vs 8h) | One source of truth in a data file, flagged for the owner to confirm before launch |
| Footer © 2017–2019, photos from one 2018 shoot, stock football/groups images | Footer 2026, their own photos (2018 shoot + 2025–26 Instagram) only, no stock |
| Contact page has no form; empty favicon; typos ("Sabino de arana", "futbol mas importantes", "Fideuá") | Click-to-call, mailto, Google-Maps directions; favicon from their logo; copy proofed ("Sabino de Arana", "Fútbol", "Fideuà" only if the owner prefers the Catalan spelling: keep the owner's "Fideuá" as written and flag) |
| Machine-translated Catalan | ES only until the owner supplies Catalan |
| No reviews, no social proof | 8 Google reviews verbatim with the 4.2★ / 147 rating |
| Generic WordPress theme, no 3D, no motion | Tile-flip wall tied to the real mural, grid-paper brand system, 3 device-specific layouts |

---

## 13. Accessibility, SEO and technical notes

- Semantic landmarks (header, nav, main, section with aria-labelledby, footer). One h1. Skip link. Menu rows are a dl/li list, prices in <data value="10.80">.
- The wall: role="img" aria-label "Pared de azulejos que muestra fotos de La Terra Z: desayuno, menú del día, brasa, postre, terraza"; the chapter caption is an aria-live="polite" region updating only when the chapter changes; all chapter photos also exist in the contact sheet fallback so assistive tech reaches them.
- Colour contrast per section 2; focus-visible rings; no content only on hover; reduced motion honoured; marquee has aria-hidden="true" and a visually-hidden text equivalent.
- tel:+34934902044 (old site wrote tel://934902044 and the contact block "934 902 044": normalise to +34 934 90 20 44 in the text, keep the digits).
- Structured data: Restaurant, servesCuisine "Casera / Mediterránea" ONLY if the owner confirms (not in pack: omit cuisine for now), address Sabino de Arana 54, 08028 Barcelona (the pack's MyMenuWeb gives "Carrer de Sabino Arana, 54, Les Corts, 08028"), telephone, priceRange "€10–20" (Google Maps), aggregateRating 4.2 / 147 (Google, 7 Dec 2026) only with the owner's consent.
- Preview build: <meta name="robots" content="noindex"> + the line "Propuesta de rediseño de GunaFix · no es la web oficial de La Terra Z".

---

## 14. Builder checklist

- [ ] Copy only the photos listed in section 6.1 into assets/, convert to AVIF/WebP at native size, record in a SOURCES.md each file's origin (own site / Instagram / Facebook) and mark F6 mislabels.
- [ ] Do NOT use anything in 6.2 or 6.3. No AI images, no stock, no illustrations, no club crests.
- [ ] Palette tokens exactly as section 2; grid-paper texture in CSS; fonts Anton / Raleway / Kaushan Script.
- [ ] Hero typographic with the tile wall; H1 sizes per device (section 3).
- [ ] 3D tile wall: 8×6 prisms (6×4 phone), faces 0–3 as in 7.1, chapters 0–5, wave stagger, pin 5 × 90vh (80 iPad, 70 phone), pointer tilt (fine pointer only), idle wink, reduced-motion contact sheet.
- [ ] Lenis (syncTouch false) + GSAP ScrollTrigger + SplitType from CDN with defer; curtain once per session; marquee; menu cursor preview (laptop) and tap-expand (touch).
- [ ] Menu: all rows from 10.2/10.3 including both price lists exactly as written (comma decimals, € after the number); Alhambra two-price rows; extras 0,50€ / 0,75€; the Menú del día price 10.80€ with preview chip.
- [ ] Reviews: 8 cards verbatim (section 11), label about Google translation, 4.2★ / 147 headline; no edits.
- [ ] Hours: 7–17h L–V (preview chip, no "abierto ahora" until confirmed); breakfast 07–13h.
- [ ] Contact: tel:+34934902044, mailto:54Chiringuito@gmail.com, Google Maps link from the pack addendum, no form.
- [ ] Legal pages: Aviso legal, Política de privacidad, Política de cookies (content from the old pages, rewritten); entity data (F9).
- [ ] Three layouts verified at 1440×900, 820×1180, 1180×820 (touch rules), 1024×768, 390×844; no horizontal scroll; ≥ 48px targets on touch.
- [ ] Lighthouse: Perf ≥ 90 mobile, A11y ≥ 95, SEO ≥ 95 (preview noindex excepted).
- [ ] Preview chips (.preview-chip) on price/hours conflicts; remove at launch after owner confirmation.
- [ ] Nothing sent to the business; nothing published.

### Open questions for Marko / the owner (not for the builder to decide)
1. Real current menú del día price (10.80 / 12,50 / 13.50€) and breakfast combo (4,5 / 5,00€).
2. Real opening hours (7 / 8 / 8:30h opening; Saturdays on Barça match days).
3. Original (Spanish/Catalan) text of the 8 Google reviews.
4. Original photo files and a vector logo.
5. Is Catalan wanted? (supply copy).
6. Permission to show aggregate rating and the reviews on the page.
