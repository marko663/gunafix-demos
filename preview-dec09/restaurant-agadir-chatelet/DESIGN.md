# DESIGN: Restaurant Agadir — « Le paravent » (Rue des Sablières 7, Châtelet, Belgique)

Batch H · lead 4 (bigger tier, $1,200) · slug `restaurant-agadir-chatelet` · design spec v1 (9 Dec 2026)
Sources: research pack `/workspace/gunafix-leads/research/restaurant-agadir-chatelet.md`, photos in `…/restaurant-agadir-chatelet-photos/`, live menu re-parsed from the own site on 9 Dec 2026 and saved as `menu-live-2026-12-09.json` next to this file (65 entries: 64 dishes/drinks + the lunch menu).
Language of the site: **French (fr-BE)**. The old site also had a machine-translated Arabic version (`/t-ar-ma`); the new site ships **French only** (see flag 12). Nothing contacted, nothing published.

## 0. Flags for the builder / Marko

| # | Flag | Handling |
|---|---|---|
| 1 | **Menu prices: the pack's old lead note ("many menu items have no price") is wrong, and the pack itself is complete.** I re-fetched the live page on 9 Dec 2026 (HTTP 200, 225 KB) and parsed it. Result: **every one of the 64 menu entries has a price**, plus the lunch menu at 18.90 €. Names, descriptions and prices are **identical** to the pack's table (compared programmatically: 0 differences; only the apostrophe style differs). | Full priced menu is in Section 9.3 (all 64 + lunch). Likely cause of the old note: the free site builder renders prices inside script-driven price spans that text extractors drop (the One Love pack documents the same effect with WebFetch). |
| 2 | **The saved HTML in `/workspace/gunafix-leads/research/batchH/` cannot verify prices:** `resto-agadir.site123.me_.html` (2,182 bytes) is the host's bot-check page ("Security Check"), and `www.agadir.be_.html` (440 bytes) is the one-line iframe stub around the SITE123 site. Neither contains a menu. | Not used. The live fetch above is the verification; the JSON is saved for the builder. |
| 3 | **Photo 08 EXCLUDED** (`08-own-site-promo-red-tagine-meat-vegetables.png`, 2000×1389, 2 MB): a studio-lit tagine on black with a brush-stroke graphic. Viewed: it looks like a stock/product shot (the pack says it cannot be confirmed as their dish); it is a cut-out on black with a brush-stroke graphic, a glossy product render rather than a photo taken in the room. | Not used. If the owner confirms it is their dish it can be a menu-section accent. |
| 4 | **Stock images EXCLUDED:** 80 (wine glasses, hero slide 1 of the old site) and 81 (spaghetti, the old "Lunch" image: the host's stock library). Screenshots 90, 91 are reference only. | Lunch block is typographic: no spaghetti. |
| 5 | **Photos 09 and 10 carry a Restaurant Guru cartoon-waiter sticker.** Viewed. 09 has the sticker bottom-left; 10's ceiling panel has it top-left. These come from a review site, so **ownership is unconfirmed** (probably customer photos). | Use only the crops given in Section 5 that remove the sticker entirely (09 → x 300–1200 square; 10 → bottom-left wine and bottom-right tea panels). Ask the owner to confirm they are happy to use them. |
| 6 | **Photo 11 is 4.1 MB.** | Re-encode to WebP/AVIF at 1920 px wide (target ≤ 260 KB) before use. Never ship the PNG. |
| 7 | **Photos 06 and 07 are only 400 px wide, and the logo is 400×184.** | 06/07 are used at ≤ 400 css px (1x) as secondary tiles. Logo is shown at ≤ 200 css px (crisp at 2x). Ask the client for the original logo (vector if possible). |
| 8 | **Opening hours conflict** (own hero says Friday to 22:00, the contact block to 22:30; Google/Restaurant Guru say Sat/Sun evenings to 23:00; Zenchef/Tripadvisor say every evening to 23:00). | Default display = **Google Maps, 9 Dec 2026** (the most recent dated source), with a visible "à confirmer" in the spec only (not on the live page). Owner must confirm before launch. |
| 9 | **Possible holiday closure:** a search snippet showed "LE RESTAURANT SERA FERMÉ DU 22 DÉCEMBRE AU 31 DÉCEMBRE INCLUS". The live HTML (re-checked 9 Dec) does not contain it. | Build a dismissible top banner component driven by one config value, **off by default**. Turn it on only if the owner confirms. |
| 10 | **Lunch menu price:** site 18.90 €; one Google review (20 Nov 2026) says "19,99". | Use **18.90 €** (the own site). |
| 11 | **No wine, beer or soft-drink list exists anywhere**, although the story text promotes "vins maghrébins et français". The only drinks priced are mint tea (6.90 / 9.90) and coffee (3.50). | Do not invent a drinks list. Show a "Notre cave" paragraph quoting the old text and a line "Carte des vins sur place" ONLY if the owner confirms; otherwise the text alone. |
| 12 | **Arabic version:** the old /t-ar-ma page is a poor machine translation (e.g. "Méchoui" became "barbecue party"). | Not rebuilt. Offer an Arabic version only with a human translation from the owner. `hreflang` is fr-BE only. |
| 13 | **Typos on the old site** ("N0TRE CARTE" with a zero, "1brochette", "1merguez", "1cote", "Ragout", "supplémentaiRE", "Tagine/Tajine" mixed). | Heading becomes "Notre carte". Dish text is kept as written except the obvious typographic fixes listed in Section 9.3; the builder shows both versions to the client for sign-off. Prices are never touched. |
| 14 | **Payments:** older reviews complain that Bancontact was impossible. Restaurant Guru lists "credit cards". | Say nothing about payment methods on the site until the owner states them. |
| 15 | **Delivery:** the owner's Tripadvisor reply says "Nous ne faisons pas de livraisons, nous assurons seulement les plats à emporter". | The site says "Plats à emporter, pas de livraison" and shows the phone number as the only takeaway action. |
| 16 | **Years in business:** site meta "depuis 30 ans", Tripadvisor "depuis 28ans", Facebook "plus de 30 ans", KBO company start 22 Feb 1989. | Copy says "Plus de 30 ans à Châtelet" (true under every source). |
| 17 | The old site had a newsletter box and a GDPR link. | A privacy-policy page is required for the Zenchef embed and the contact form. Text must come from the owner or a template the client approves; not invented here. |

## 1. Concept and mood

**« Derrière le paravent. »** Agadir is a family-run Moroccan restaurant that has been an "institution dans la région" for more than thirty years: hand-painted Moorish arch panels on the walls, a painted ceiling with lanterns, dark leather chairs, terracotta floor, copper tajine-lid logo, clouds of cumin and cinnamon. The old site shows none of that (a stock wine-glass hero, a stock spaghetti photo, free-builder footer).

The new site is built around the room's own motif, **the painted arch**, and one physical object that belongs in a Moroccan dining room: a **folding screen (paravent)** whose arch-shaped leaves unfold on scroll to reveal the real dining room. Everything else (menu rows, photo frames, buttons, section dividers, page transitions) is cut with the same pointed-arch outline, taken from the painted panels in photos 04 and 07.

Mood: warm candlelight on dark wood, copper on near-black, sand and cream paper for the menu, small flashes of chair red. Calm and generous, never kitsch: no clip-art lanterns, no fake Arabic lettering, no cartoon waiter.

Voice (French, vouvoiement, short): "Le meilleur couscous de la région." / "Nourriture savoureuse pour des occasions spéciales." / "Bienvenue et bon appétit !" (the owner's own lines).

This is the larger, **$1,200 tier**, so the page is deeper than the small demos: an origin story, an instruments-and-spices interlude, four rooms, the complete priced menu with its own sticky index, the mint-tea ritual, a reservation block with the live Zenchef widget, groups, practical information with map, testimonials and a "bon à savoir" block, all from real sources.

## 2. Palette (sampled from the business's own logo, interior photos and site CSS)

Main three (they carry 90 % of the surface area):

| Role | Name | Hex | Where it came from |
|---|---|---|---|
| Main 1 (dark base) | **Ébène** | `#17100C` | Dark leather chairs and ceiling beams in photo 04 (sampled `#31241D` on the chairs), taken to ~50 % depth so the logo's pure black (`#000000`, logo background and old hero) sits cleanly on it. |
| Main 2 (signature) | **Cuivre** | `#C55A08` | Mean of the saturated logo pixels in `02-zenchef-logo-agadir-tajine-transparent.png` (sampled `#C46115`; the pack measured `#c55a08`–`#d05b0f`). **Cuivre clair** `#E58A3E` (a lightened step of the same hue) is the text/button tint on dark, because `#C55A08` on Ébène is only 4.34:1. |
| Main 3 (paper) | **Crème de semoule** | `#F3E6D4` | A lightened step of the painted-panel peach sampled in photo 04 (`#E0BC96` = "Sable"). Used as menu paper, body text on dark and light sections. |

Supporting colours:

| Name | Hex | Source |
|---|---|---|
| **Sable** | `#E0BC96` | Painted panel peach, photo 04 (2,170 px mean). Soft text on dark, hairlines on cream. |
| **Terre cuite** | `#BD8358` | Terracotta floor tiles, photo 04 (4,965 px mean). Decorative fills, hover tints. |
| **Or du plafond** | `#A48D50` | Gold trim of the painted panels in photo 04; also `#97815C` in the ceiling of photo 11. Hairline borders on the arch frames, leaf edges. |
| **Rouge chaise** | `#AB2C37` | The red upholstered chairs in photo 05 (582 px mean). Small accent: "Pour 2" tags, quote marks, error state. |
| **Cuivre profond** | `#8F3E05` | Copper darkened for text on cream (5.97:1 on Crème). |
| **Orange du site** | `#F46530` | The old SITE123 theme accent (their CSS). **Focus ring only** (6.05:1 on Ébène), so keyboard users see something that is familiar to the owner's brand but distinct from copper. |
| **Cuir** | `#2A1D16` | Raised surface on Ébène (cards, menu rows hover), a lighter step of the leather brown. |

Contrast (computed, WCAG 2.x relative luminance):

| Pair | Ratio | Use |
|---|---|---|
| Crème `#F3E6D4` on Ébène | 15.31 | body text on dark |
| Sable `#E0BC96` on Ébène | 10.58 | secondary text on dark |
| Cuivre clair `#E58A3E` on Ébène | 7.20 | links, labels, prices on dark |
| Ébène on Cuivre clair | 7.20 | **button label** (primary button fill = Cuivre clair) |
| Cuivre `#C55A08` on Ébène | 4.34 | **large text ≥ 24 px, lines and ornaments only**, never body text |
| Terre cuite `#BD8358` on Ébène | 5.87 | captions on dark |
| Or `#A48D50` on Ébène | 5.83 | borders, small caps labels |
| Cuivre profond `#8F3E05` on Crème | 5.97 | links/headings on paper |
| Rouge chaise `#AB2C37` on Crème | 5.43 | tags on paper |
| Ébène on Crème | 15.31 | body text on paper |
| Cuivre `#C55A08` on Crème | 3.53 | **never for text**; ornaments only |
| White on Cuivre | 4.34 | not used |

Page rhythm: Ébène (hero, histoire) → Cuir/Ébène (salles) → **Crème paper** (la carte, a printed-menu feeling) → Ébène (thé, réserver) → Cuir (avis) → Ébène (infos, footer). A thin Or hairline separates every pair.

## 3. Typography (Google Fonts, free; loaded with `font-display: swap`, subset to Latin + Latin-ext for French accents)

| Role | Font | Weights | Why |
|---|---|---|---|
| Display / headings / dish names | **Cormorant Garamond** | 500, 600, 500 italic | High-contrast, calligraphic serif that echoes the copper script of the logo without imitating it. Italics carry the "voice" lines. |
| UI, nav, body, descriptions, prices | **Jost** | 400, 500, 600 | Clean geometric sans. Tabular lining figures (`font-variant-numeric: tabular-nums lining-nums`) keep the price column aligned. Cormorant's old-style figures are **not** used for prices. |

The old site used Open Sans everywhere; both new fonts are a clear step up while staying readable at menu sizes. The logo itself stays the real PNG (never retyped).

Type scale per device (size / line-height, tracking):

| Style | Laptop ≥1025 | iPad 768–1024 | Phone ≤767 | Tracking |
|---|---|---|---|---|
| H1 hero ("Le meilleur couscous de la région") | 76/80 Cormorant 500 | 56/62 | 40/46 | −0.01em |
| H2 section | 56/62 Cormorant 500 | 44/50 | 34/40 | −0.005em |
| H3 category / room title | 36/42 Cormorant 600 | 30/36 | 26/32 | 0 |
| Dish name | 24/30 Cormorant 600 | 22/28 | 21/27 | 0 |
| Dish description | 16/24 Jost 400 | 15/23 | 15/22 | 0 |
| Price | 20/24 Jost 500 tabular | 19/24 | 18/22 | 0.01em |
| Body | 18/30 Jost 400 | 17/28 | 16/26 | 0 |
| Lead / voice line | 28/38 Cormorant 500 italic | 24/34 | 22/32 | 0 |
| Nav / button / label | 13/16 Jost 600 uppercase | 13/16 | 12/16 | +0.14em |
| Caption / legal | 12/18 Jost 400 | 12/18 | 12/18 | +0.02em |

Rules: max measure 62 characters for body (`max-width: 36rem` at 18 px); headings balance with `text-wrap: balance`; French typography: non-breaking space before «:», «;», «!», «?» and inside « »; use the real apostrophe ’ and the euro sign after the figure with a thin NBSP ("18,90 €" in prose, `18.90 €` is the pack's notation, the site shows the French comma).

## 4. Spacing, grid and components

**Base unit 8 px.** Tokens: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160. Section vertical padding: laptop 128 (hero/pinned sections excepted), iPad 96, phone 72. Radii: only two shapes exist on the site: the **ogee arch** (photo frames, cards, chips' top edge) and the **pill** (buttons, chips). No plain rounded rectangles except form fields (6 px).

**The arch shape** (single source of truth, used as an SVG `clipPath` in `objectBoundingBox` units and as the leaf shape of the 3D screen):
```
<clipPath id="ogee" clipPathUnits="objectBoundingBox">
  <path d="M0,1 V0.42 C0,0.24 0.30,0.20 0.5,0 C0.70,0.20 1,0.24 1,0.42 V1 Z"/>
</clipPath>
```
A gold frame is the same path scaled to 100 % behind the photo at 100 % − 8 px (laptop) / − 6 px (phone), filled Or `#A48D50`.

| Grid | Laptop ≥1025 | iPad 768–1024 | Phone ≤767 |
|---|---|---|---|
| Columns | 12 | 8 | 4 |
| Max content width | 1280 | fluid | fluid |
| Side margin | 64 | 40 | 20 |
| Gutter | 32 | 24 | 16 |

Components (sizes are css px):

| Component | Laptop | iPad | Phone |
|---|---|---|---|
| **Nav bar** | fixed, 72 high, transparent over the hero then Ébène 92 % + backdrop blur 12 after 80 px scroll. Left: logo 02 at 120×55. Centre: Histoire · Salles · La carte · Réserver · Avis · Infos (13/16 uppercase, gap 40). Right: phone (`tel:+3271393102`, text "071/39 31 02") + primary button "Réserver". | 64 high. Logo 104×48. Links collapse into a **bottom-right floating "Menu" button**; phone and "Réserver" stay in the bar. | 56 high. Logo 88×40, burger (44×44 tap) opens a full-height arch-topped sheet. A persistent **bottom action bar** (56 high, safe-area aware): "Appeler" and "Réserver". |
| **Primary button** | 52 high, padding 0 32, pill, fill Cuivre clair `#E58A3E`, label Ébène 13/16 uppercase +0.14em. Hover: fill Crème, 220 ms; arrow glyph slides 4 px. | 52 | 56 high, full width in sheets |
| **Secondary button** | 52 high, 1.5 px Crème border, transparent, label Crème. | same | same |
| **Text link** | Cuivre clair on dark, Cuivre profond on paper, underline 1 px offset 4, 2 px on hover. | | |
| **Focus ring** | 3 px `#F46530`, offset 3 (all interactive elements). | | |
| **Arch card (room / photo)** | width 100 % of its columns; aspect 4:5 inside the ogee mask; gold frame 8; caption under, Cormorant 24/30 + Jost 15/22. | | |
| **Category chip (menu index)** | 44 high, padding 0 20, pill, 1 px Or border; active = Cuivre clair fill. Row sticks under the nav (`top: 72`). | 44 high, sticks at 64 | 44 high, horizontal scroll with snap, sticks at 56 |
| **Menu row** | on Crème paper: name left (Cormorant 600 24/30, Ébène), description below (Jost 16/24, 72 % Ébène), **dotted leader** (`1px dotted rgba(23,16,12,.35)`) then price right (Jost 500 20, Cuivre profond). Row padding 20 × 0, min-height 72. Two columns of rows from 1100 px up (column gap 64). | one column ≥ 768, two from 900 | one column, price stays on the name line; when a name is longer than the space the price drops to the right of the first line and the name wraps (`flex-wrap: nowrap` on the price). |
| **Lunch ticket** | Crème ticket with an ogee top edge and two notches, 560×auto, Rouge chaise "Midi uniquement" tag, price 36/40. | 480 | 100 % width |
| **Review card** | Cuir card, 1 px Or hairline, padding 32, Cormorant italic 26/36 quote, Jost 14 name · source · date, no star rating drawn unless the source gives one (all Restaurant Guru-republished Google reviews are given as 5★ in the pack). Width 440. | 400 | 86 vw, snap carousel |
| **Hours block** | 7 rows (Lun–Dim), day left (Jost 600 14 uppercase), times right (Jost 400 18 tabular); "Fermé" in Terre cuite; today's row marked with a Cuivre clair dot and a bold label; computed in the browser from `Europe/Brussels`. Width 440. | 440 | 100 % |
| **Booking block** | Zenchef iframe in a Crème arch-topped container, min-height 640 (laptop), 720 (phone); a skeleton and a "Réserver par téléphone: 071/39 31 02" fallback show first so the section works if the widget is slow. | | |
| **Footer** | Ébène, logo 160 wide, 3 columns (adresse + téléphone + e-mail · horaires court · liens), Or hairline on top, bottom strip with « Entreprise BE0436.866.818 » and privacy link; height ≈ 420. | 2 columns | 1 column, 72 bottom padding for the action bar |

## 5. Photo plan (all 15 files in the folder viewed, including the stock images and screenshots; ONLY the business's own real photos; screenshots reference only)

Shortages are real and are flagged rather than papered over: **there is no photo of the façade, of any couscous, méchoui, brochette, grillade, brick, dessert or pastry, and none of the team.** The only food photo with confidence is the vegetable tajine (09). The menu is therefore mainly typographic, and the photo budget goes to the dining rooms, which are the real strength.

| File | Verdict | Where it goes | Crop / treatment |
|---|---|---|---|
| `02-zenchef-logo-agadir-tajine-transparent.png` (400×184, transparent) | **USE as the logo** | Nav, hero lockup, footer, loader/curtain, e-mail signature | Never recoloured. On Ébène as supplied. Max 200 css px wide (2x). |
| `01-own-site-logo-agadir-tajine.png` (400×283, on black) | USE (secondary) | Open Graph/share image base, apple-touch-icon (centre-crop 283×283 and pad to 512), favicon source | Place on Ébène; do not stretch. |
| `03-restobe-logo-banner-restaurant-agadir.jpg` (770×370) | **Not used** | – | Red-gradient banner from a booking platform; redundant with 02, off-palette, low-res. |
| `04-zenchef-cover-dining-room-painted-moroccan-panels.jpg` (850×638) | **USE (hero back leaf 1; Salles slide 1; OG image)** | Salles carousel first slide at ≤ 850 css px wide; paravent back face; `og:image` crop 1200×630 from y 40–382 scaled | No filters except +4 % warmth and a 12 % Ébène vignette in the frame. Never upscaled beyond 850 css px. |
| `05-restobe-dining-room-red-chairs-moroccan-panels.jpg` (770×370) | **USE** | Salles slide 2 (wide, 2.08:1); Groupes block image at ≤ 560 css | Keep the full frame; arch mask only for the 560 version (crop to 4:5 around x 25–70 %: the chairs and panel). |
| `06-own-site-about-dining-room-skylight-red-chairs.png` (400×272) | USE (small) | Salles thumbnail rail (≤ 260 css), paravent back leaf fill when a 2nd "salle" tile is needed | 1x only; sharpen 0.3 px at export; never wider than 400 css. |
| `07-own-site-about-dining-room-dark-chairs-arches.png` (400×286) | USE (small) | Salles slide 3 at ≤ 400 css; Histoire side tile | Painted ceiling and arches are the content: centre-crop 4:5 from x 12–78 %. |
| `08-own-site-promo-red-tagine-meat-vegetables.png` (2000×1389) | **EXCLUDED** (flag 3) | – | – |
| `09-restaurantguru-tagine-…-CARTOON-STICKER.jpg` (1200×900) | **USE, cropped, ownership to confirm** | Menu section aside beside "Les tajines" (≤ 560 css), paravent back leaf 4 | **Crop x 300–1200, full height = 900×900**; the sticker is gone (viewed after cropping). Arch mask + gold frame. +3 % warmth. |
| `10-restaurantguru-collage-…-CARTOON-STICKER.jpg` (524×645) | **USE two panels only, ownership to confirm** | **Tea panel** (bottom-right, x 265–524, y 298–645, 259×347) in the mint-tea feature; **wine panel** (bottom-left, x 0–262, y 298–645, 262×347) in the "Notre cave" aside | Show each at ≤ 260 css px wide (1x). The top ceiling panel (sticker) is not used. |
| `11-own-site-hero-carousel-2-dining-room-painted-ceiling-arches.png` (2000×1431, 4.1 MB) | **USE: the hero** | The five **front faces of the paravent leaves**; also a 12 % opacity, blurred backdrop for the Histoire section | Re-encode to 1920 px WebP/AVIF (≤ 260 KB). Leaf i shows the horizontal slice i/N–(i+1)/N (see Section 6). The photo's top corners are naturally lost under the arch masks. |
| `80`, `81` (stock) | **EXCLUDED** (flag 4) | – | – |
| `90`, `91` (screenshots of the old site) | Reference only | – | – |

Photo ratios per device: Salles carousel 16:9 laptop / 4:3 iPad / 4:5 phone (arch mask on phone). Food aside (09) 1:1 everywhere. All images `loading="lazy"` except the hero leaves (`fetchpriority="high"` on the 11 master, once, then CSS-sliced). `width`/`height` always set to avoid layout shift.

**Photos to request from the owner** (none invented, none generated): façade at night, couscous royal, méchoui, brochettes/grillades on the plate, bricks, crêpe Moustapha, pastries, a mint-tea pour, the team. Each would slot into a prepared place: the menu category headers (Couscous, Entrées chaudes, Desserts) have a reserved 4:5 arch frame that currently shows an Or ornament only; with a photo it becomes an arch card.

## 6. The 3D centrepiece: « Le paravent » (CSS 3D folding screen of arch-shaped leaves)

**What it is.** A freestanding folding screen of five arch-topped leaves, standing in a dark room lit by one warm lamp. Folded, it is a copper-and-gold zig-zag of narrow arches. As the visitor scrolls it **unfolds into a flat row of five arched windows that together show the real dining room (photo 11)**, then the whole screen **turns around** to show its other side: five arches with five more real photos (the tea tray, the tajine, the painted rooms). Distinct from every other Batch H centrepiece (curved photo cylinder, bar dolly runway, WebGL table, tile-flip wall, order rail, lazy-Susan turntable): this one is **a hinged, accordion object that opens and turns**, not a ring, a track or a grid.

### Construction (CSS 3D, no WebGL, ~80 lines of JS)
- Stage: `.stage { perspective: 1800px; perspective-origin: 50% 42%; }` holding `.screen { transform-style: preserve-3d; }` with N leaves (N = 5 laptop and iPad landscape, 3 iPad portrait and phone).
- Leaf width W = 220 px (laptop, flat total 1100), height 560 (arch 0 → 0.42 H is the ogee top, from the `#ogee` clipPath in Section 4). iPad landscape: W = 190, height 480. iPad portrait: 3 leaves, W = 200, height 560. Phone: 3 leaves, W = 30 vw (≈117 px at 390), height 400.
- **Geometry of a zig-zag fold (exact, no nesting needed).** For fold angle θ (0° = flat, 72° = nearly closed), leaf i has its centre at x = (i + 0.5 − N/2) · W · cos θ, z = 0, and is rotated `rotateY(+θ)` for even i, `rotateY(−θ)` for odd i. Adjacent edges then meet exactly on the hinge lines, so the fold needs no per-leaf pivots. JS sets two CSS variables per frame (`--c = cos θ`, `--a = θ`) and each leaf uses `transform: translateX(calc((var(--i) + .5 - var(--n)/2) * var(--w) * var(--c))) rotateY(calc(var(--s) * var(--a)))` with `--s: 1` or `-1`.
- Each leaf = two faces in one `preserve-3d` element, `backface-visibility: hidden` on both:
  - **Front**: an ogee-clipped box with a gold (`#A48D50`) 8 px frame and inside it one `<img>` of photo 11 (`width: calc(var(--n) * 100%); object-fit: cover; margin-left: calc(var(--i) * -100%)`) so the five leaves line up into one panorama when θ = 0.
  - **Back** (`transform: rotateY(180deg)`): the same ogee frame with its own photo, plus a 24 px Cormorant caption under the arch. Back photos, left to right once the screen has turned: **10-tea (« Le thé à la menthe »)**, **09 cropped (« Les tajines »)**, **07 (« Arcs et plafond peint »)**, **05 (« Lumière du jour »)**, **04 (« Fresques peintes »)**. (Captions describe only what the photo shows; no room numbers are claimed.) The back order is reversed in the DOM so that, after the 180° turn, it reads left to right as above. On 3-leaf layouts: tea, tajine, 04.
- **Light**: each leaf has an overlay gradient whose opacity is `abs(sin θ)` × 0.55, light on even leaves and dark on odd leaves (they face different directions), so the fold reads as volume. A warm radial "lamp" (`#E58A3E` at 22 % opacity) sits above the screen and drifts ±40 px with the pointer.
- **Floor**: a soft contact shadow (blurred ellipse, 60 % Ébène) under the screen, scaling with the fold. A faint copper reflection line sits on the floor plane.
- **Logo**: the real logo 02 fades in above the folded screen in the first 15 % of the pin.

### Behaviour
- **Scroll (pinned 400 vh laptop, 360 vh iPad, 300 vh phone; ScrollTrigger scrub 0.6):** 
  - 0–15 %: room fades up from black; screen folded at θ = 72°, camera far (`translateZ(-420px)`); logo fades in; H1 "Le meilleur couscous de la région" at the bottom-left, 40 % opacity.
  - 15–55 %: θ 72° → 0°, camera dolly to `translateZ(0)`, photo brightness 0.45 → 1, H1 to 100 %. The gold frame traces on with a 600 ms stroke reveal as each leaf passes 30°.
  - 55–62 %: hold flat; the five arch windows form the dining room. Hero buttons ("Réserver", "Voir la carte") are fully visible.
  - 62–82 %: the whole `.screen` rotates `rotateY 0 → 180°` (ease `power2.inOut`) with a 24 px upward lift in the middle; captions appear under the back arches one by one (stagger 80 ms).
  - 82–100 %: the screen **refolds to θ = 28°** while sliding up and out; the Histoire section begins underneath (an arch-shaped wipe closes the pin).
- **Pointer (laptop only, `pointer: fine`):** perspective-origin shifts ±6 % with the pointer; the leaf under the cursor opens an extra ±8° (hinge spring, 300 ms) and its gold frame brightens. Click on a leaf = jump the timeline to its window (no modal).
- **Idle:** every 7 s a diagonal light sweep (a 120 px wide gradient at 18 % Crème) crosses the five leaves; θ breathes ±1.2° on a 6 s sine while the scroll is at rest. Paused when the tab is hidden and when the hero is off-screen.
- **Touch (iPad/phone):** no hover. **Tap a leaf** to open that leaf alone to θ = 0 and scale ×1.15 with its caption; tap again or tap outside to close. **Drag horizontally** over the screen to scrub the fold (pointer events, `touch-action: pan-y` so vertical page scroll is never trapped).
- **Reduced motion (`prefers-reduced-motion: reduce`):** no pin, no 3D, no sweep. The hero is a **static row of five flat arched windows** (θ = 0) showing the panorama, H1 and buttons; the five back photos appear as a normal horizontal gallery row below it (arch masks kept). Lenis is not initialised.
- **Performance and accessibility:** the scene is `aria-hidden="true"` and decorative; the real H1, paragraph and buttons are normal DOM text above the stage in source order. Only the leaves have `will-change: transform` and only while the pin is active. 10 layers total (5 leaves × 2 faces) with images pre-decoded (`img.decode()`). Pixel density capped by image sizes, not by canvas. If `navigator.hardwareConcurrency ≤ 4` on phones, drop the light overlay and the idle sweep.

## 7. Motion system

Libraries (CDN, `defer`): **Lenis 1.1** (smooth scroll, `lerp 0.09`; disabled under reduced motion, and on iPad/phone it uses native momentum with `syncTouch: false`), **GSAP 3.12 + ScrollTrigger**, **SplitType 0.3** (lines and words for the Histoire text). Lenis drives ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker`.

| Moment | Effect | Timing | Reduced motion |
|---|---|---|---|
| Intro curtain | Ébène curtain with an ogee-shaped opening that grows from the logo to full screen | 1.1 s once per session | No curtain; content visible |
| Hero (pinned) | The paravent (Section 6) | scrub | static row |
| Histoire | SplitType lines rise 40 px + fade, stagger 0.06; "instruments" and "épices" lists run as two opposed **marquees** (see below) | 0.9 s, ease `expo.out` | fade only |
| Salles | Native scroll-snap carousel of arch cards (no pin); cards lift 12 px on hover (laptop) and fade in on entry | 0.6 s | no lift |
| Carte | Category chips highlight with ScrollTrigger (`onToggle`); each category title draws a gold underline; rows fade up 16 px in groups of 6 (no per-row stagger beyond 8 items, to keep 64 rows light) | 0.5 s | none |
| Thé à la menthe | The tea photo arch "rises" (clip-path from the base up) while a Cormorant line types by word | 1.0 s | static |
| Avis | Cards slide in from the right with a 0.08 s stagger; the carousel is drag/scroll-snap, auto-advance **off** | 0.6 s | static |
| Page transitions (anchors, "Réserver" jumps) | Arch wipe: an ogee-shaped Ébène panel scales from the bottom centre to cover, the target scrolls under it (Lenis `immediate: true`), then the panel scales away | 0.7 s total | instant jump, no wipe |
| Cursor (laptop, `pointer: fine`) | 14 px copper ring that grows to 56 px over buttons and images ("Voir"); hidden on touch | 0.2 s | hidden |
| Magnetic buttons | primary buttons follow the pointer ±6 px | spring | off |

**Marquees** (the old story text names the music and spices, so the words are real):
- Row 1 (left): « aoud · derbouka · kanoun · mizmar · nay · sagattes · rababa » in Cormorant italic 72/72 (laptop), 44 (iPad), 34 (phone); copper outline text (`-webkit-text-stroke: 1px #C55A08`, transparent fill) with each word filled Cuivre clair when it crosses the viewport centre.
- Row 2 (right): « cannelle · coriandre · ras el hanout · cumin · safran » in Jost 600 uppercase 28/28 +0.14em, Sable.
- Speed 60 px/s, `animation-play-state: paused` when off-screen and under reduced motion (shown as a static, wrapping list instead).

Rules: one pinned section only (the hero). Total JS budget ≈ 90 KB gzip (Lenis 5 + GSAP core and ScrollTrigger 38 + SplitType 5 + own code ≈ 15; the Zenchef widget is loaded last, on intersection). Largest Contentful Paint target: logo + H1 (not the 4 MB image). All animation uses `transform` and `opacity` only.

## 8. Layouts per device (three genuinely different compositions)

Detection: laptop = `min-width: 1025px` and `pointer: fine`. **iPad landscape 1180×820 is wider than 1024 but is a touch device**, so the iPad layout is applied with `(min-width: 768px) and (pointer: coarse)` regardless of width; hover effects are never required. Phone = `max-width: 767px`.

### 8.1 Laptop ≥1025px (preview 1440×900): « Le salon »: a wide, staged room with a fixed index

- **Grid:** 12 columns, 1280 max, margin 64, gutter 32. A slim **section index** (the numbers 01–07 and section names, 11/14 uppercase, Or) is fixed on the left edge at 24 px and highlights the current section.
- **Nav:** transparent over the hero, then Ébène 92 %; six text links + phone + "Réserver" button (Section 4).
- **Hero:** pinned 400 vh paravent, five 220 px leaves (flat width 1100) centred; H1 76/80 bottom-left over the scene (columns 1–6); buttons bottom-right (columns 9–12). Logo 200 px above the screen while folded.
- **Marquee band** directly after the hero: the two opposed marquees on Ébène, 220 px high.
- **Histoire (columns 1–6 text, 8–12 image):** the owner's story verbatim, Cormorant 28/38 lead for the first sentence, Jost 18/30 for the rest; the 07 photo as an arch card (400 px, 1x) overlapping the 11 backdrop, offset 64 px downward. Under it a **stats strip** of four figures, each in Cormorant 56 with a Jost label: « 4,3 ★ » « 795 avis Google » · « Plus de 30 ans » « à Châtelet » · « 3 salles + terrasse » « selon la réservation en ligne » · « Du mercredi au dimanche » « midi et soir (vendredi : soir)».
- **Salles (full width):** four arch cards in a staggered row (offsets 0 / 64 / 128 / 64): 04, 05, 07, and a **Terrasse** card that is typographic (no photo exists; Or ornament + "Terrasse" + the Zenchef label). Hover lifts 12 px and reveals a caption (« Salle 1, 2, 3, Terrasse: réservez votre salle sur la fiche de réservation »).
- **La carte (Crème paper section):** a 3-column sticky left rail (category chips listed vertically, active marked, plus the lunch ticket) and a 9-column right area with the **two-column menu rows**. Each category opens with its H3 and an arch ornament; Couscous (23 rows) is split by two Or hairlines into "Les classiques", "Pour deux" and "À la carte" **only if the owner approves such grouping**; by default the original order is kept without sub-headings. Photo 09 sits as an arch card beside "Les tajines" (columns 10–12, sticky inside its category).
- **Thé à la menthe:** two columns: the tea arch (259×347, 1x) and the two prices (« Petite théière 6,90 € », « Grande théière 9,90 € ») with « Café 3,50 € », Cormorant italic line from the owner's text « notre succulent thé à la menthe… ». The wine panel sits beside it under « Nos vins maghrébins et français » with the original sentence.
- **Réserver (Ébène):** left 5 columns: H2, the owner's Zenchef text, the group rule (« Pour des groupes de 10 personnes ou plus, merci de nous appeler au 071 39 31 02 pendant les heures d'ouverture »), phone button, takeaway line. Right 7 columns: the Zenchef widget in the arch container.
- **Avis (Cuir):** three 440 px cards visible; scroll-snap row with arrow buttons (44×44) and keyboard support; above it the Google 4.3★/795 figure and the three Tripadvisor testimonials from the old site.
- **Infos:** three columns: Hours block, address + embedded Google map (arch mask 4:5) + route link, and « Bon à savoir » (takeaway, no delivery, groups of 10+, wheelchair access, cards, Wi-Fi, terrace per the review sites; each tagged with its source in the spec only).
- **Footer:** 3 columns, logo, KBO number.
- **Hover equivalents:** all hover behaviours (leaf spring, arch lift, cursor ring, magnetic buttons) are enhancements; each has a visible state on focus.

### 8.2 iPad 768–1024px (preview 820×1180 portrait and 1180×820 landscape): « Le livret »: a booklet of full-width sheets with a bottom tab bar

- **Grid:** 8 columns, margin 40, gutter 24 (portrait). Landscape 1180×820 keeps the 8-column grid but uses two-up spreads (text left, image right) so each sheet fits 820 px height.
- **Nav:** 64 px top bar (logo, phone, "Réserver"); the section links live in a **floating bottom tab bar** (5 icons-with-labels: Histoire, Salles, Carte, Avis, Infos; 64 high, rounded-top ogee shape, safe-area padded) so a thumb on either side reaches everything. No hover anywhere.
- **Hero:** pinned 360 vh. **Portrait: 3 leaves** of 200×560 (flat width 600) centred, H1 56/62 under the screen. **Landscape: 5 leaves** of 190×480, H1 left, screen right. Tap a leaf to open it alone; drag to scrub (Section 6).
- **Histoire:** single column in portrait (text, then the arch photo 07 at 400 px, then marquees); two-up in landscape.
- **Salles:** a horizontal **snap carousel** of arch cards (cards 360 px wide in portrait, 420 in landscape) with dots; the Terrasse typographic card is last.
- **La carte:** one column of rows on Crème paper (two columns from 900 px landscape). The category chips stick under the top bar at 64 px and also act as the "index"; a **tap-to-expand "Voir tout"** is not used (full lists always visible).
- **Thé / cave:** side by side in landscape, stacked in portrait; images stay at 1x (no upscaling).
- **Avis:** two cards visible in landscape, 1.2 in portrait (peek), snap scrolling.
- **Réserver:** the widget fills the width (max 640); phone button under it.
- **Infos:** hours block and map side by side in landscape; stacked in portrait.
- **Centrepiece adaptation:** 3 leaves in portrait, 5 in landscape; no pointer parallax; idle breathing kept; haptic-free; `touch-action: pan-y`.
- **Tap equivalents:** the arch-card hover caption becomes always-visible text under the image; the cursor ring is removed; the magnetic button effect is off; chips and tabs have 44 × 44 tap targets.

### 8.3 Phone ≤767px (preview 390×844): « Le paravent de poche »: a single thumb-friendly column with a bottom action bar

- **Grid:** 4 columns, margin 20, gutter 16. One column everywhere.
- **Nav:** 56 px top bar (logo 88 px, burger). **Bottom action bar** (56 px) is always visible: "Appeler" (`tel:+3271393102`) and "Réserver" (anchor to the widget). The burger opens a full-height arch sheet with the six links at Cormorant 34/40.
- **Hero:** pinned 300 vh, **3 leaves** of 30 vw by 400, centred; H1 40/46 sits under the screen; buttons are full width (56 high). At 390×844 the screen occupies ~50 % of the height so the H1 and buttons stay on screen during the whole unfold.
- **Marquees:** the two rows stack at 34 px and 20 px, speed 40 px/s.
- **Histoire:** text first (body 16/26), arch photo 07 below at 100 % width (max 360 px, 1x) with a 6 px gold frame, then the stats as a **2 × 2 grid**.
- **Salles:** snap carousel, card 78 vw, peek of the next card.
- **La carte:** category chips in a sticky horizontal scroller at 56 px under the bar; rows are one column; price right-aligned on the name line; descriptions 15/22. Photo 09 sits as a full-width arch card at the head of "Les tajines". Lunch ticket 100 % width at the top of the section.
- **Thé / cave:** tea arch 259 px centred, price lines under it; wine panel stacked after.
- **Avis:** snap carousel, card 86 vw, name and source under each quote; dots below. The Google summary line is above the carousel.
- **Réserver:** phone button first (people on phones call), then the widget (min-height 720).
- **Infos:** hours first (today highlighted), then address with a **« Itinéraire »** button (opens the maps app), map embed lazy, « Bon à savoir » as a simple list.
- **Centrepiece adaptation:** 3 leaves, simpler shading (single overlay), no idle sweep on low-power devices; tap a leaf to open it, drag to scrub.
- **Tap equivalents:** no hover states; focus/active states use a 98 % scale press feedback; the call button is the only sticky primary action.

## 9. Content inventory (French; nothing invented; everything below is from the old site unless tagged)

### 9.1 Page structure proposed (one long page with anchors, as the old site, plus a separate printable `/carte` route)
1. **Accueil** (pinned paravent): logo, 071/39 31 02, « Nourriture savoureuse pour des occasions spéciales. », « Le meilleur couscous de la région près de chez vous. », address, hours line, button « Réserver votre table ».
2. **Histoire** (« À propos de nous ») with instruments + spices marquees and the stats strip.
3. **Salles** (Salle 1, Salle 2, Salle 3, Terrasse: names from the Zenchef widget).
4. **Notre carte** (« N0TRE CARTE » corrected): 6 categories, 64 priced entries + « Menu lunch ».
5. **Thé à la menthe et vins** (from the story text and the tea/coffee prices).
6. **Réserver une table** (Zenchef rid 382490, phone, groups of 10+).
7. **Témoignages / Avis** (the three site testimonials + Google/Tripadvisor quotes).
8. **Infos / Contact** (hours, address, map, e-mail, form, socials, enterprise number).
9. Footer (newsletter box optional; privacy link required).

Old-site text blocks, verbatim from the pack (hero and about):

### Hero text (verbatim)
> Restaurant Agadir
> 071/39 31 02
> Nourriture Savoureuse Pour Des Occasions Spéciales.
> Le meilleur couscous de la région près de chez vous.
> Rue des sablières 7 Châtelet
> Le restaurant est ouvert du mercredi au dimanche de 12:00 à 14:30 et de 18:00 à 22:30
> Le vendredi uniquement de 18:00 à 22:00
> [Réserver votre table]

### Story / about (verbatim, "À propos de nous")
> Depuis de nombreuses années, le restaurant Agadir vous propose une cuisine basée sur les spécialités marocaines traditionnelles. Véritable institution dans la région, venez découvrir dans une ambiance chaleureuse des plats authentiques et familiaux.
> Toute l'équipe est prête à vous accueillir et n'attend plus que vous ! La recette d'un beau moment culinaire c'est au Restaurant Agadir.
> Un peu d'aoud, de derbouka, de kanoun, de mizmar, de nay, de sagattes et de rababa dans les oreilles…
> Ajoutez à cela des assiettes remplies d'épices comme la cannelle, la coriandre, le ras el hanout, le cumin ou le safran… Et vous voilà plongés au cœur de l'ambiance orientale du Restaurant Agadir. Dans une ambiance décontractée et un décor typique vous découvrirez la véritable gastronomie marocaine dans toute sa splendeur.
> Le couscous et ses diverses grillades ( brochettes merguez, côtes d'agneau gigot etc...), riche en légumes et raffiné, nos tajines salées ou sucrées, nos méchouis: une épaule d'agneau entière , nos diverses bricks ( thon, fruit de mer, oeuf, poulet ...) , nos vins maghrébins et français spécialement sélectionnés pour vous accompagner durant votre menu et sans oublier notre succulent thé à la menthe....
> Enfin bref un moment de détente garanti et un plaisir gustatif inégalé.
> BIENVENUE ET BON APPETIT !!!
> Ps: aoud, derbouka, kanoun, mizmar, nay, sagattes et rababa sont des instruments de musique orientale.

Promo band: "Un délicieux couscous ou un délicieux tajine pour éveiller vos papilles", with buttons "Contactez-Nous Maintenant" and "Réservez maintenant".

Meta description: "le restaurant agadir depuis 30 ans à Chatelet vous propose le meilleur couscous de la région, des légumes frais et de la viande de..."
- Tripadvisor's owner-written "About" says "depuis 28ans à Châtelet".
- Facebook (via search snippet): "Implanté depuis plus de 30 ans à Châtelet".
- KBO: company started 22 Feb 1989.

### 9.2 The old site's promo band and short lines
- Promo band: « Un délicieux couscous ou un délicieux tajine pour éveiller vos papilles » with buttons « Contactez-Nous Maintenant » and « Réservez maintenant » (old wording; new buttons: « Appeler » / « Réserver »).
- Section slogans: under « N0TRE CARTE »: « Le meilleur couscous de la région ».
- Footer: « Copyright © 2026 », newsletter « S'abonner », GDPR link (see flag 17).

### 9.3 The complete priced menu (all items, all prices; verified against the live page on 9 Dec 2026)

Count: **Couscous 23 · Entrées froides 9 · Entrées chaudes 12 · Les tajines 6 · Desserts 11 · Thé et café 3 = 64 entries, every one with a price**, plus the lunch menu. Source file: `menu-live-2026-12-09.json` (same folder as this DESIGN.md). Names and descriptions below are the old site's, character for character (apostrophes normalised to ’), prices as published (the site shows two decimals; the new site writes them with a comma, e.g. 40,90 €).

| Catégorie | Plat (nom exact de la carte) | Description (exacte) | Prix |
|---|---|---|---|
| Couscous | Méchoui | 1,2 kg (épaule d’agneau entière, 30 minutes d’attente pour la préparation) | 40,90 € |
| Couscous | Méchoui 2 couverts | – | 54,90 € |
| Couscous | ½ Méchoui | – | 29,90 € |
| Couscous | Royal | 1brochette d’agneau,1 côte d’agneau, 1 cuisse de poulet, 1 merguez, 1 tranche de jarret d’agneau | 31,90 € |
| Couscous | Plateau Pacha 2 couverts ( Ex Royal 2 couverts) | Royal+1merguez+1cote d’agneau+1 morceau de viande mijotée) | 49,90 € |
| Couscous | Grillades | 1brochette de bœuf, 2 côtes d’agneau, 1 brochette de poulet, 1 merguez, 1 kefta | 31,90 € |
| Couscous | Plateau Impérial pour 2 couverts (Ex Grillades 2 couverts) | grillade+ 1 brochette de kefta+ 1 brochette de poulet+ 1merguez | 49,90 € |
| Couscous | Gigot | tranche de gigot d'agneau grillée | 23,90 € |
| Couscous | Ragout | souris d’agneau mijotée | 23,90 € |
| Couscous | Tranche d’agneau de lait à la marocaine | Accompagné d’une sauce aux oignons confits et raisins | 26,90 € |
| Couscous | Côtes d’agneau | – | 26,00 € |
| Couscous | Kefta | viande hachée grillée pur bœuf à la coriandre et au cumin | 20,90 € |
| Couscous | Poulet 1/2 poulet | – | 19,90 € |
| Couscous | Merguez maison | – | 19,90 € |
| Couscous | Brochettes agneau ( grandes brochettes 2 pièces) | Brochette d'agneau supplémentaire 4.90€ | 25,90 € |
| Couscous | Brochettes d’agneau (5 petites brochettes) | Petite brochette d'agneau supplémentaire: 1.90€ | 19,90 € |
| Couscous | Brochettes de bœuf | brochette de boeuf supplémentaiRE 4.90€ | 25,90 € |
| Couscous | Trio de brochettes (agneau, boeuf et poulet) | – | 27,90 € |
| Couscous | Brochettes de volaille (filet de poulet grillé) | – | 19,90 € |
| Couscous | Brochettes de volaille (mini pilons grillés) | – | 18,00 € |
| Couscous | Côte à l’os (+ ou - 600 gr) | – | 36,00 € |
| Couscous | Couscous adulte sans viande | Couscous semoule et légumes | 15,00 € |
| Couscous | Couscous Enfants – de 12 ans Viande au choix en portion enfant | – | 14,00 € |
| Entrées Froides | Salade Maison | – | 11,90 € |
| Entrées Froides | Salade Merguez | – | 10,90 € |
| Entrées Froides | Salade tunisienne | – | 11,90 € |
| Entrées Froides | Tomate crevettes grises | – | 16,90 € |
| Entrées Froides | Tomate crevettes grises en plat | – | 27,90 € |
| Entrées Froides | Tomate crevettes roses | – | 14,90 € |
| Entrées Froides | Cœurs d’artichauts | – | 10,90 € |
| Entrées Froides | Cœurs de palmiers | – | 10,90 € |
| Entrées Froides | Salade mixte | – | 6,50 € |
| Entrées Chaudes | Doigts de Fatima | Viande Hachée pur Boeuf enrobée d'une pâte croustillante le tout nappé de sauce tomate et gratiné | 11,90 € |
| Entrées Chaudes | Brick à l’œuf | – | 10,90 € |
| Entrées Chaudes | Brick au Thon | – | 11,90 € |
| Entrées Chaudes | Merguez orientales | – | 15,90 € |
| Entrées Chaudes | Crevettes orientales | – | 15,90 € |
| Entrées Chaudes | Scampis aux petits légumes | – | 16,90 € |
| Entrées Chaudes | Scampis à l’ail | – | 16,90 € |
| Entrées Chaudes | Cuisses de grenouille | – | 16,90 € |
| Entrées Chaudes | Cassolette de fruits de mer | – | 16,90 € |
| Entrées Chaudes | Gambas grillées (parfumées à l’huile d’olive) | – | 16,90 € |
| Entrées Chaudes | Calamars maison | – | 16,90 € |
| Entrées Chaudes | Sardines grillées | – | 15,50 € |
| Les Tajines | Tagine d’agneau aux légumes | – | 25,90 € |
| Les Tajines | Tagine de bœuf aux légumes | – | 25,90 € |
| Les Tajines | Tagine de poulet aux légumes ou aux citrons confits et olives | – | 25,90 € |
| Les Tajines | Tajine aux légumes de saison | – | 20,00 € |
| Les Tajines | Tagine d’agneau aux pruneaux | – | 25,90 € |
| Les Tajines | Tagine de bœuf aux pruneaux | – | 25,90 € |
| Desserts | Assortiment de Pâtisseries | – | 9,90 € |
| Desserts | Baklawa | Triangle de pâte feuilletée au miel et farci d'amandes et noix pilées | 9,50 € |
| Desserts | Kataïf | Cheveux d'ange au miel et farci d'amandes et noix pilées | 9,50 € |
| Desserts | Crêpe Moustapha | – | 9,90 € |
| Desserts | Crêpe Moustapha Flambée | – | 11,90 € |
| Desserts | Crème brûlée | – | 9,50 € |
| Desserts | Dame Blanche | – | 9,90 € |
| Desserts | Dame Noire | – | 9,90 € |
| Desserts | Brésilienne | – | 10,90 € |
| Desserts | Orange givrée | – | 9,90 € |
| Desserts | Sorbets : Citron - Framboise - Mangue- Fruits de la Passion | – | 9,90 € |
| Thé et Café | Thé à la Menthe Petite théière | – | 6,90 € |
| Thé et Café | Thé à la menthe Grande théière | – | 9,90 € |
| Thé et Café | Café | – | 3,50 € |

**Menu lunch** — price **18,90 €**. Verbatim: « Servi uniquement les midis sauf les weekends et les jours fériés ». Content: « Plat au choix couscous: - Brochettes de poulet - Brochettes d'agneau ou de boeuf - Kefta - Ragoût » / « Une boisson au choix ».

**Typographic fixes proposed for the client's sign-off (nothing changes without OK; prices untouched):** « 1brochette » → « 1 brochette », « 1merguez » → « 1 merguez », « 1cote » → « 1 côte », « Ragout » → « Ragoût », « supplémentaiRE » → « supplémentaire », « Tagine »/« Tajine » → one spelling, « boeuf » → « bœuf », stray spaces and the unmatched parenthesis in « Plateau Pacha 2 couverts ( Ex Royal 2 couverts) ».

**Menu display rules:** keep the owner's order inside each category; show « 2 couverts » items with a small Rouge chaise « 2 pers. » tag **only** where the name already says 2 couverts; never merge or rename dishes; the « Plat à emporter » line is a note, not a price.

Menu price conflicts in other sources:
- A Google review by M. Kammachi (about 20 Nov 2026) says "le menu lunch à 19,99". The site says 18.90 €.
- A search snippet of the SITE123 page showed Méchoui 36.90 €. The live page says 40.90 €.
- lacarte.menu lists old or jumbled prices (Méchoui 1,2Kg 39 €, Méchoui 2 Couverts 29 €, Petite Théière 3 €), so it isn't reliable.
- A Tripadvisor photo caption mentions "Le menu à 12,90€ : 1 brochette avec 5 morceaux d'agneau, semoule et le bouillon légumes" (old).

### 9.4 What is missing (not invented)
- **No drinks list** (wine, beer, soft drinks): only the story text's « vins maghrébins et français » and mint tea / coffee prices.
- **No allergen information, no vegetarian/halal labelling, no children's menu beyond « Couscous Enfants – de 12 ans », no gift-card or private-dining details** (Tripadvisor lists gift cards and private dining as features; no terms are given).
- **No photos of the façade, the food (except one tajine) or the team.**
- **No team names, no owner story**; KBO names a director only for the company, which is not a brand story.
- **No payment-method statement** from the owner.
- **No date or closing banner** is live; see flag 9.

### 9.5 Practical block (all from the pack's contact section; conflicts in the appendix)
Address **Rue des Sablières 7, 6200 Châtelet, Belgique** · **071/39 31 02** (+32 71 39 31 02) · **info@agadir.be** · Enterprise number **BE0436866818** · Facebook https://www.facebook.com/restaurant.agadir.chatelet · Instagram https://www.instagram.com/resto_agadir/ · Tripadvisor review page · Google Maps cid 17952345366750497376 (4.3★, 795 avis, 9 Dec 2026) · Zenchef rid 382490 (rooms: Salle 1, Salle 2, Salle 3, Terrasse; groups of 10+ call).

## 10. Reviews, copied verbatim from the research pack (Section 3 of the pack)

Use on the site as unedited quotes with the name and source as given. The pack's note: every Restaurant Guru-republished Google review on its page 1 is marked 5★; Tripadvisor stars are given where the snippet had them. The critical remark (MICHELE D, 4/5, about the price of wine) is included here for completeness; whether it appears on the public site is the client's editorial choice (never edit a quote).

## 3. Reviews (verbatim)

**Overall ratings:**
- **Google: 4.3/5, 795 reviews** (Google Maps embed, 9 Dec 2026; Restaurant Guru also lists Google 4.3 with 795).
- Tripadvisor: 3.9/5, 98–100 reviews (search snippets).
- Facebook: 5/5, 65 reviews (Restaurant Guru).
- Tablebooker/Zenchef: 9.2/10, 381 reviews (search snippet).

Google Maps reviews can't be read directly from the shell. The quotes below are **Google reviews republished by Restaurant Guru**, https://t.restaurantguru.ru/Agadir-Charleroi/reviews (fetched 7 and 9 Dec 2026). Every review on page 1 is marked `data-score="5"`. Dates are relative on RG, so I've converted them to approximate calendar dates.

**Recent positive Google reviews (via Restaurant Guru):**

1. **M. Kammachi**, 5★, about 20 Nov 2026 ("19 jours plus tôt", 9 Dec). Source: Google via Restaurant Guru.
   > Chouette restaurant pour manger un couscous ou un tajine le menu lunch à 19,99 avec un couscous au choix merguez kefta brochette de veau brochette de bœuf poulet ,.. avec un soft au choix et j'ai pris la brochette de veau c'était simplement succulent avec une petite théière de thé.

2. **Fanny Spiteri**, 5★, about 15 Nov 2026 ("24 jours plus tôt", 9 Dec). Source: Google via Restaurant Guru.
   > Cuisine excellente et personnel très gentil.  Je recommande.

3. **Kris L**, 5★, about 8 Nov 2026 ("29 jours plus tôt", 7 Dec). Source: Google via Restaurant Guru.
   > Tres tres bien,le couscous au top,la tagine magnifique,le mechoui un delice de même toute les viandes que j'ai manger.  Le service a l'ecoute sympa et arrangeant.  Bien sur que j'y retournerai.

4. **sandra outtier**, 5★, about a month before (Oct/Nov 2026). Source: Google via Restaurant Guru.
   > Très bon restaurant, couscous le meilleur que j'ai mangé.

5. **Hanane Hassani**, 5★, about a month before (Oct/Nov 2026). Source: Google via Restaurant Guru. Recommended dish: Couscous Royal.
   > Une très belle découverte, ou plutôt une adresse qu'on ne peut que recommander ! Le repas était absolument délicieux, tout était parfait, de l'entrée au dessert ! ️ Des plats savoureux, une belle présentation et une qualité au rendez-vous. Un grand bravo également au personnel, qui est vraiment au top : accueillant, souriant, chaleureux et aux petits soins avec les clients. On s'y sent bien, on mange bien et on passe un excellent moment, et c'est exactement ce qu'on recherche quand on va au restaurant ! Un grand merci à toute l'équipe pour votre accueil et votre gentillesse. Ne changez rien, vous êtes au top ! Je recommande le restaurant Agadir à Châtelet les yeux fermés ! On reviendra avec grand plaisir !

6. **Raniya Dn**, 5★, about a month before (Oct/Nov 2026). Source: Google via Restaurant Guru.
   > Super soirée au restaurant Agadir. L'accueil est parfait autant que la prise en charge. Pas trop de temps d'attente et la qualité est au rendez-vous ! Je recommande à 100%.

7. **Lecomte Loïs**, 5★, about a month before (Oct/Nov 2026). Source: Google via Restaurant Guru.
   > Toujours aussi bon !  J'y vais depuis des années.

8. **mercedes germeaux**, 5★, about a month before (Oct/Nov 2026). Source: Google via Restaurant Guru. Recommended dish: Bouillon.
   > Delicieux on recommande.

**Negative Google reviews (older), for balance.** Source: Restaurant Guru, "Négatifs en premier" sort:
- **Charles Crickx**, 1★, about 6 months before (mid-2026):
  > La nourriture est bonne , mais quel accueil exécrable ! Première et dernière fois.
- **Tiffany Courtoy**, 1★, about a year before:
  > La nourriture est vraiment très bonne, rien à redire sur la qualité des plats. Malheureusement, l'accueil et le service ne sont pas à la hauteur. […]

  Recurring complaints in older 1★ reviews (2–3 years ago): slow service, cold welcome, and no Bancontact ("paiement bancontact impossible").

**Tripadvisor reviews.** Source: Tripadvisor search snippets. Direct fetch was blocked (403) or timed out.
- **fc320658**, May 2026 (translated from French by Tripadvisor): "always a delight to taste couscous, moreover the staff is friendly and welcoming."
- **Alexandre V**, 5/5, June 2025: "Le couscous était excellent, parfait pour passer du bon moment en famille, c'était charmant et chouette, les serveur son trop sympas et rigole, surtout avec les enfant j'ai passé un merveilleux moment."
- **MICHELE D**, 4/5, March 2025: "Exagération ….. Vin beaucoup trop cher : Sidi Brahim rosé 28 € à la carte. Le même vendu chez Cora : 4,79 € tva.c . …La cuisine rien à dire ,semoule parfaite,qualité des viandes top , et bouillon correct.les portions sont généreuses….."

**Testimonials shown on their own site** (Tripadvisor, undated):
- **raymonde2701** (Gerpinnes): "Vraiment délicieux ! Le couscous à l'Agadir est absolument divin ! Les brochettes d'agneau sont délicieuses et les merguez, d'une qualité exceptionnelle. Bref, nous y retournons toujours avec le même plaisir ! Je vous le conseille vivement !"
- **cznico4225** (Aiseau-Presles): "Dépaysement maghrébin J'y vais avec ma famille depuis des années et je n'ai jamais été déçu. Accueil, nourriture, service,... Tout est parfait. A recommander"
- **fabian s** (Charleroi): "Super moment, Ce n est pas le plus proche restaurant, mais c est un endroit que nous aimons fréquentez. Le bouillon est juste parfumé comme il se doit, la cuisson des légumes est vraiment maitrisée. Par gourmandise, moi j opte pour le Pacha, cela m évite de choisir la viande ...elles y sont toutes ! Bravo, au jeune serveur et sa collègue, un service efficace et discret"

Recommended dishes tagged by Google reviewers: Couscous Royal, Bouillon, Épaule d'agneau, Brochettes de volaille, Couscous Grillades pour 2.

---

## 11. How this demo beats the current site

| Current site (tested 7 and 9 Dec 2026) | This demo |
|---|---|
| Own domain agadir.be is only a **440-byte iframe** around a free SITE123 page; no title, description, viewport or canonical; http returns **HTTP 500** | A real site on agadir.be, https-only with an http → https redirect, proper `<title>`, meta description, canonical, Open Graph card, `LocalBusiness`/`Restaurant` JSON-LD (address, phone, hours, `servesCuisine: Moroccan`, `aggregateRating` 4.3 / 795, `hasMenu`) |
| Hero is a **stock wine-glass photo**; the lunch image is **stock spaghetti**; on phones the hero is a **black void** | The restaurant's own painted dining room is the hero, and the folding screen works on phone |
| **4.1 MB** hero PNG and **2.0 MB** tagine PNG, 141 KB inline CSS, builder JS | ≤ 260 KB hero WebP, lazy images, ≈ 90 KB gzip JS, no builder code |
| Free-builder branding in the tab (SITE123 favicon) | The Agadir tajine-lid logo as favicon and apple-touch icon |
| Bot-check interstitial sometimes served in front of the site | Static hosting with a plain CDN; no challenge page |
| « **N0TRE CARTE** » (zero) four times; typos in menu text | Corrected heading; typos proposed for approval |
| Hours conflict on the same page (Friday 22:00 vs 22:30) | One source-of-truth hours object that feeds the hero line, the hours block, the JSON-LD and the « ouvert maintenant » badge |
| Menu is a flat filter widget; no visual hierarchy, no photos | Sticky category index, paper-style rows with dotted leaders, aligned prices, lunch ticket, tajine and tea photos |
| No drinks or wine list although the text promotes the wine | Honest « Notre cave » block with the original sentence; list added only when the owner supplies it |
| Poor automatic Arabic translation | Not published; human translation required |
| Reservations: embedded widget with no fallback | Zenchef kept (they already use it), plus phone button and group-booking rule next to it |
| Generic template look | One signature object (the paravent), a coherent arch motif, a copper-on-ébène palette from the logo and interior |

## 12. Builder checklist

- [ ] Create `menu.json` from `menu-live-2026-12-09.json` and render **all 64 entries with prices** + the lunch menu; confirm count = 64 + 1 in a test.
- [ ] Apply only the approved typographic fixes; never change a price.
- [ ] Re-encode photo 11 to ≤ 260 KB WebP/AVIF at 1920 px; crop 09 to x 300–1200; crop the two panels of 10; confirm no sticker is visible in any export.
- [ ] Do NOT import 03, 08, 80, 81, 90, 91.
- [ ] Logo 02 only as supplied; favicon from 01/02; request vector from the client.
- [ ] Fonts: Cormorant Garamond 500/600/500i and Jost 400/500/600, Latin + Latin-ext, `display: swap`; tabular lining figures on prices.
- [ ] Palette tokens exactly as Section 2; no body text in Cuivre `#C55A08`; focus ring `#F46530`.
- [ ] Build the SVG `#ogee` clipPath once and reuse it for frames, leaves, cards, tickets.
- [ ] Paravent: five leaves (laptop and iPad landscape), three (iPad portrait, phone); geometry formula from Section 6; both faces; back photo order; reduced-motion static fallback; phone/low-power simplifications.
- [ ] Only one pinned section; Lenis off for reduced motion; ScrollTrigger refresh after fonts and images load.
- [ ] Laptop / iPad / phone layouts as Section 8, including iPad landscape treated as touch (`pointer: coarse`), bottom tab bar (iPad) and bottom action bar (phone).
- [ ] Hours: single config object; default = Google 9 Dec 2026 version; holiday banner component off by default; confirm with the owner.
- [ ] Zenchef widget (rid 382490) lazy-loaded on intersection with a phone fallback; groups-of-10 rule shown.
- [ ] Reviews exactly as in Section 10; no edits, no invented stars.
- [ ] Structured data, canonical, redirects, 404 page, privacy page (text from the owner).
- [ ] Contrast spot-check with the table in Section 2; 44 × 44 minimum tap targets; visible focus; `lang="fr-BE"`.
- [ ] Lighthouse mobile ≥ 90 performance; CLS < 0.05; no console errors.
- [ ] Nothing is published, nobody is contacted: this is a demo for the owner pitch only.

## Appendix A. Old-site and source facts, verbatim from the research pack (builder's source of truth)

### Opening hours (sources conflict)

| Day | Own site, hero | Own site, contact/footer | Google Maps (9 Dec 2026) | Tripadvisor / Tablebooker (Zenchef) |
|---|---|---|---|---|
| Monday | closed (implied) | Fermé le LUNDI et MARDI | Fermé | Fermé |
| Tuesday | closed (implied) | Fermé le LUNDI et MARDI | Fermé | Fermé |
| Wednesday | 12:00–14:30, 18:00–22:30 | 12h00–14h30, 18h–22h30 | 12:00–14:30, 18:00–22:30 | 12:00–14:30, 18:00–23:00 |
| Thursday | 12:00–14:30, 18:00–22:30 | 12h00–14h30, 18h–22h30 | 12:00–14:30, 18:00–22:30 | 12:00–14:30, 18:00–23:00 |
| Friday | evening only, **18:00–22:00** | evening only, **18h00–22h30** | evening only, 18:00–22:30 | evening only, 18:00–23:00 |
| Saturday | 12:00–14:30, 18:00–22:30 | 12h00–14h30, 18h–22h30 | 12:00–14:30, **18:00–23:00** | 12:00–14:30, 18:00–23:00 |
| Sunday | 12:00–14:30, 18:00–22:30 | 12h00–14h30, 18h–22h30 | 12:00–14:30, **18:00–23:00** | 12:00–14:30, 18:00–23:00 |

- Restaurant Guru (French) matches Google: Wed–Fri evenings to 22:30, Sat/Sun evenings to 23:00.
- The hero and contact blocks on the same page disagree on Friday's closing time (22:00 vs 22h30).
- **Confirm the hours with the business before publishing.**

### Contact
- **Address:** Rue des Sablières 7, 6200 Châtelet, Belgique. Consistent across all sources.
- **Phone:** 071/39 31 02 (+32 71 39 31 02). Consistent across the own site, Google, Tripadvisor, Restaurant Guru and Zenchef.
  - A stale search snippet showed "071/ 96 33 09" in the reservation text. The live HTML says "071/ 393102".
- **Email:** **info@agadir.be** (own site contact section and footer, mailto link; also in the Zenchef widget text).
  - A stale search snippet showed **agadir.chatelet@gmail.com**. It isn't in the live HTML.
  - MX on agadir.be points to one.com, so info@agadir.be can receive mail.
- **Enterprise number:** BE0436866818 (own site contact section; matches KBO).
- **Booking:**
  - Online through an embedded **Zenchef** widget (section "Réserver une table"): https://bookings.zenchef.com/results?rid=382490
  - Zenchef text: "Simple et rapide réserver à n'importe quelle heure une confirmation immédiate vous sera envoyée ou utiliser notre ligne téléphonique de réservation au 071/ 393102 merci d'avance."
  - Zenchef group note: "Pour des groupes de 10 personnes ou plus, merci de nous appeler au 071 39 31 02 pendant les heures d'ouverture."
  - Zenchef rooms: Salle 1, Salle 2, Salle 3, Terrasse.
- **Contact form** (SITE123): Nom, Téléphone, Adresse e-mail, Message. There's also a newsletter "S'abonner" box in the footer. Neither was submitted.
- **Features** (Restaurant Guru / Tripadvisor): booking, takeaway, outdoor seating/terrace, Wi-Fi, credit cards, wheelchair accessible. Tripadvisor also lists gift cards, private dining and highchairs. The owner's Tripadvisor reply says "Nous ne faisons pas de livraisons, nous assurons seulement les plats à emporter".

### Social links
- Facebook: https://www.facebook.com/restaurant.agadir.chatelet (linked from the site footer). There's also a numeric page https://www.facebook.com/Restaurant-Agadir-727894813905352/ (linked from Restaurant Guru). Search snippets show 1,436 to 1,868 likes.
- Instagram: https://www.instagram.com/resto_agadir/ (linked from the site footer). "Agadir Resto", 476 followers, 34 posts (9 Dec 2026).
- Tripadvisor: https://www.tripadvisor.fr/Restaurant_Review-g1932197-d4082097-Reviews-Agadir_Restaurant-Chatelet_Hainaut_Province_Wallonia.html (3 testimonials on the site link to individual Tripadvisor reviews)
- TikTok: not found.
- Google Maps: https://maps.google.com/?cid=17952345366750497376

### Conflicts between sources (summary)
1. **Email:** info@agadir.be (live site, Zenchef) vs agadir.chatelet@gmail.com (stale search snippet only). Use info@agadir.be.
2. **Hours:** the site's own hero (Friday to 22:00) vs its contact block (Friday to 22h30); Google (Sat/Sun to 23:00) vs the site (22:30). See the table above.
3. **Lunch price:** 18.90 € (site) vs 19,99 (Google review, Nov 2026).
4. **Years in business:** "depuis 30 ans" (site meta), "depuis 28ans" (Tripadvisor), "plus de 30 ans" (Facebook). KBO start date is 1989.
5. **Lead note "many menu items without prices":** not true for the live page (see above).

---

