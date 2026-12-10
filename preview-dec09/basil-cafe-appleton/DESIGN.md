# DESIGN: Basil Café, Appleton, Wisconsin

> Lead: batch H #10 · Pack: /workspace/gunafix-leads/research/basil-cafe-appleton.md · Working files: /workspace/gunafix-leads/research/basil-work/ · Old site: https://xiongvangmee.weebly.com/ (Weebly free subdomain, frozen in May 2016)
> Language: **US English (en-US)**, USD, 12-hour clock.
> Build spec for a private redesign preview. Nothing has been sent to the business; nothing is published.

---

## 0. Pack digest, flags and decisions needed (read first)

| # | Flag | What the builder does |
|---|---|---|
| F1 | **Menu prices on the old site date from 2016** and are far below the 2026 prices on Sluurpy ("Updated 02 Jun 2026", source of that menu not stated). | Each dish keeps two price fields in the data file (price_2016_site, price_2026_sluurpy). **The page shows the 2026 price** where one exists, with a preview chip "price from Sluurpy, Jun 2026 · confirm". Dishes that only exist on the 2016 menu show no price and a small "ask us" tag. Never show the 2016 prices. The mapping is in section 10.5. |
| F2 | **Hours conflict.** Old site: Tue–Fri 11–2 + 4:30 (or 4)–9, Sat 11–9, Sun–Mon closed. Seven current directories (Yelp, Restaurant Guru, Restaurantji, RestaurantJump, Travel Wisconsin, Zmenu, Apple Maps): **closed Sun–Tue; Wed–Fri 11:00 AM–2:00 PM and 4:30 PM–8:00 PM; Sat 12:00 PM–8:00 PM**. | Show the directory hours (several sources agree and match the 2026 review/Instagram evidence), chip "confirm hours". Note in the visit section: "Annual summer break of about two months" (see F3). No live "Open now" badge. |
| F3 | **Annual summer closure** ≈ end of June → early September (a guest review: "they close every summer for 2 months…this year they close on June 30th and don't open until September 9th"; Instagram "excited to be back" after Labor Day). | Add a dismissible note "Summer break: dates to confirm" in the visit section; no dates invented. |
| F4 | **The old site says "four years in the restaurant business"; they opened Feb 2012 (Fox Cities Magazine) / 2011 (Post-Crescent)**. | Do not repeat "four years". Use "since 2012" only if the owner confirms; otherwise omit the year. Press line: "14 years" appears in Fox Cities Magazine Sept 2025: not used as a claim. |
| F5 | **Awards:** the old site stops at 2015 (2013, 2014, 2015). Press says 12 consecutive "Best Asian Food" Golden Forks (Fox Cities Magazine, 31st Golden Fork Awards, 24 Sep 2025) and "21 Golden Fork Awards since its opening" (Post-Crescent, 11 Dec 2024). | Show the three site years as timeline entries and the press lines as attributed quotes ("Fox Cities Magazine, 24 Sep 2025"). Chip "confirm" on the press claims. Do not use their photographs. |
| F6 | **Photo provenance** is mixed: own-site gallery (good), own-site "bg/content" files (several are stock), aggregator files with cartoon watermarks, guest photos. | Strict list in section 6. Everything stock is excluded and listed. |
| F7 | **Dietary honesty:** the menu marks GF/GFR/vegan options but the SinglePlatform menu says the café is NOT a certified gluten-free or nut-free facility; a 1★ review concerns an egg in a "eggless" fried rice. | The menu legend repeats: "GF = gluten free, GFR = gluten free required (tell us) …" exactly as the old site, plus the line "Basil Café is NOT a certified Gluten-Free or Nut-Free Facility" (from the pack, SinglePlatform). Do not add promises ("100% vegan kitchen", "allergy-safe"). |
| F8 | **New since the site was built:** "Sou's Snack Shop" grab-and-go deli (Instagram posts, autumn 2026) and a bar (wine, beer and cocktails are mentioned in guest reviews and on Restaurantji; no bar menu is in the pack). | A small news strip "Grab & Go: Sou's Snack Shop" with chip "from Instagram, confirm"; no menu or prices invented. |
| F9 | Reservation form on the old site has no date/time fields and posts to Weebly. | New form (preview): name, email, phone, party size, date, time, note; on submit it only opens a pre-filled mailto: to basilcafepho@gmail.com in the visitor's own mail app (no server). |
| F10 | Second phone (920) 358-7007 appears in the Instagram bio only. | Not displayed; the main number is (920) 830-6741. |
| F11 | Owner naming: "General Manager: Larry Chomsisengphet" on the old site; press says owner Sue (spelled Sou once) opened it with her brother Larry. | Show only "General Manager: Larry Chomsisengphet" (old site). Family story lines are attributed to the Post-Crescent article. |

---

## 1. Concept and mood

**"The family table."** Basil Café is a Lao-Thai-Vietnamese family restaurant in Appleton, hand-built by a sister and brother: a **hand-painted turquoise sign with a golden leaf**, dark red lacquered walls, a golden Buddha, carved wood reliefs, sticky-rice baskets, wine bottles on a shelf, framed Golden Fork awards, and a leather-sofa lounge. They are vegetarian and vegan friendly, and every dish has a spice level from 1 to 4.

The demo is a **lacquer-red dining room lit by a lantern**: deep red and gold with the sign's jade and navy, serif type that wobbles a little like hand painting, and one object in the middle of the page: a **lazy susan** you can spin, because Lao and Thai meals are shared and family style. Scrolling turns the table; the dish in front rises to meet you.

Mood words: warm, crafted, generous, calm, proud, quietly celebratory (12 awards). Voice: first-person-plural and plain ("Our food reflects our culture, environment, and our values."). No exoticism: no clip-art temples, lotus or airplane crews (those are stock on the old site and are excluded).

---

## 2. Palette (all sampled from their sign, interiors and photos)

| Role | Name | Hex | Where it comes from |
|---|---|---|---|
| Main 1 | Lacquer red | **#5A0000** | Deep red wall behind the golden Buddha (site_content_9961714, sampled #5A0000–#6C0000) and the red lacquer table in the gallery |
| Main 2 | Sign jade | **#5BCEBE** (bright **#89FCD0**) | The turquoise panel of the hand-painted logo sign (site_gallery_5261010: #5BCEBE / #89FCD0; pack gradient #5ACCBD → #99FED2) |
| Main 3 | Temple gold | **#F0C672** (deeper **#D88A42**) | Gold of the Buddha statue (#F0C672, site_gallery_447972) and the sign's golden leaf (#D88A42) |
| Ink | Sign navy | **#000048** | The painted "Basil café" lettering (sampled #000048; pack #01013F–#212262) |
| Support | Burgundy frame | **#720030** | The sign's wooden frame (sampled #720030; pack #790038) |
| Support | Dining glow | **#AC4618** | The orange-lit dining room (site_bg_940959452, sampled #AC4618 / #9F3A12) |
| Support | Lounge wood | **#A87E42** | Wood-panel wall of the lounge (site_gallery_8511271, sampled #A87E42) |
| Light | Lantern cream | **#FCF3DD** | Derived tint: 25% temple gold #F0C672 on white, used for paper surfaces so text on light has a warm base |
Note: the old site's orange #FDA047 / #FE7C00 is a Weebly theme colour and is NOT used.
Balance: lacquer red 40% (hero, susan, footer), lantern cream 30% (menu, reviews), jade 12% (accents, sign, chips), gold 12% (headlines on red, rings, rules), navy/burgundy/wood 6%.
Contrast: gold #F0C672 on #5A0000 ≈ 9:1; lantern cream on #5A0000 ≈ 13:1; navy #000048 on jade #5BCEBE ≈ 10:1; navy on cream ≈ 17:1; jade on #5A0000 ≈ 6.3:1 (text ≥ 18px); gold on cream fails (decorative only). Dining glow and wood are decorative fills, never text.

---

## 3. Typography (Google Fonts, free)

| Role | Font | Axes / weights | Notes |
|---|---|---|---|
| Display | **Fraunces** (variable) | opsz 144, SOFT 100, WONK 1; 600, 800, italic 500 | Its slightly irregular, soft serif echoes the hand-painted lettering of the sign |
| Body / UI | **Figtree** | 400, 500, 600, 700 | Clean, friendly, excellent at small sizes for long menu descriptions |
| Small caps labels | Figtree 700 caps with letter-spacing | | chips, nav, tabs |

### Scale per device
| Token | Laptop ≥1025 (1440) | iPad 768–1024 | Phone ≤767 (390) |
|---|---|---|---|
| H1 "Basil" (Fraunces 800) | clamp(200px, 24vw, 380px) / .8 / ls -0.03em | clamp(180px, 28vw, 280px) | 46vw (~180px) |
| H1 "café" (Fraunces italic 500) | 40% of "Basil" size, overlaps the "l" | same ratio | same ratio |
| H2 | clamp(64px, 7vw, 112px) / .95 / -0.02em | 72px | 44px / 1 |
| H3 | 40px / 1.05 | 34px | 28px |
| Lead | 24px / 1.45 | 21px | 18.5px |
| Body | 18px / 1.65 | 17px / 1.6 | 16.5px / 1.55 |
| Dish name | Fraunces 600 24px / 1.15 | 22px | 20px |
| Dish description | Figtree 15.5px / 1.5 | 15.5px | 15px |
| Price | Fraunces 700 24px tabular | 22px | 20px |
| Nav / label / chip | Figtree 700 12px / ls .18em caps | 12px | 11px |
| Review text | Figtree 17px / 1.6 | 16.5px | 16px |
| Susan caption title | Fraunces 800 italic 64px / .95 | 48px | 34px |
Lining tabular numbers for prices; no all-caps in Fraunces; italics only for "café", dish captions, and quotes.

---

## 4. Spacing, grid, shape

- Base unit 8px: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192.
- Section padding: laptop 128–192px; iPad 96px; phone 64px.
- Grid: laptop 12 columns, max 1360px, margins 64px, gutter 28px; iPad 8 columns, margins 40px, gutter 20px; phone 4 columns, margins 20px, gutter 12px.
- Shapes: **rounded-square** (radius 12%) is the sign's shape and the main container motif for buttons' icons and the hero sign; pills for buttons; cards radius 14px; photos 10px with a 1px gold keyline; the susan and plates are circles.
- Ornament: a **gold double keyline** around feature cards (1px + 1px, 4px apart) inspired by the sign's frame and the carved panels; leaf-shaped divider is NOT used (that would be an illustration).
- Shadows: warm black (rgba(40,0,0,.45) 0 24px 60px) for floating plates and the sign; none on text cards.
- Targets ≥ 48px; focus ring 3px #89FCD0 on dark, 3px #000048 on cream, 2px offset.

---

## 5. Components

**Nav (laptop):** 80px, fixed. Left: "Basil café" wordmark in Fraunces (not the sign photo) 28px gold; centre: Menu · The Table (susan) · Story · Awards · Private Dining · Gallery · Reviews · Visit (Figtree 12px caps); right: pill "CALL (920) 830-6741" (gold fill, navy text) and outline "RESERVE". Transparent over the hero; solid #5A0000 with a gold double rule after 80px scroll.
**Nav (iPad):** 72px: wordmark · CALL pill · menu icon → right drawer 64vw in lacquer red, Fraunces 44px links.
**Nav (phone):** 60px wordmark + menu icon → full-screen red sheet with 11vw Fraunces links; **sticky bottom bar** 64px: CALL · DIRECTIONS · MENU (gold, jade, cream), safe-area aware.
**Buttons:** pills, 48px (phone 52px), Figtree 700 13px caps ls .14em. Solid gold (navy text), solid jade (navy text), outline 2px gold on dark / 2px navy on cream. Hover (laptop): a jade circle expands from the pointer position (clip-path circle, 360ms). Touch: :active scale .97.
**Chips:** GF, GFR, V (vegan), "Vegan version available": rounded 999px, 24px high, Figtree 700 11px; jade fill + navy text; legend always visible at the top of the menu.
**Spice dots:** 4 small circles (10px) per dish that has spice; filled gold = level; legend "Spice levels from: 1 - Mild 2 - Medium 3 - Very Spicy 4 - Asian Spicy" as on the old site. They are informational (no live selector).
**Menu card / row:** laptop two-column cards (cream, gold double keyline, 18px padding), name + chips left, price right; description under; option pills ("Mixed Veggies / Tofu / Chicken / Beef / Pork", "Shrimp") as small outlined pills; iPad single or two-column; phone: accordion by category with 56px rows. Dish photo thumbnails only where a real photo exists.
**Award badge:** the Golden Fork graphic (327×200, site_awards_320190) on a navy tile; year rows in a timeline.
**Review cards:** cream cards with gold double keyline on red sections, navy text; stars in #D88A42; name Figtree 700; source line small caps; same size for all ratings (1★ and 2★ included); long Tokyo Tim review truncated by a "Read full review" expander (the full text stays in the DOM verbatim).
**Hours block:** a cream card: Wed–Fri "11:00 AM – 2:00 PM · 4:30 PM – 8:00 PM", Sat "12:00 PM – 8:00 PM", Sun–Tue "Closed", summer-break note, chip "confirm hours".
**Reserve card:** form per F9 with large inputs (52px), date/time pickers, party-size stepper; note "Parties of 20 or more: please pre-order" (old Private Dining text).
**Footer:** lacquer red, gold double rule; giant "Basil" outlined gold, address, phone, email, hours, Facebook, Instagram, Yelp/TripAdvisor links, "© 2026 Basil Café", preview line "Redesign proposal by GunaFix · not the official site".
**Cursor (fine pointer):** gold dot 12px → jade 72px disc "SPIN" over the susan, "VIEW" over photos. **Lightbox:** deep red 94% overlay, swipe, Esc.

---

## 6. Photo plan (real photos only)

Policy: only the business's own photos. Paths: P = /workspace/gunafix-leads/research/basil-cafe-appleton-photos/ · W = /workspace/gunafix-leads/research/basil-work/. Copy used files into assets/, convert to AVIF/WebP at native size, never upscale > 1.12×, record origin and the ✔/⚠ status in SOURCES.md. **No AI, no stock, no illustrations, no cartoon watermarks.**
Status legend: ✔ own-site upload that is clearly their place/food · ⚠ unsure or third-party-hosted (flagged; the design has a fallback) · ✖ excluded.

### 6.1 Usable photos
| ID | File | Native | What it shows | Status | Where | Crop / treatment | Max display |
|---|---|---|---|---|---|---|---|
| BC-1 | P/site_gallery_5261010_orig.jpg | 797×800 | **The hand-painted logo sign**: jade panel, navy "Basil café", golden leaf, burgundy frame | ✔ | **Hero object** (3D-tilting sign), favicon/touch icon source, footer | Mask with border-radius 12% and scale 1.05 to cut the light corners; no filters | 520px |
| BC-2 | P/site_bg_940959452.jpg | 2000×1500 | The warm orange-lit dining room, wood floor, many tables | ✔ | Hero background (55% lacquer-red overlay, blur 0), Visit section band | Crop 16:9 from the upper two-thirds | 2000px (full-bleed) |
| BC-3 | P/site_content_9961714_orig.jpg | 1066×800 | Golden Buddha statue against the deep red wall (signature decor) | ✔ | Story section hero print | 4:3; shown with respect, no overlay text on the statue | 900px |
| BC-4 | P/site_gallery_447972_orig.jpg | 600×800 | Standing golden Buddha, red wall | ✔ | Gallery (portrait) | 3:4 | 480px |
| BC-5 | P/site_gallery_11471_orig.jpg · site_gallery_1026279_orig.jpg · site_gallery_7875710_orig.jpg · site_gallery_8984376_orig.jpg | 1066×800 each | Dining room views (booths and tables, ceiling lights, statue on a pedestal) | ✔ | Gallery; Visit | 4:3 | 900px |
| BC-6 | P/site_gallery_2287683_orig.jpg | 1066×800 | Long set table in the front dining room | ✔ | **Private Dining** hero | 4:3 | 900px |
| BC-7 | P/site_gallery_8511271_orig.jpg · site_gallery_8701299_orig.jpg | 1100×728 / 1066×800 | Lounge: leather sofas, coffee table, wood-panel wall, bar corner | ✔ | "Lounge" feature + gallery | 3:2 / 4:3 | 900px |
| BC-8 | P/site_gallery_7125425_orig.jpg | 600×800 | Interior with pendant lamps and the bar side | ✔ | Gallery (portrait) | 3:4 | 480px |
| BC-9 | P/site_gallery_4963861_orig.jpg | 1066×800 | Woven sticky-rice basket on a table | ✔ | Story / "sticky rice" print; susan fallback plate | 4:3 | 900px |
| BC-10 | P/site_gallery_5172898_orig.jpg | 800×800 | **Sai Oua** (Lao sausage) with sticky rice in a colourful basket and dipping sauce | ✔ | **Susan plate 1**; Specials feature | square, circle mask | 800px |
| BC-11 | P/site_gallery_409637_orig.jpg | 600×800 | Boba tea in a glass (labelled "Boba Tea") with a candle and bamboo | ✔ | **Susan plate 2**; Drinks | circle mask on the glass; crop square y 15–80% | 600px |
| BC-12 | P/site_gallery_9863486_orig.jpg | 1100×728 | Vietnamese coffee in a phin filter and a fresh young coconut on a red table | ✔ | **Susan plate 3**; Drinks | square crop centred on coffee + coconut | 700px |
| BC-13 | P/site_gallery_8358295_orig.jpg | 1100×728 | Two iced drinks, green chopsticks and napkins on a red table | ✔ | Gallery | 3:2 | 900px |
| BC-14 | P/site_gallery_3094321_orig.jpg | 1068×800 | Wine bottles on the shelf | ✔ | Gallery ("full bar" is mentioned by Restaurantji; caption only "Wine") | 4:3 | 900px |
| BC-15 | P/site_gallery_3509178_orig.jpg and P/site_bg_1968096093.jpg | 1066×800 / 2000×1500 | Framed Golden Fork Award plaques on a shelf | ✔ | **Awards section** hero (use the 2000px version full-bleed with a lacquer-red overlay; fallback the 1066 version) | crop 16:9 | 2000px |
| BC-16 | P/site_gallery_9050733_orig.jpg | 1066×800 | Bowl of green wrapped candies at the counter, dining room behind | ✔ | Gallery | 4:3 | 700px |
| BC-17 | P/site_awards_320190_orig.jpg | 327×200 | "GOLDEN FORK AWARD" graphic | ✔ (award badge, used as such) | Awards badge | on navy tile | 327px (never larger) |
| BC-18 | P/rguru_interior_2025-09.jpg | 1200×1199 | Mango sticky rice in a white square dish (the pack calls it "noodle soup": wrong) with a cartoon chef sticker bottom-right | ⚠ (aggregator-hosted guest photo, Sept 2025) | **Susan plate 4** | Crop y 0–0.72 to remove the sticker (→ 1200×864), then circle mask | 700px |
| BC-19 | P/tripadvisor_basil-cafe.jpg | 1999×1500 | Overhead bowl of orange-broth noodle soup with herbs and bean sprouts, napkin and spoon | ⚠ (TripAdvisor guest photo; the pack calls it "pho" but the broth is orange: caption only "Noodle soups") | **Susan plate 5** | Square crop centred on the bowl; circle mask | 800px |
| BC-20 | P/site_content_8860452_orig.jpg | 736×486 | Minced-meat herb salad with dried chilies and a pile of fresh herbs (looks like Lao laab) | ⚠ (own-site but professional-looking; may be stock) | **Susan plate 6** if the owner confirms; else the plate uses BC-9 | 4:3 → square crop | 600px |
| BC-21 | P/sluurpy_1.jpg | 768×1024 | Carved wood relief lit in red (Sluurpy) | ⚠ (third-party-hosted, plausible guest photo) | Story ornament (optional) | 3:4, dim 20% | 600px |

### 6.2 Reference only (do not place)
P/site_awards_1582273 / 1726410 / 5896125 / 7702939 / 8739696 (Yelp review screenshots 2015–16: their text is quoted from the pack, the screenshots are not used), P/site_awards_1156861.jpg (old Facebook likes widget "3,429 likes"), P/sluurpy_3.jpg (photo of the printed dessert menu page; the pack mislabels it "spring rolls"), P/sluurpy_4.jpg (photo of the printed drinks and desserts menu page: a useful check of what the printed menu says today), P/sluurpy_2.jpg (plated dish with green chopsticks; possible watermark), P/rguru_01…14 (collages from guest photos with cartoon chef watermarks), W/*.html/*.txt/*.png contact sheets.

### 6.3 Excluded: stock or third-party (never use)
P/site_bg_1091607242.jpg (close-up golden Buddha, stock), P/site_bg_130570891.jpg (Thai temple at dusk, stock), P/site_bg_1310339517.jpg (bowl of green curry, stock), **P/site_bg_1663660038.jpg (two flight attendants; EXIF 2010; third-party)**, P/site_bg_1690650167.jpg (soup on a table, stock), P/site_bg_1843947850.jpg (cocktails strip, stock), P/site_bg_910716041.jpeg (golden Buddha statues, Chiang Mai, stock), P/site_bg_996333607.jpg (a "Bánh Xèo" graphic with another brand's logo), P/site_content_1989868.jpg (201×175 spring rolls, tiny/stock-like), P/site_content_8748192_orig.jpg (moody pho bowl: probable stock; flag), P/site_bg_1583497420.jpg (framed carved dragon panel on a red wall: unclear; flag, not used), P/site_content_2689189.jpg / site_content_8272837.jpg / site_content_916169.jpg (small duplicates of gallery images), P/site_bg_328392420.jpg (duplicate of 1968096093). Do not use the Post-Crescent / Fox Cities Magazine press photographs (copyrighted).

### 6.4 Shortage handling
- Strong venue coverage (rooms, decor, sign, awards) but **only 4–6 real dish photos** (Sai Oua, boba, coffee + coconut, plus 3 flagged). The page therefore leans on the venue (red lacquer, gold, the sign) and on type; **dishes are described by text** with photos only where real.
- The susan runs with 3–6 plates (angle = 360 / n): with only the ✔ plates (BC-10, BC-11, BC-12) it shows 3 dish plates + BC-9 (sticky-rice basket) + BC-3 (Buddha crop) + BC-7 (lounge crop) as the "table" objects, so nothing is invented.
- Missing and requested from the owner: current photos of pho, pad kee mao, papaya salad, the Lao specials, the bar/cocktails, exterior and entrance, Sou's Snack Shop.

---

## 7. 3D centrepiece: "The Lazy Susan" (a turntable you spin)

**Idea:** a Lao/Thai meal is shared, so the 3D object is a **revolving table**. A large lacquer disc with a gold rim lies in perspective on a dark table. Round photos of real Basil dishes and objects sit on it like plates. Scrolling (or dragging) spins the disc; the plate that arrives at the front **stands up from the table, faces you and grows**, with its name, description and price beside it, and then lies back down as the next one comes round. Distinct from fan, fold, cube, ring, coverflow, sign, flip and the tile wall / order rail in the other two demos: it is a **horizontal turntable with plates that rise**, not a vertical drum or a deck.

### 7.1 Construction (CSS 3D)
- .susan-stage: height 100svh (pinned), perspective 1500px (phone 1100px), perspective-origin 50% 30%.
- .table: a dark lacquer plane behind (radial-gradient #5A0000 centre → #2a0000 edge) with a faint photographic grain from CSS only (no image); a soft ellipse shadow beneath the disc.
- .disc: width min(80vw, 880px) (iPad portrait 92vw, phone 118vw so it bleeds off the sides), aspect-ratio 1, border-radius 50%, transform: rotateX(60deg) rotateZ(θ), transform-style preserve-3d.
  - Layers: (a) gold rim ring 3% thick (conic-gradient #F0C672 / #D88A42 / #F0C672 with a highlight), (b) a **spice scale ring** just inside the rim: text on a circle (SVG textPath, Figtree 700 12px caps, gold) repeating "1 · MILD   2 · MEDIUM   3 · VERY SPICY   4 · ASIAN SPICY" (the old site's own legend), (c) the disc face: radial-gradient #720030 → #5A0000 with a 1px gold inner circle, (d) a centre hub (12% diameter, gold, small jade ring), (e) 12 gold tick marks.
- .plate × n (n = 3…6): absolutely positioned on a circle of radius 33% of the disc, angle a_i = i × 360/n. Each plate is a circle (diameter 22% of the disc) with the photo (object-fit: cover), 6px gold ring, inner 1px #5A0000 ring, and an under-shadow. Plates are children of .disc so they rotate with it; each plate's inner element counter-rotates by rotateZ(−θ − a_i) so the photo keeps its upright orientation relative to the viewer (the plate does not appear upside down as it travels).
- The **front plate** (the one nearest the viewer, angle ≈ 180° toward the camera) gets class .is-front: its inner element animates from rotateX(0) lying flat to rotateX(−58deg) translateZ(70px) scale 1.55 (so it stands up facing the viewer), with a jade glow ring and steam-free (no fake steam). Transition 0.7s ease "back.out(1.2)" and back in 0.5s.
- Caption card (DOM, outside the disc): name (Fraunces 800 italic), description (verbatim menu text), price chip (F1), chips GF/V, spice dots, button "Find it on the menu". It cross-fades with a masked text slide-up when the front plate changes.
- Plate data (n = 6 with the flagged photos approved):
| i | Photo | Caption name | Caption text (verbatim from the old site) |
|---|---|---|---|
| 0 | BC-10 | Sai Oua | Homemade "Lao Pork Sausage" stuffed with thick cut ground pork, shallots, lemongrass and fresh Thai chilies. Lightly fried and served with sticky rice, and "Jeow Mak Len," a Lao style salsa/dipping sauce. |
| 1 | BC-18 (⚠) | Sticky Rice Mango / Durian (GF) | Short-grained, glutinous, sticky rice, in a sweetened coconut sauce, topped with fresh cut mangos and topped with a sweet and salty coconut drizzle. |
| 2 | BC-12 | Vietnamese Coffee (Hot or Cold) | Traditional slow dripped, mini-French press style, coffee. Dripped over sweetened condensed milk. (the photo also shows a fresh young coconut: second line "Fresh Sweet Young Coconut: Fresh sweet young coconut in the shell. We chop the top off for you to enjoy the delicious and sweet young coconut juice and the tender meat of the coconut as well.") |
| 3 | BC-19 (⚠) | Noodle Soups | Menu names only: Phó (GFR) · Vegan Phó (GFR) · Yellow Egg Noodle Soup (Mee) · Kow Boon (Chicken Curry Rice Noodle Soup) (GF). Line from the old site: "Traditional Vietnamese rice noodle soup, slow boiled over hours, daily, before served." |
| 4 | BC-11 | Boba Tea | Fresh fruit (non-powdered and freshly made) traditional creamy Vietnamese smoothies. Flavors: Strawberry, Mango, Avocado, Jack Fruit, Durian, Lychee, Pineapple, Kiwi, Coconut, Thai Coffee, Thai Tea |
| 5 | BC-20 (⚠) | Basil Cafe Specials | "Lao Style" dishes: Sai Oua · Nam Khao · Sien Savanh · Mok · Nuea Yahng Nahm Thok (names as on the menu) with the line: "Spiciness is adjustable." (laab salad text on the menu) |
If any ⚠ photo is not approved, drop that plate (n shrinks) or replace with BC-9 / BC-7: the engine reads the plate list from a JSON array and recomputes angles.

### 7.2 Scroll behaviour (pinned)
- ScrollTrigger pins .susan-stage for n × 80vh (phone n × 65svh), scrub 0.7. Disc angle θ = −progress × 360° (one revolution per full pass); ScrollTrigger snap to the nearest plate (snap: 1/n, duration 0.5, ease "power2.inOut") so the disc settles with a plate in front.
- Entry: the disc rises from rotateX(80deg) scale .8 to its resting rotateX(60deg) while the plates "pop" in sequence (scale 0 → 1, stagger .08).
- Exit: the disc tilts flat (rotateX → 90deg) and slides down out of view as the menu section's cream background wipes up.
- A thin gold progress arc around the hub shows the progress; counter "2 / 6".

### 7.3 Pointer / drag
- Laptop: dragging the disc spins it with inertia (pointer events + velocity; releases with a 0.9s decay and snaps to the nearest plate); hover on a plate lifts it translateZ 18px with a jade glow; click or Enter = bring that plate to the front. Cursor = jade "SPIN" disc over the susan.
- The stage also tilts ±3° with the pointer (perspective feel).
- Touch: horizontal swipe spins one plate per swipe; tap a plate to bring it forward; native vertical scroll stays free (touch-action: pan-y).

### 7.4 Idle
- When not scrolling or dragging, the disc drifts 1.5°/s clockwise (gsap ticker, paused when the pointer is over the caption card, when the tab is hidden, or off-screen) and the hub glints every 6s; the front plate "breathes" (scale 1.55 ↔ 1.58, 4s).

### 7.5 Responsive behaviour
- **Laptop:** disc 880px at the left/centre, caption card at the right (cols 8–12), pin n × 80vh.
- **iPad portrait 820×1180:** disc 92vw (≈ 755px) top, caption card below (bottom sheet style, 38svh), rotateX 56deg; swipe + scroll; no pointer tilt.
- **iPad landscape 1180×820 (laptop layout, touch):** disc 62svh-limited (max 700px), caption card right; drag/swipe on the disc; no cursor disc.
- **Phone:** disc 118vw (cropped at the sides by overflow hidden), rotateX 54deg, plates 26% diameter, caption card under the disc (white-cream card, 2-line description clamped with "more"); swipe to rotate; pin n × 65svh; the spice ring text hidden (decorative) to save paint.

### 7.6 Reduced motion and fallback
- prefers-reduced-motion or no CSS 3D: no pin, no spin. The susan becomes a **3 × 2 grid of circular plates** (photo + caption beneath, each linking to its menu entry). The hero sign does not tilt. Disc and rim are drawn flat as a decorative circle behind the grid (optional).

---

## 8. Motion system

- **Lenis** (cdn.jsdelivr.net/npm/lenis@1.1.20, defer): lerp 0.09, smoothWheel true, syncTouch false; anchors via lenis.scrollTo(offset −80, 1.4s). Hook: lenis.on("scroll", ScrollTrigger.update); gsap.ticker drives lenis.raf; lagSmoothing(0).
- **GSAP 3.12.5 + ScrollTrigger** and **SplitType 0.3.4** via CDN, defer.
- **Headline reveal:** chars of Fraunces display slide up from a mask (110% → 0), stagger .035, 1.2s expo.out; "café" fades in italic with a 6° rotation settle.
- **Hero layers (laptop):** back: BC-2 dining room, parallax 0.12×, overlay lacquer red 55%; mid: gigantic "Basil" (gold) with "café" (jade italic) overlapping; front: the **sign BC-1** (CSS 3D tilt following the pointer ±10°, floats ±8px sine 7s, casts a moving shadow) overlapping the end of "Basil" so type is both behind and in front (the sign sits in front of "l", behind "café");
- **Marquee:** giant outlined Fraunces italic (gold stroke 2px) "Best Asian Food ✦ Most Vegetarian Friendly ✦ Thai · Lao · Vietnamese ✦ Vegan friendly ✦ Pho ✦ Papaya salad ✦ Boba" 70s loop, direction follows scroll velocity. Under the hero and above the footer. Wording only uses the old site's own phrases ("Best Asian Food", "Most Vegetarian Friendly", dish names).
- **Pinned section:** the Lazy Susan (section 7). A light second pin: the **awards ribbon**: "12" counts up from 1 to 12 in the Awards section while the Golden Fork plaques image BC-15 slow-zooms (laptop only, 100vh pin).
- **Menu transitions:** category switch = a lacquer-red curtain half-height wipe left→right (0.45s) revealing cream cards (stagger .04); cursor-reactive menu on laptop: hovering a category shows a floating circular preview of the category's real photo (Specials → BC-10, Drinks → BC-12, Desserts → BC-18 ⚠) following the cursor; touch: tap expands thumbnail.
- **Page transition:** first visit "lantern curtain": the screen starts lacquer red with the sign BC-1 centred (240px) fading in; two red panels slide apart like double doors in 0.9s revealing the hero. Once per session.
- **Image reveals:** gallery photos open from a circle clip-path (circle(0%) → circle(75%)) 0.9s with a 6% scale settle; stagger .08.
- **Idle floats:** sign float; plate breathing; gold hub glint. 
- **Reduced motion:** Lenis off; no curtain; no pin; no parallax; marquee static; split-text off; sign static; circle reveals replaced by a 150ms fade; the susan becomes the grid (7.6).
- **Performance budget:** LCP = hero H1; JS < 160KB gz; hero background served 1600w AVIF; all other photos lazy; ≤ 6 plates, no filters/backdrop-filter on 3D layers; will-change only during animation; ≥ 55fps on iPhone 12 / iPad 9; avoid animating box-shadow (use pre-blurred shadow elements with opacity).

---

## 9. Layout per device

Breakpoints by width. **Laptop ≥1025px** (1440×900). **iPad 768–1024px** (820×1180 portrait; 1024×768 landscape). **iPad landscape 1180×820** is ≥1025px and uses the laptop grid with touch rules (pointer: coarse: no cursor, no hover-only content, svh units, drag on the susan). **Phone ≤767px** (390×844).

### 9.1 Laptop
- **Hero (100svh):** BC-2 as background; "Basil" 24vw gold at left-bottom, "café" jade italic overlapping; sign BC-1 (440–520px) right-centre tilting; kicker "Authentic Thai, Lao, and Vietnamese" (the old About line); lead: "We are vegetarian and vegan friendly." ; buttons CALL, VIEW THE MENU, RESERVE; award ribbon bottom-left (small): "Best Asian Food · Fox Cities Magazine Golden Fork" with chip; scroll cue. Marquee at the bottom.
- **The Table (pinned susan)**, 480vh for 6 plates.
- **Menu:** 12 cols: left sticky category list (Fraunces italic 28px: Specials, Appetizers, Soups, Salads, House Specialties, Vegetables, Rice, Noodle Soups, Stir Fry Noodles, Desserts, Drinks) with hover photo previews; right: two columns of cards; top: legend (GF/GFR/V + spice levels) and the dietary disclaimer (F7). Buttons: "Download current menu" is NOT offered (no official PDF in pack).
- **Story (cream):** BC-3 Buddha print large (cols 1–6) with parallax; text at right: About Us text verbatim (10.2) + press story attributed; BC-9 and BC-21 small prints overlapping.
- **Awards (red, pinned 100vh):** BC-15 full-bleed behind a tinted overlay; left the count-up "12"; right timeline: 2013, 2014, 2015 (site) and 2024, 2025 (press, chips) with the Golden Fork badge BC-17.
- **Vegetarian & vegan friendly:** a split strip: "We are vegetarian and vegan friendly." + "100% Vegan based Phó broth" + vegan papaya salad "Vegan Version Available" + jade chips; no photo required.
- **Private Dining / Reserve:** left BC-6 print + text verbatim (10.2); right reserve form card.
- **Gallery:** circular-reveal mosaic of 14 photos (BC-3,4,5,6,7,8,9,13,14,16…), hover zoom; click lightbox.
- **Reviews:** left sticky score block ("4.7★ on Google · 900+ reviews"; Yelp 4.3; TripAdvisor 4.5: counts per section 11), right masonry of 10 + 2 + 3 cards.
- **Visit:** BC-2 band; hours card, address, phone, email, General Manager, map (OSM embed, 460px), Facebook/Instagram/Yelp/TripAdvisor links, "Get directions" (Google Maps link built from the pack's coordinates 44.27522,-88.41617), summer note.
- **Footer.**

### 9.2 iPad (768–1024px)
- **Nav** 72px + drawer.
- **Hero portrait:** stacked: sign BC-1 (420px) centred on top over BC-2 (red overlay), "Basil" 28vw below overlapping the sign's lower edge ("café" overlaps), lead, three pills in a row; marquee. Landscape 1024×768: two columns (type left 55%, sign right).
- **Susan:** per 7.5.
- **Menu:** sticky chip row under the nav; single column of cards in two columns ≥ 820px; tap a category: red curtain wipe; tap-to-expand thumbnails.
- **Story:** BC-3 full-width print on top, text below in two columns.
- **Awards:** not pinned: BC-15 band with count-up on scroll-in, timeline below.
- **Private dining:** two columns (print | form) in landscape; stacked in portrait.
- **Gallery:** 3 columns; **Reviews:** 2 columns; **Visit:** two columns (info | map).
- Hover → tap everywhere; sign tilt replaced by a slow auto-sway (±4°).

### 9.3 Phone (≤767px, 390×844)
- **Nav** 60px + full-screen sheet + sticky bottom bar (CALL · DIRECTIONS · MENU).
- **Hero:** BC-2 background; sign BC-1 (62vw) centred above; "Basil" 46vw gold, "café" jade italic overlapping the "l"; kicker + lead (2 lines); two full-width pills (CALL / MENU), small chip row "Thai · Lao · Vietnamese".
- **Susan:** disc 118vw, caption card below, swipe to rotate, 65svh per plate.
- **Menu:** chip row sticky; accordion per category; rows 56px; price and chips right; description clamped to 3 lines with "more"; legend at the top as a collapsible.
- **Story:** BC-3 full-bleed top, text, then a swipe pair of prints.
- **Awards:** vertical timeline; count-up "12"; badge.
- **Private Dining:** print, text, form (52px fields).
- **Gallery:** 2 columns + "more"; **Reviews:** snap carousel (84vw cards) with source chips; **Visit:** stacked cards, map 260px, hours as accordion, big tel button.
- No parallax; marquee at 16vw; curtain 0.6s.

---

## 10. Content inventory (original language: English; menu text verbatim from the old site)

### 10.1 Section map
| Section | Content (source) |
|---|---|
| Nav | Home, About Us, Gallery, Awards, Full Menu, Appetizers, Lunch/ Dinner Entrees, Desserts/ Soft Drinks, Private Dining, Reserve Today, Contact Us (old nav) → new nav in section 5 maps them: Menu = Full Menu + Appetizers + Entrees + Desserts/Soft Drinks (single menu), Story = About Us, Reserve = Reserve Today / Contact |
| Hero | "Basil Café" · "The Ultimate Dining Experience" · "At Basil Cafe, we are passionate about creating a remarkable and exceptional dining experience that promises to deliver the best South Eastern Asian food to your area with a comfortable atmosphere. We take pride in using high quality food and ingredients just for you!" · "Come dine with us today!" · "Basil Café is an authentic Thai, Lao, and Vietnamese restaurant that serves authentic South East Asian dishes." |
| About | About Us text (below) |
| Menu | 10.3 (+ F1 prices) |
| Awards | Awards page text and years (below) + press (flagged) |
| Private dining | Private Dining text (below); capacity 45–50; pre-order for 20+; set-up with additional fees |
| Reserve | Reserve Today text (below) |
| Contact | Address 1513 North Richmond Street, Appleton, WI 54911 · Phone (920) 830-6741 · Email basilcafepho@gmail.com · General Manager: Larry Chomsisengphet |
| Social | Facebook https://www.facebook.com/basilcafepho/ · Instagram https://www.instagram.com/basilcafepho/ · Yelp http://www.yelp.com/biz/basil-cafe-appleton-2 · TripAdvisor https://www.tripadvisor.com/Restaurant_Review-g30330-d2652655-Reviews-Basil_Cafe-Appleton_Wisconsin.html · SinglePlatform menu (dead, HTTP 500) not linked |
| Services | Dine-in; take-out and delivery per directories (Yelp) — chip "confirm"; no online ordering on the old site; catering/family-style via Private Dining |
| Jobs | None on the old site: not shown |
| Footer | © 2026, social links; the old site's footer is the Weebly ad: removed |

### 10.2 Page texts, verbatim (old site)
Reference map: the blocks below are the verbatim text of each old page; **10.2** = these blocks; **10.3** = menu; **10.4** = pack data on hours, contact, story and press; **10.5** = price table; the old "hours" blocks conflict with the directories (F2).

#### Home page (verbatim text)

    The Ultimate Dining Experience
    At Basil Cafe, we are passionate about creating a remarkable and exceptional dining
    experience that promises to deliver the best South Eastern Asian food to your area with
    a comfortable atmosphere. We take pride in using high quality food and ingredients just for you!
    Come dine with us today!
    View Menu
    Gallery
    Explore our gallery while you're here on our website and see what we have in our friendly fusion cuisine.
    View Gallery
    Special Awards
    The best and finest awards that we've received over the past four years!
    View Awards
    About Us
    Read and find out more about Basil Café in the Fox Valley area.
    About Us

#### About Us page (verbatim text)

    About Us - Basil Café
    Basil Café
    Home
    About Us
    Gallery
    Awards
    Full Menu
    Appetizers
    Lunch/ Dinner Entrees
    Desserts/ Soft Drinks
    Private Dining
    Reserve Today
    Contact Us
    About Us
    Basil Café  is an authentic Thai, Lao, and Vietnamese restaurant that serves authentic South East Asian dishes. We are vegetarian and vegan friendly. Every country in the world has it's own food profile. Our food reflects our culture, environment, and our values.
    What's most important about our dishes are the details, texture, use of ingredients, good flavor, and most importantly, medicinal benefits.
    We're glad to do our business with our friendly community in the Fox Valley area and are open to everyone outside the community.
    With four years into the restaurant business, Basil Café is ready to serve you and your family at anytime during our hours of operation. If you have any questions, feel free to contact us at
    (920) 830-6741.
    We hope to see you soon!
    Hours of operation:
    Hours of operation:
    Sunday - Monday: CLOSED
    Tuesday - Friday: 11:00 a.m - 2:00 p.m / 4:30 p.m - 9:00 p.m
    Saturday: 11:00 a.m - 9:00 p.m (all day)
    Contact us:
    General Manager: Larry Chomsisengphet
    Basil Café
    1513 North Richmond Street, Appleton, WI 54911
    (920) 830-6741
    Email: [email protected]

#### Awards page (verbatim text)

    Basil Café Awards
    We are proud to share our awards that we have earned over the past years
    that business, not to mention, we are more than pleased to say thanks to our customers
    who has been with us all along and to our new customers who are have discovered us recently, it still
    means more than a million words to us to have your continued support. We hope to keep you with us
    and improve us with your service and encouragement.
    2013 Golden Fork Award
    Basil Café:
    - Favorite Hidden Gem
    - Best Noodle Dish
    2014 Golden Fork Award
    Basil Café:
    - Best Asian Food
    - Best Noodle Dish
    2015 Golden Fork Award
    Basil Café:
    - Best Asian Food
    - Most Vegetarian Friendly
    Reviews & Ratings
    Would you like to rate and make a review about your visit at Basil Café? Click here to direct you to Yelp! We appreciate your thoughts and would love to hear about your visit! Thank you!
    Write a review/ Rate

#### Private Dining page (verbatim text)

    Private dining?
    Are you looking for a nice place to hold a special celebration/ casual event?
    Well, Basil Café is the place for you! If you have a celebration whether it is a birthday party, baby shower, family reunion, or anything in particular, contact us today to reserve our front dining room for your special day and more questions to be answered! Feel free to view our gallery of our front dining area.
    Additional Information:
    Our front dining area can hold up to 45-50 people, and we assure you that our table settings will be perfect when you come to dine in with us for your event, making sure you are at your best comfort.
    Pre- Order Menu:
    For you to pre- order your food ahead of time, you can contact us at 920-830-6741 to ask about our menu and ask additional questions that you may have for us, you are more than welcome to walk in at anytime of our hours of operation.
    Catering Service/ Family style dining:
    We ask that if you have a party of 20 or more, to pre-order your food ahead. This will help us maintain the amount of work we need to prepare for your service and help you have the best time while we serve you at Basil Café.
    Set up?
    Do you have something that you would like to bring in before your party or want to decorate the front dining room to match your theme? You are more than welcome to let us know what we can do to help you prepare for your theme. As you provide your materials, we can help set it up for you (additional fees apply).
    Reserve Today

#### Reserve Today page (verbatim text)

    Reserve Today!
    Have a party to reserve? Reserve with us today!
    The Basil Café family is more than happy to have you dine with us along with your special party. For us to give you the best service, make your reservation with us today to secure your day and spot of your event. We are looking forward to work with you and have your continuous support!
    Like to reserve for your party today? *
    Yes
    No
    Maybe
    # of additional guests *
    Email *
    Name *
    First
    Last
    Submit

#### Contact Us page (verbatim text)

    Be part of our journey today!
    Contact Us
    Basil Café is more than happy to be a guide here for you whether you have questions on our menu, catering services, location, reservations, or customer service, please contact us! We are more than willing to be part of your experience today!
    Contact Information:
    Larry Chomsisengphet
    920-830-6741
    Hours of operation:
    Sunday - Monday: CLOSED
    Tues - Friday:
    11 a.m - 2 p.m/4 p.m-9 p.m
    Saturday: 11 a.m - 9 p.m
    Email Information:
    [email protected]
    Name *
    First
    Last
    Email *
    Comment *
    Submit



### 10.3 Menu, verbatim from the old site (prices shown are the 2016 site prices: see F1; do NOT display them, display section 10.5 prices)

Typos kept below as on the old site; fix on the page: "Stiry Fry Noodles" → "Stir Fry Noodles", "Caf é" → "Café", "it's own food profile" → "its own food profile", "South Eastern Asian" → "Southeast Asian" only if the owner agrees (keep the original in the data file). Internal conflict to resolve with the owner: the Bun Nuang description says crispy egg rolls "for two more dollars" but the price line says "Add egg rolls $ 1". Note: the Appetizers page adds "*Note* Papaya salads spice standard set at 5 peppers". Legend on the entrees pages: "(GFR) - Gluten Free Required" and "Spice levels from: 1 - Mild 2 - Medium 3- Very Spicy 4- Asian Spicy".

#### Full Menu page (p_full-menu): Appetizers, Soups, Salads, Basil Cafe Specials

    Appetizers
    Vietnamese Spring Rolls (GFR) $7
    Rice vermicelli noodles, with chopped lettuce, carrots, mint, basil, bean sprouts, and a chive stem, freshly wrapped in a translucent rice paper. A choice of shrimp, chicken, tofu, or veggie. Served with a side of the house Hoisin-Peanut Sauce (contains gluten). Sweet Vinaigrette can be substituted for Gluten Intolerance. Add Avocado for an extra dollar!
    Just Veggies / Tofu / Shrimp / Chicken
    Add Avocado                                                     $1.00
    Egg Rolls   $6
    Filled with freshly ground chicken breast, glass noodles, cabbage, carrots, & onions. Wrapped in a thin egg roll style wrapper (Non-Gluten Free). Served with a side of the house sweet and sour sauce.
    Veggie Egg Rolls $6
    Filled with glass noodles, cabbage, carrots, & onions. Wrapped in a thin egg roll style wrapper (Non-Gluten Free). Served with a side of the house sweet and sour sauce.
    Crab Rangoon  $6
    Dumpling wrappers (Non-Gluten Free) filled with seasoned cream cheese, crab meat, and scallions, deep fried, and served with a side of the house sweet and sour sauce.
    Cream Cheese Rolls   $6
    East meets Philly & Wisconsin. Egg roll wrappers (Non-Gluten Free) filled with house seasoned cream cheese and scallions, deep-fried, and served with a side of the house sweet and sour sauce.
    Crispy Calamari   $10
    Lightly breaded and deep-fried fresh calamari; served with a side of sweet chili sauce.
    Chicken Satay $7
    Skewers of chicken breast, marinated in the house coconut-curry seasoning; served with a side of the house peanut sauce.
    Chicken Wings $8
    Chicken wings marinated in the house lemongrass-garlic seasoning, lightly breaded and deep-fried; served with a side of sweet chili sauce.
    Crispy Quail    $9
    Two quails, halved (four pieces total), marinated in the house lemongrass-garlic seasoning and deep-fried; served with a side of sweet chili sauce.9.00
    Bánh Cúon (Rice Rolls) (GF)  $8
    Vietnamese pan steamed rice flour rolls, filled with freshly ground pork, minced mushrooms, and scallions, topped with fried shallots; and served with a side of the house sweet & tangy vinaigrette.8.00
    Bánh Xéo (Vietnamese Crepe) (GF) $13
    Savory Vietnamese Crepe filled with fresh shrimp, pork, scallions, & bean sprouts; served with a side of lettuce, mint, cilantro, basil, the house carrot-daikon relish, and the house sweet & tangy vinaigrette.
    Soups
    Tom Yum Soup (GF)          Cup: $5      Bowl: $8
    Slightly spicy & tangy tamarind-chicken based broth with lemongrass, galangal (SE Asian blue-rooted ginger), kaffir leaves (leaves of the lime tree), mushrooms, cherry tomatoes, and onions. Choice of chicken or shrimp.
    Tom Kha Gai Soup (GF)          Cup: $5      Bowl: $8
    Cut chicken breast in a savory light coconut-chicken broth with lemongrass, mushrooms, galangal (SE Asian blue rooted ginger), kaffir leaves (leaves of the lime tree), onions, and mushrooms.
    Salads
    Vietnamese Lotus Salad   $10
    Pickled lotus flower stems with carrot and daikon, minced mint and basil; topped with fresh cut shrimp, fried shallots, and homemade roasted peanuts. Served with a side of the sweet & tangy house vinaigrette and prawn flavored chips.
    Lao Laab Salad  $13
    Choice of minced beef, chicken, or shrimp mixed with chopped mint and basil, ground roasted rice, ground chili pepper, lime juice, in a traditional savory, slightly spicy and tangy light dressing. Served with a side of lettuce, cucumber, mint, and basil.
    Spiciness is adjustable.
    Yum Talay   $15
    Fresh whole seafood, shrimp, squid, and mussels, with chopped mint and basil, ground roasted rice, ground chili pepper, lime juice, in a traditional savory, slightly spicy and tangy light dressing. Served with a side of lettuce, cucumber, mint, and basil.
    Spiciness is adjustable
    Lao Papaya Salad (Tum Mak Huang)    $10
    Vegan Version Available
    Shredded green papaya, long green beans, Lao eggplant, and cherry tomatoes; tossed in a mortar with a pestle in a light Lao spicy-tangy house dressing; served with rice vermicelli noodles, and cabbage. Spiciness is adjustable.
    Thai Papaya Salad (Som Tum)   $10
    Shredded green papaya, carrots, cherry tomatoes, roasted peanuts, and fresh thai chili peppers; tossed in a mortar with a pestle in a light Thai spicy-sweet-tangy house dressing; served with rice vermicelli noodles, prawn flavored chips, and lettuce. Spiciness is adjustable.
    Bun Nuang Vermicelli Salad
    Rice vermicelli noodles (served room temperature) topped with freshly shredded lettuce, carrots, chopped mint and basil, cucumbers, bean sprouts and roasted peanuts. Served with a choice of grilled chicken, beef, pork, shrimp, or tofu and a side of the house carrot-daikon relish and the house sweetened vinaigrette. Crispy egg rolls added to dish for two more dollars. (Only the tofu and shrimp can be made Gluten Free)
    Chicken/ Beef/ Pork/ Tofu        $11
    Shrimp                                         $13
    Add egg rolls                               $ 1
    Basil Cafe Specials
    Sai Oua     $12
    Homemade "Lao Pork Sausage" stuffed with thick cut ground pork, shallots, lemongrass and fresh Thai chilies. Lightly fried and served with sticky rice, and "Jeow Mak Len," a Lao style salsa/dipping sauce.
    Nam Khao    $12
    "Lao Style Crispy Fried Rice" with shallots, green onions, and mixed with a pickled Lao sausage (non-sausage version available as well), freshly squeezed lime juice, and chopped cilantro; eaten like a lettuce wrap.
    Sien Savanh    $12
    "Lao Heavenly Sweet Beef Jerky." Thinly sliced beef, covered in sesame seeds, dried and then lightly fried for a crispy outside texture. Served with "Jeow Mak Len," a Lao style salsa/dipping sauce, and sticky rice.
    Mok (GF)      $12
    Pa (Fish) OR Gai (Chicken) marinated in lemongrass, basil leaves, kaffir leaves, glass noodles, and fresh Thai chilies; wrapped in a banana leaf and then steamed. Served with sticky rice.
    Nuea Yahng Nahm Thok      $15
    Marinated and grilled strips of a juicy, tender, and savory, steak (served medium rare to medium well; however rareness is adjustable, please allow for proper cook times when adjusting rareness), served with sticky rice and a homemade tamarind based dipping sauce consisting of roasted ground rice, chili powder, and freshly squeezed lime juice.
    Sticky Rice (GF)   $3
    A side of sticky rice (Thai medium to long grain sweet rice), steamed in a bamboo steamer.
    Jeow Mak Len (GF)      $1.50
    A traditional Lao salsa/dipping sauce made from roasted tomatoes, garlic, fresh Thai chili peppers, and a hint of fish sauce. Usually eaten with sticky rice.

#### Lunch/Dinner Entrees page (p_lunch-dinner-entrees): House Specialties, Mixed Vegetables, Rice, Noodle Soups, Stir Fry Noodles

    House Specialties
    (GFR) - Gluten Free Required
    Spice levels from:
    1 - Mild     2 - Medium    3- Very Spicy    4- Asian Spicy
    Spicy Basil (GFR)
    Four spicy Thai chili peppers sautéed with Thai basil, kaffir leaves, and onions, in the house's spicy-garlic chili sauce. Choice of chicken, beef, pork, prawns, mussels (in the half shell), squid, fish (catfish), or seafood combination (prawns, mussels, and squid; no fish). (Fish is not GF). Spiciness level is adjustable.
    Mixed Veggies / Tofu / Chicken/Beef/Pork              14.00
    Prawns/Mussel/Squid/Fish                                        18.00
    Seafood Combination (No Fish)                                 18.00
    Spicy Lemongrass (GFR)
    Four spicy Thai chili peppers sautéed with lemongrass, kaffir leaves, onions, and bell peppers in the house's spicy-garlic chili sauce. Choice of chicken, beef, pork, prawns, mussels (in the half shell), squid, fish (catfish), or seafood combination (prawns, mussels, and squid; no fish). (Fish is not GF)
    Mixed Veggies / Tofu / Chicken/Beef/Pork                14.00
    Prawns/Mussel/Squid/Fish                                          18.00
    Seafood Combo (No Fish)                                             18.00
    Basil's Signature Tilapia
    Two tilapia filets, lightly breaded and fried; topped with a choice of one of Basil's signature sauces: Red Curry, Spicy Basil, or Spicy Lemongrass.                                                         16.00
    Salt & Pepper
    Lightly breaded and fried prawns (head and shell on), fish (fresh lake smelt), or squid, or a combination of the three; stir-fried with garlic, onions, jalapeños
    Prawns / Squid / Fish / Tofu                                         16.00
    Combination18.00
    Red OR Green Curry (GF)
    Sautéed chicken, beef, pork, or shrimp with bamboo shoots, long green beans, Lao eggplant, onions & basil in a red (red chili pepper) or green (green chili pepper) chili coconut curry sauce
    Mixed Veggies / Tofu / Chicken / Beef / Pork             14.00
    Shrimp                                                                              16.00
    Masaman (GF)
    Sautéed mixed vegetables, tofu, chicken, or beef with potatoes, onions, carrots, & peanuts in a yellow masaman coconut curry sauce                                                                                14.00
    Noodle Soups
    Phó (GFR)
    Traditional Vietnamese rice noodle soup, slow boiled over hours, daily, before served. Comes with the requisite side of bean sprouts, basil leaves, jalapeño peppers, lime wedge, Sriracha sauce, and hoisin sauce (Non-GF). Choice of Beef, Chicken, or Seafood (fresh shrimp and fresh calamari). Beef and Seafood versions come with meatballs (Non-GF).
    Small                      8.00
    Medium                 10.00
    Large                     12.00
    Seafood                 2.00
    Seafood Combo + 1 meats              add 3.00
    Seafood Combo + 2 meats              add 4.00
    Each additional meat choice           add 1.00
    Vegan Phó (GFR)
    100% Vegan based Phó broth (traditional Vietnamese rice noodle soup) made fresh with fresh vegetables and slow boiled before serving. Served with Chinese broccoli (Kai-lan), mushrooms, and tofu; with the requisite side of bean sprouts, basil leaves, jalapeños, lime wedge, Sriracha sauce, and hoisin sauce (Non-GF).
    Small                        8.00
    Medium                   10.00
    Large                        12.00
    Yellow Egg Noodle Soup (Mee)
    Yellow egg noodles served in a flavorful house made broth, with Chinese broccoli (Kai-lan), and choice of chicken, pork, or seafood (fresh shrimp and fresh calamari)
    Chicken/Pork             11.00
    Seafood                      13.00
    Kow Boon (Chicken Curry Rice Noodle Soup) (GF)
    Traditional Lao rice vermicelli noodle curry soup. Fall off the bone shredded style chicken breast in a slightly spicy coconut curry broth; topped with bamboo shoots, mint, and cilantro. Served additionally with bean sprouts, cilantro, mint leaves, and a lime wedge.
    Small                        8.00
    Medium                   10.00
    Large                       12.00
    Mixed Vegetables Dishes
    (GFR) - Gluten Free Required
    Spice levels from:
    1 - Mild     2 - Medium    3- Very Spicy    4- Asian Spicy
    Mixed Vegetables in House Peanut Sauce (GF)
    Stir-fried mixed vegetables (Broccoli, Chinese Broccoli, Onions, Carrots, Cauliflower) in the house peanut sauce with a choice of just vegetables, tofu, chicken, beef, pork, or shrimp.
    Just Veggies / Tofu / Chicken / Beef / Pork                     11.00
    Shrimp                                                                                   13.00
    Mixed Vegetables in House Garlic Sauce (GFR)
    Stir-fried mixed vegetables (Broccoli, Chinese Broccoli, Onions, Carrots, Cauliflower) in the lighter house garlic sauce, with a choice of just vegetables, tofu, chicken, beef, pork, or shrimp
    Just Veggies / Tofu / Chicken / Beef / Pork                     11.00
    Shrimp                                                                                   13.00
    Chinese Broccoli (GFR)
    Sautéed Chinese Broccoli (Kai-Lan) in the light house garlic sauce. Can add a choice of tofu, chicken, beef, pork, or shrimp if desired.
    Just Veggies / Tofu / Chicken / Beef / Pork                     12.00
    Shrimp                                                                                   14.00
    Rice Dishes
    Basil Fried Rice (GFR)
    Stir-fried rice with egg, onions, and Thai basil in a light homemade garlic chili pepper oil; with a choice of mixed vegetables, tofu, chicken, beef, pork, or shrimp.
    Mixed Veggies / Tofu / Chicken / Beef / Pork                 11.00
    Shrimp                                                                                  13.00
    Fried Rice (GFR)
    Stir-fried rice with egg, onions; with a choice of mixed vegetables, tofu, chicken, beef, pork, or shrimp.
    Mixed Veggies / Tofu / Chicken / Beef / Pork                  11.00
    Shrimp                                                                                   13.00
    Vietnamese Lemongrass
    Choice of Chicken Thigh or Pork Chop in a lemongrass, garlic, house marinade; served with coconut infused jasmine rice, fried egg (over-easy), cucumber, tomato, carrot-daikon relish, and a sweet and tangy house vinaigrette.                                   12.00
    Stir Fry Noodles
    Pad Thai (GFR)
    Stir-fried thin rice noodles in the house tamarind sauce, with eggs, bean sprouts, chives, and roasted peanuts; with a choice of mixed vegetables, tofu, chicken, beef, pork, or shrimp.
    Mixed Veggies / Tofu / Chicken / Beef / Pork              12.00
    Shrimp                                                                               14.00
    Laad Na (GFR)
    Stir-fried wide and flat rice noodles with eggs, topped with mixed vegetables in the thicker house garlic sauce. Served with a choice of just vegetables, tofu, chicken, beef, pork, or shrimp.
    Just Veggies / Tofu / Chicken / Beef / Pork                  14.00
    Shrimp                                                                                16.00
    Pad See Eew (GFR)
    Stir-fried wide and flat rice noodles with eggs and Chinese broccoli (Kai-Lan) in the light house soy sauce. Served with a choice of mixed vegetables, tofu, chicken, beef, pork, or shrimp.
    Mixed Veggies / Tofu / Chicken / Beef / Pork                14.00
    Shrimp                                                                                16.00
    Pad Kee Mao (Spicy) (GFR)
    Stir-fried wide and flat rice noodles with bell peppers, carrots, onions, and Thai basil in the house chili-garlic oil. With a choice of mixed vegetables, tofu, chicken, beef, pork, or shrimp.
    Mixed Veggies / Tofu / Chicken / Beef / Pork                  14.00
    Shrimp                                                                                  16.00
    Mee Krob
    Freshly fried crispy yellow egg noodles, topped with mixed vegetables stir-fried in the thicker house garlic sauce; served with a choice of just vegetables, tofu, chicken, beef, pork, or shrimp
    Just Veggies / Tofu / Chicken / Beef / Pork                     14.00
    Shrimp                                                                                   16.00
    Thai Lo Mein
    Stir-fried egg noodles with garlic, onions, and egg; served with a choice of mixed vegetables, tofu, chicken, beef, pork, or shrimp.
    Mixed Veggies / Tofu / Chicken / Beef / Pork                12.00
    Shrimp                                                                                14.00
    Basil Café Special (Authentic)
    Sai Oua
    Homemade "Lao Pork Sausage" stuffed with thick cut ground pork, shallots, lemongrass and fresh Thai chilies. Lightly fried and served with sticky rice, and "Jeow Mak Len," a Lao style salsa/dipping sauce.                                             12.00
    Nam Khao
    "Lao Style Crispy Fried Rice" with shallots, green onions, and mixed with a pickled Lao sausage (non-sausage version available as well), freshly squeezed lime juice, and chopped cilantro; eaten like a lettuce wrap.                        12.00
    Sien Savanh
    "Lao Heavenly Sweet Beef Jerky." Thinly sliced beef, covered in sesame seeds, dried and then lightly fried for a crispy outside texture. Served with "Jeow Mak Len," a Lao style salsa/dipping sauce, and sticky rice.                                             12.00
    Mok (GF)
    Pa (Fish) OR Gai (Chicken) marinated in lemongrass, basil leaves, kaffir leaves, glass noodles, and fresh Thai chilies; wrapped in a banana leaf and then steamed. Served with sticky rice.                                                                              12.00
    Nuea Yahng Nahm Thok
    Marinated and grilled strips of a juicy, tender, and savory, steak (served medium rare to medium well; however rareness is adjustable, please allow for proper cook times when adjusting rareness), served with sticky rice and a homemade tamarind based dipping sauce consisting of roasted ground rice, chili powder, and freshly squeezed lime juice.                  15.00
    Sticky Rice (GF)
    A side of sticky rice (Thai medium to long grain sweet rice), steamed in a bamboo steamer.                                  3.00
    Jeow Mak Len (GF)
    A traditional Lao salsa/dipping sauce made from roasted tomatoes, garlic, fresh Thai chili peppers, and a hint of fish sauce. Usually eaten with sticky rice.                         1.50

#### Desserts / Soft Drinks page (p_desserts-soft-drinks)

    Desserts
    Sticky Rice Mango/ Durian (GF)     $6
    Short-grained, glutinous, sticky rice, in a sweetened coconut sauce, topped with fresh cut mangos and topped with a sweet and salty coconut drizzle.
    Kanom Krok (Coconut Rice Hot Cakes) (GF)    $6
    Traditional Thai street fare, brownie bite sized, rice flour batter with coconut cream, and scallions, pan seared cakes. Drizzled with the house sweet & salty coconut cream sauce.
    Fried Banana (With or without Nutella)    $6
    Bananas wrapped in egg roll wrappers (Non-Gluten Free), deep fried, and topped with the house sweet and salty coconut cream and freshly roasted and ground sesame seeds.
    Soft Drinks
    Boba Tea   $6
    Fresh fruit (non-powdered and freshly made) traditional creamy Vietnamese smoothies.
    Flavors: Strawberry, Mango, Avocado, Jack Fruit, Durian, Lychee, Pineapple, Kiwi, Coconut, Thai Coffee, Thai Tea
    Vietnamese Coffee (Hot or Cold) $5
    Traditional slow dripped, mini-French press style, coffee. Dripped over sweetened condensed milk.
    Fresh Sweet Young Coconut   $6
    Fresh sweet young coconut in the shell. We chop the top off for you to enjoy the delicious and sweet young coconut juice and the tender meat of the coconut as well.
    Thai Iced Coffee    $3
    Traditional Olieng style iced Thai Coffee with cream.
    Thai Iced Tea  (cream or lime)  $3
    Traditional black (turns an orange hue) Thai, sweetened, iced tea. Traditionally served with cream, but can also be served with freshly squeezed lime juice.


### 10.4 Pack data: pages, contact, hours, story, press (verbatim)

### Pages (sitemap.xml lists 13 URLs, all with `<lastmod>2016-05-03</lastmod>`)
Home `/`, About Us `/about-us.html`, Gallery `/gallery1.html` (menu) + a duplicate `/gallery.html`, Awards `/awards1.html` (menu) + a duplicate `/awards.html`, Full Menu `/full-menu.html`, Appetizers `/appetizers.html` (appetizers, soups and salads only; it adds the note "*Note* Papaya salads spice standard set at 5 peppers", and doesn't include the Lao specials, entrees or desserts), Lunch/Dinner Entrees `/lunch-dinner-entrees.html`, Desserts/Soft Drinks `/desserts-soft-drinks.html`, Private Dining `/private-dining.html`, Reserve Today `/reserve-today.html`, an unused `/reserve-today1.html`, Contact Us `/contact-us.html`.

### Contact details (from the site)
- **Address:** "1513 North Richmond Street, Appleton, WI 54911" (About Us page). Every directory I checked agrees.
- **Phone:** "(920) 830-6741" / "920-830-6741" (About Us, Contact Us, Private Dining). Directories agree. The Instagram bio also lists a second number, "(920) 830-6741 | (920) 358-7007" (search snippet). The second number isn't on the site.
- **Email:** `basilcafepho@gmail.com`. It appears on the Contact Us and About Us pages behind Cloudflare email obfuscation (`/cdn-cgi/l/email-protection#…`), and decodes to that address. This matches the tracker.
- **Contact person:** "General Manager: Larry Chomsisengphet" (About Us). The Contact page lists "Contact Information: Larry Chomsisengphet". Press (Post-Crescent, Dec 2024) says owner Sue opened it with her brother Larry, the general manager. Fox Cities Magazine spells her name "Sou" in one quote.

### Opening hours: CONFLICT
| Source | Hours |
|---|---|
| Own site, About Us | "Sunday - Monday: CLOSED / Tuesday - Friday: 11:00 a.m - 2:00 p.m / 4:30 p.m - 9:00 p.m / Saturday: 11:00 a.m - 9:00 p.m (all day)" |
| Own site, Contact Us | "Sunday - Monday: CLOSED / Tues - Friday: 11 a.m - 2 p.m/4 p.m-9 p.m / Saturday: 11 a.m - 9 p.m" |
| Yelp, Restaurant Guru, Restaurantji, RestaurantJump, Travel Wisconsin, Zmenu, Apple Maps | **Sun–Tue closed**; Wed–Fri 11:00 AM–2:00 PM, 4:30 PM–8:00 PM; Sat 12:00 PM–8:00 PM |

The site's two pages contradict each other (4:30 vs 4 p.m dinner start). The site is also out of step with every current directory: the site says they're open Tuesday, the directories say closed, and the site's evening close is 9 p.m against 8 p.m elsewhere. **The site's hours are outdated.**

### Story / about text (verbatim, own site)
About Us page:
> "Basil Café is an authentic Thai, Lao, and Vietnamese restaurant that serves authentic South East Asian dishes. We are vegetarian and vegan friendly. Every country in the world has it's own food profile. Our food reflects our culture, environment, and our values.
> What's most important about our dishes are the details, texture, use of ingredients, good flavor, and most importantly, medicinal benefits.
> We're glad to do our business with our friendly community in the Fox Valley area and are open to everyone outside the community.
> With four years into the restaurant business, Basil Café is ready to serve you and your family at anytime during our hours of operation. …"

Home page:
> "The Ultimate Dining Experience — At Basil Cafe, we are passionate about creating a remarkable and exceptional dining experience that promises to deliver the best South Eastern Asian food to your area with a comfortable atmosphere. …"
> "Explore our gallery while you're here on our website and see what we have in our friendly fusion cuisine."
> "Special Awards — The best and finest awards that we've received over the past four years!"

Contact page: "Be part of our journey today!" (filler text, as noted in the lead row).

**Out of date:** The site says "four years into the restaurant business". Post-Crescent (11 Dec 2024) says the restaurant opened in 2011. Fox Cities Magazine's 30th Golden Fork article quotes Larry: "opened in February 2012". Its 31st Golden Fork article (24 Sep 2025) says "every iteration of our Basil Team over the last 14 years". So the business is about 14–15 years old.

### Story from press (for context)
- Post-Crescent, 11 Dec 2024, "Basil Cafe in Appleton serves authentic, handmade Lao cuisine": The family immigrated from Laos in 1983. Sue renovated a vacant building "with her own two hands". Pho broth is "slow boil[ed] for about 10 hours". Pad Thai sauce is made from boiled tamarinds. The article says the restaurant "has earned 21 Golden Fork Awards since its opening".
- Fox Cities Magazine, 31st Golden Fork Awards (24 Sep 2025): "Best Asian Food + Most Vegetarian Friendly: Basil Café, Appleton" and "12 consecutive Golden Forks for Best Asian Food". They have a separate vegan pho broth. Their mom has been vegetarian for 20+ years.



### 10.5 Price map for the page (F1): 2016 site price → Sluurpy 2026 price (display column)

Display rule: show the **2026 column** (with the preview chip), show nothing (and an "ask us" tag) where the 2026 column is empty. Where the 2026 menu lists a single price but the 2016 menu had per-protein tiers, show "$X" once and keep the protein option pills without prices.

| Dish | 2016 site | 2026 Sluurpy (display) |
|---|---|---|
| Vietnamese Spring Rolls | $7 | $8 |
| Egg Rolls / Veggie Egg Rolls | $6 / $6 | $7 / $7 |
| Crab Rangoon | $6 | $8 |
| Cream Cheese Rolls | $6 | (not listed) |
| Crispy Calamari | $10 | $14 |
| Chicken Satay | $7 | (not listed) |
| Chicken Wings | $8 | $15 |
| Crispy Quail | $9 | $13 |
| Bánh Cúon (Rice Rolls) | $8 | (not listed) |
| Bánh Xéo | $13 | $18 |
| Tom Yum Soup | Cup $5 / Bowl $8 | $6 |
| Tom Kha Gai Soup | Cup $5 / Bowl $8 | (not listed) |
| Vietnamese Lotus Salad | $10 | (not listed) |
| Lao Laab Salad | $13 | $16 |
| Yum Talay | $15 | (not listed) |
| Lao Papaya Salad (Tum Mak Huang) | $10 | $15 (listed as "Tum Mak Houng") |
| Thai Papaya Salad (Som Tum) | $10 | (not listed) |
| Bun Nuang Vermicelli Salad | $11 / $13 shrimp | $14 (listed as "Bun Nuong") |
| Sai Oua | $12 | $16 |
| Nam Khao | $12 | $18 |
| Sien Savanh | $12 | $18 |
| Mok | $12 | (not listed) |
| Nuea Yahng Nahm Thok | $15 | (not listed; 2026 has "Laab Nahm Thok $20") |
| Sticky Rice | $3 | $3 |
| Jeow Mak Len | $1.50 | $3 |
| Spicy Basil | $14 / $18 | $17 |
| Spicy Lemongrass | $14 / $18 | $17 |
| Basil's Signature Tilapia | $16 | $17 |
| Salt & Pepper | $16 / $18 | $20 |
| Red OR Green Curry | $14 / $16 | $17 |
| Masaman | $14 | $17 |
| Basil Fried Rice / Fried Rice | $11 / $13 | $14 / $14 |
| Vietnamese Lemongrass | $12 | (not listed) |
| Phó / Vegan Phó / Kow Boon | $8 / $10 / $12 by size | $15 / $15 / $15 |
| Yellow Egg Noodle Soup (Mee) | $11 / $13 | (not listed; 2026 has "Ba Mee Tom Yum $16") |
| Mixed Vegetables in House Peanut Sauce / Garlic Sauce | $11 / $13 | $13 / $13 |
| Chinese Broccoli | $12 / $14 | (not listed) |
| Pad Thai | $12 / $14 | $15 |
| Laad Na | $14 / $16 | $16 |
| Pad See Eew | $14 / $16 | $16 |
| Pad Kee Mao | $14 / $16 | $17 |
| Mee Krob | $14 / $16 | $16 |
| Thai Lo Mein | $12 / $14 | $16 |
| Sticky Rice Mango/ Durian | $6 | $7 (listed as "Sticky Rice Mango") |
| Kanom Krok | $6 | (not listed) |
| Fried Banana | $6 | $7 |
| Boba Tea | $6 | $8 |
| Vietnamese Coffee | $5 | $6 |
| Fresh Sweet Young Coconut | $6 | $6 |
| Thai Iced Coffee | $3 | $3 |
| Thai Iced Tea | $3 | $5 |
Reviewer Tokyo Tim (July 2026) paid "$21 for the shrimp and $19 for the beef" Pad Kee Mao, which is above both the 2016 and the Sluurpy price: another reason for the preview chip and for asking the owner for a current menu before launch.
New 2026-only items (Sluurpy, source unconfirmed; use only with owner confirmation, chip "new"): Gai Tawt - Basil Nuggets $11; Basil Balls $9; Chicken Gizzards, Lao Style $9; Laab Nahm Thok $20; Ba Mee Tom Yum $16; Pork Jerky $15; The "Foy" - Lao Breakfast Sandwich *Lunch Only $10; The "Toui" - Laab Nahm Thok "Burger" $15; Pad Thai-Rito (GFR) $16; Jeow Bong $3; Basil's Coconut Infused Water $2; Limeade $5; Iced Dok Anchan (butterfly pea flower tea) $4; Purple Rain (Limeade + Iced Dok Anchan) $6; Fever Tree Ginger Ale or Sparkling Pink Grapefruit $3. (Basil's Coconut Infused Water is mentioned by several guests: it is a good "signature" detail; confirm the price.)

### 10.6 Pack data (hours, contact, story, press, booking, social, awards): verbatim

### Newer menu seen on a third-party site (Sluurpy, page "Updated on 02 Jun 2026"; menu source not stated)
This menu has **higher prices and new dishes**, which shows the Weebly menu is out of date:
- Specials / Traditional Lao: Gai Tawt - Basil Nuggets $11; Basil Balls $9; Chicken Gizzards, Lao Style $9; Laab Nahm Thok $20; Nam Khao $18 (site: $12); Sai Oua $16 (site: $12); Sien Savanh $18 (site: $12); Ba Mee Tom Yum $16; Pork Jerky $15; The "Foy" - Lao Breakfast Sandwich *Lunch Only $10; The "Toui" - Laab Nahm Thok "Burger" $15; Pad Thai-Rito (GFR) $16; Sticky Rice $3; Jeow Mak Len $3 (site: $1.50); Jeow Bong $3
- Appetizers: Vietnamese Spring Rolls $8 (site $7); Egg Rolls $7; Veggie Egg Rolls $7; Crab Rangoon $8; Crispy Calamari $14; Chicken Wings $15; Crispy Quail $13; Bánh Xéo $18
- Soups: Tom Yum Soup $6
- Salads: Tum Mak Houng (Lao Papaya Salad) $15; Lao Laab Salad $16
- Vermicelli: Bun Nuong $14
- Noodle soups: Phó $15; Vegan Phó $15; Kow Boon $15
- House specialties: Spicy Basil $17; Spicy Lemongrass $17; Basil's Signature Tilapia $17; Salt & Pepper $20; Red OR Green Curry $17; Masaman $17
- Vegetables: Mixed Veg Peanut $13; Mixed Veg Garlic $13
- Rice: Basil Fried Rice $14; Fried Rice $14
- Stir fried noodles: Pad Thai $15; Laad Na $16; Pad See Eew $16; Pad Kee Mao $17; Thai Lo Mein $16; Mee Krob $16
- Dessert: Sticky Rice Mango $7; Fried Banana $7
- Specialty drinks: Boba Tea $8; Vietnamese Coffee $6; Fresh Sweet Young Coconut $6; Thai Iced Coffee $3; Thai Iced Tea $5; **Basil's Coconut Infused Water $2** ("Basil Café's infamous water infused with coconut essence"); Limeade $5; Iced Dok Anchan (butterfly pea flower tea) $4; Purple Rain (Limeade + Iced Dok Anchan) $6; Fever Tree Ginger Ale or Sparkling Pink Grapefruit $3

→ **Action for the redesign:** get the current menu and prices from the business. Don't reuse the 2016 prices.

### Booking / reservations
- "Reserve Today" page: a Weebly form with "Like to reserve for your party today? *" (Yes / No / Maybe), "# of additional guests *", "Email *", "Name *". **There are no date or time fields.** It posts to `weebly.com/weebly/apps/formSubmit.php`.
- Contact page: a form with Name, Email, Comment.
- Private Dining page: "Our front dining area can hold up to 45-50 people". Parties of 20+ are asked to pre-order. Setup for themed decorations is available ("additional fees apply").
- No online ordering or delivery link on the site. Directories list take-out and delivery (Yelp). DoorDash has a store page, but it returned 403 to curl.

### Social links and review platforms
| Platform | URL | Where found |
|---|---|---|
| Facebook | https://www.facebook.com/basilcafepho/ | Own Contact page social icons. Apple Maps and other directories list it as the "Website". |
| Instagram | https://www.instagram.com/basilcafepho/ | Restaurant Guru and Restaurantji. The own site's Instagram icon points to the generic `https://www.instagram.com/?hl=en`. |
| Twitter/X | none | The own site's Twitter icon points to the generic `https://twitter.com/?lang=en`. |
| Google+ icon | a Google search for "basil cafe menu" | Own Contact page (dead/obsolete platform) |
| Yelp | http://www.yelp.com/biz/basil-cafe-appleton-2 | Own Awards page "Write a review/ Rate" button |
| TripAdvisor | https://www.tripadvisor.com/Restaurant_Review-g30330-d2652655-Reviews-Basil_Cafe-Appleton_Wisconsin.html | search |
| SinglePlatform menu | http://places.singleplatform.com/basil-cafe/menu | Instagram bio, Apple Maps (returned HTTP 500 when fetched) |

### Awards listed on the site (Awards page)
- "2013 Golden Fork Award: Favorite Hidden Gem, Best Noodle Dish"
- "2014 Golden Fork Award: Best Asian Food, Best Noodle Dish"
- "2015 Golden Fork Award: Best Asian Food, Most Vegetarian Friendly"

Nothing after 2015 is on the site. Press shows awards continuing: Fox Cities Magazine 30th Golden Fork (7 Oct 2024) "Best Asian Food: Basil Café" ("11th consecutive"), 31st Golden Fork (24 Sep 2025) "Best Asian Food + Most Vegetarian Friendly" ("12 consecutive").

---



---

## 11. Google reviews, verbatim

Display rules: headline "**4.7★ on Google**" with "900+ reviews" (Restaurant Guru: 4.7 from 938; RestaurantJump/Localitybiz 917/909) plus smaller secondary scores Yelp 4.3 (272–273), TripAdvisor 4.5 (210), Facebook 4.8 (880), as listed below (sources named). Copy every quote exactly as the pack has it, with the reviewer's name, the star rating, the relative date label and the source label. Do not paraphrase, shorten (Tokyo Tim is long: use an expander, the full text stays in the DOM), or translate. Two **negative** Google reviews (Kurt Hein 2★, Shaguni Gupta 1★) are included at the same size and weight; they must not be hidden or moved to the end only. Sources: Restaurant Guru and Sluurpy label them "on Google". Order on the page: as numbered below, then "Other sources", then the 2015–16 Yelp quotes labelled "From their old website (Yelp, 2015–2016)".

### Source: pack section 3, reviews (verbatim)

### Overall rating
| Platform | Rating | Count | Source |
|---|---|---|---|
| Google | 4.7 | 938 | Restaurant Guru ("Updated 14 days ago") |
| Google | 4.7 | 917 / 909 | RestaurantJump / Localitybiz (search snippets) |
| Yelp | 4.3 | 272–273 | Yelp (search snippet, "Updated October 2026"), Apple Maps |
| TripAdvisor | 4.5 | 210 | Restaurant Guru, TripAdvisor (search snippet: "#8 of 328 Restaurants in Appleton") |
| Facebook | 4.8 | 880 | Restaurant Guru |

### Google reviews, verbatim
All are labelled "Google" by the aggregator they came from. Relative dates are converted approximately to Berlin time.

1. **Violet M.**, 5★, "27 days ago on Google" (≈ Nov 2026). Source: Restaurant Guru.
   > "Basil Cafe has excellent Pho! Their presentation is very pleasing, and they bring out an extra toppings dish so you can customize the Pho to your liking. Another small detail that makes Basil Cafe so amazing is the coconut water. Everything at Basil Cafe is very fresh. The environment is very calming, and the dining area is beautifully decorated. I have always had good service at Basil Cafe, and I would recommend it to anyone in the area!"

2. **TheAngryPixie**, 5★, "Google a month ago" (≈ Nov 2026, per search snippet of Sluurpy reviews). Source: Sluurpy (labelled Google).
   > "This is honestly, my favorite restaurant. I think I’ve been going there since 2016. The quality, portions, and flavor have always been amazing! Staff are always super friendly. The coconut flavoured water is super fun! They also have the best Calamari I’ve ever had! (Pad Kee Mao) is my favorite dish!"

3. **vaibhavi m**, 5★, "Google 2 months ago" (≈ Oct 2026, per search snippet). Source: Sluurpy.
   > "One of the best restaurants in the Fox Cities area! Amazing menu, nice staff+service, great cocktails. Vegetarian/vegan friendly. Parking available."

4. **M D**, 5★, "Google 3 months ago" (≈ Sept 2026, per search snippet). Source: Sluurpy.
   > "Amazing experience here for a quick lunch. Have been wanting to come here for a long time. Will be back soon!"

5. **David Peck**, 5★, "Google 4 months ago" (≈ Aug 2026, per search snippet). Source: Sluurpy.
   > "What a nice place for dinner. The cafe is clean and well cared for. Our waitress was pleasant and attentive. Everyone enjoyed the food. An overall great experience!"

6. **Jason Henderson**, 5★, "Google 4 months ago" (≈ Aug 2026, per search snippet). Source: Sluurpy.
   > "I have been going here since Basil's Cafe opened years ago. I have never been let down with the fresh food, unbelievable noodles, great Vietnamese coffee, and unique appetizers. We keep coming back and are always happy with our order - one of the few places that offer this level of quality cuisine."

7. **Tokyo Tim**, 5★, "Google 5 months ago" (≈ Jul 2026, per search snippet). Source: Sluurpy. (Long review; quoted in full as shown.)
   > "My bride and I visited Basil on an extremely cold night. While my bride has dined here before, this was a first for me. To spare you the agony of reading further, let me just say I am currently craving another Basil meal the day following and that is something I rarely experience. Basil's was exemplary.
   > We entered through what appeared to be a side door on the south side of the building where we parked. We were promptly greeted and seated in a nice corner of the rather expansive dining area. Shortly thereafter, our server, Chelsea, provided us with coconut infused water and took our beverage order. The water had just a hint of coconut providing a nice refreshing change. After our wine and Tiger beer was served, we both ordered the Pad Kee Mao. My bride ordered it with Shrimp and I ordered mine with Beef. I was tempted to order the brisket (found on the specials menu which I failed to capture), another favorite of Chelsea's.
   > The wide rice noodles were excellent. I was expecting a smaller noodle but these were an inch or more wide, interlaced with a thick, flavorful sauce and vegetables. The amount of beef was also more than I expected and provided a very appetizing experience.
   > Our dishes came with a spice level of 2 on a scale of 1 - 4. While I did not notice any heat on my dish, my wife thought hers was perfect for her level of tolerance. I was provided with a small dish of extra spices to add to my dish as I desired. I will likely order a level 4 next time.
   > We were comfortably full but I really wanted to experience more so we ordered dessert: Sticky rice with mangoes and a fried banana with Nutella.  We enjoyed both but agreed we preferred the banana. The banana was wrapped in a pastry shell with Nutella, fried and sliced. It was delectable. The sticky rice was warm and sweet with freshly cut mango.
   > Our meals were $21 for the shrimp and $19 for the beef. The desserts were $7 each. Add in the wine and imported beer and our total bill came to $70. And I can't wait to go back!"

8. **Dane McLean**, 5★, "9 months ago" (≈ Mar 2026, per search snippet; Sluurpy page labels it Google). Source: Sluurpy.
   > "Great spot. Nice. Clean. Great menu. Can't go wrong. Also the best Tom yum soup of my adult life. Great vegan options!"

9. **Kurt Hein**, 2★, "Google 2 months ago" (≈ Oct 2026, per search snippet). Source: Sluurpy. (Negative.)
   > "Very nice atmosphere. Extremely nice waitress. However price of lunch was outrageous. Very limited menu. Taste was ok. Bought takeout of Pad Thai for my elderly mother and upon sampling upon arriving home decided against giving to her. Not good. It was grey and not like any Pad Thai I've been accustomed to. Relied on reviews to pick this over others in Appleton area. Wont be back."

10. **Shaguni Gupta**, 1★, "29 days ago on Google" (≈ Nov 2026). Source: Restaurant Guru. (Negative.)
    > "Extremely disappointing experience! Ordered a bunch of food for pickup and specifically asked for eggless. Their fried rice had egg when we had the food at home. After calling them, they refused to take Any accountability, even after sharing a picture of the food with the egg pieces on it. The owner on the call told us that they will have to “verify” it with the kitchen and said that it was tofu. We know what tofu vs egg is… we were then asked to drive all the way back and bring the dish to them 3 days later when their restaurant opens up again. Extremely disappointing experience, RUDE staff and NONTRUSTWORTHY food."

### Other sources, verbatim (source platform not stated)
- **Tiffany Chisholm**, 5★ (stars from page markup), no date. Source: RestaurantJump (source platform not stated).
  > "Our favorite restaurant! The staff treat you like family. The atmosphere is relaxing and welcoming. The food is fresh and delicious!! Mango sticky rice is phenomenal!! We drive an hour to eat here and it’s always worth it!!"
- **J Nagan**, 5★, no date. Source: RestaurantJump (source platform not stated).
  > "Absolutely love this place! The food is phenomenal and the portions are large so you can definitely have your choice for a couple of meals. The waitstaff is very friendly, prompt and knowledgeable. The atmosphere is very relaxed and inviting. I personally love the Pad Kee Mao with egg noodles instead of rice noodles with a spiciness level 3 out 4. I love that you can adjust the spiciness to your liking. Great food, great service! We will be back! Highly recommend this place but keep in mind they close every summer for 2 months…this year they close on June 30th and don’t open until September 9th. So if you have a craving go now!"

### Old Yelp screenshots on their own Awards page (2015–2016)
- **Lorelei P.** (Miami, FL), 5★, 1/30/2016: "Best restaurant in the Valley!"
- **Katie Z.** (Appleton, WI), 5★, 12/18/2015: "One of my favorite restaurants in the valley! The staff is very friendly and the food is amazing. Start with the Tom Yum soup!"
- **David W.** (Winneconne, WI), 5★, 2/16/2016: "I am always pleased after eating a meal at Basil! You can't go wrong with any item on the menu! The food is made with care and love!!!!"

**Count: 10 Google-labelled verbatim reviews** (8 positive, 2 negative), plus 2 from RestaurantJump (platform not stated) and 3 old Yelp screenshots from their own site.

---



---

## 12. How this demo beats the current site

| Current site (xiongvangmee.weebly.com, tested 7 Dec 2026) | This demo |
|---|---|
| Auto-generated free Weebly subdomain "xiongvangmee"; "Proudly powered by Weebly" ad; directories list their Facebook instead of the site | A proper Basil Café site with the hand-painted sign as the hero, clean brand domain at launch, no ad |
| **http:// links return HTTP 500** (Home buttons, og:image/og:url use http) | HTTPS-only, correct canonical/og URLs |
| Frozen in May 2016 (jQuery 1.8.3), "four years in business", awards stop at 2015, old Facebook widget "3,429 likes" | Current look and copy; awards timeline updated with attributed press (chips); no stale widgets |
| Hours wrong (Tue open, 9pm close; two pages disagree) | Hours matching the current directories, flagged for confirmation, summer-break note |
| Prices from 2016 (30–60% lower than now) | One data file with 2026 prices flagged for confirmation; no 2016 price shown |
| Menu split across 5 pages with duplicates (Gallery/Gallery1, Awards/Awards1, Appetizers duplicates) and typos ("Stiry Fry", "Reviws", "Caf é") | One filterable menu with legend, chips, spice dots; proofed copy |
| Weebly stock backgrounds (airline crew, temples, soup, cocktails) on every page | Only their own photos; stock explicitly removed and listed |
| Reservation form without date/time (Yes/No/Maybe) | Reserve card with date, time, party size; phone as the primary path |
| No tap-to-call; Instagram/Twitter icons point to generic home pages; Google+ icon | tel: links, sticky call bar, real Instagram/Facebook/Yelp/TripAdvisor links |
| No meta descriptions; titles "basilcafemenu - Basil Café" | Proper titles/descriptions, Restaurant JSON-LD, Open Graph card from the sign photo |
| ~1.5 MB home page, ~6.4 MB gallery | First-view target < 1.2 MB on phone; AVIF/WebP; lazy gallery |
| Only a plain gallery | **Lazy Susan** 3D centrepiece with their real dishes and a spice-ring built from their own legend, three purpose-built layouts |

---

## 13. Accessibility, SEO and technical notes

- Semantic landmarks; one h1; skip link; menu as headings + lists; price in <data>.
- The susan: role="group" aria-label "Dishes on the lazy susan"; each plate is a button with the dish name; the caption is aria-live="polite"; the fallback grid (7.6) is always in the DOM and visually hidden when the 3D version is active (still reachable by keyboard via a "Skip the table" link and a "Show as list" toggle).
- Colour contrast as in section 2. Reduced motion as in 7.6 / 8. No auto-play audio. Photos have meaningful alt text ("Sai Oua with sticky rice in a woven basket"); the Buddha statue is described respectfully.
- Structured data: Restaurant name "Basil Café", address 1513 North Richmond Street, Appleton, WI 54911, telephone +1-920-830-6741, hours (once confirmed), servesCuisine ["Thai","Lao","Vietnamese"] (from the old About text), hasMenu, sameAs links, aggregateRating 4.7 / 938 (Google via Restaurant Guru; only with owner consent), acceptsReservations true (phone), priceRange not in pack: omit.
- Preview build: noindex and the line "Redesign proposal by GunaFix · not the official site".

---

## 14. Builder checklist

- [ ] Copy only photos marked ✔ and (if approved) ⚠ from 6.1 into assets/; apply the stated crops (BC-1 rounded mask, BC-18 crop y 0–0.72, BC-19 square crop); write SOURCES.md with ✔/⚠.
- [ ] Never use anything from 6.2 / 6.3 (especially site_bg_1663660038 airline crew, the temple/Buddha/soup/cocktail stock backgrounds and the collages with cartoon watermarks).
- [ ] Tokens: #5A0000, #5BCEBE (#89FCD0), #F0C672 (#D88A42), #000048, #720030, #AC4618, #A87E42, #FCF3DD (derived).
- [ ] Fonts: Fraunces (opsz/SOFT/WONK axes), Figtree.
- [ ] Hero: BC-2 background, giant "Basil" + "café", sign BC-1 with pointer tilt (auto-sway on touch), marquee.
- [ ] **Lazy Susan**: JSON plate list (3–6), disc rotateX(60deg) (54–58 on touch), spice-ring textPath, plates counter-rotated, front plate stands up, snap per plate, drag with inertia, idle drift, caption card, reduced-motion grid.
- [ ] Menu: full text from 10.3, chips (GF/GFR/V), spice dots + legend, F7 disclaimer, prices from 10.5 with chips, "ask us" tags, option pills for proteins, typos fixed.
- [ ] Story, Awards (count-up, timeline, chips on press), Vegetarian strip, Private Dining text, Reserve card (mailto only), Gallery with circular reveals + lightbox.
- [ ] Reviews: section 11 content copied exactly: 10 Google + 2 other + 3 old Yelp; negatives included; Tokyo Tim expander.
- [ ] Visit: address, hours (F2) with chip, summer note (F3), phone tel:+19208306741, mailto basilcafepho@gmail.com, GM name, social links, map, directions link.
- [ ] Grab & Go strip (F8) with chip.
- [ ] Lenis (syncTouch false), GSAP + ScrollTrigger + SplitType via CDN with defer; lantern curtain once per session.
- [ ] Layouts verified at 1440×900, 820×1180, 1180×820 (touch rules), 1024×768, 390×844; no horizontal scroll; targets ≥ 48px.
- [ ] Lighthouse mobile Perf ≥ 90, A11y ≥ 95; preview noindex.
- [ ] Preview chips: price, hours, awards (press), Sou's Snack Shop, delivery/takeout; removed at launch.
- [ ] Nothing sent to the business; nothing published.

### Open questions (for Marko / the owner)
1. Current menu with prices (the Sluurpy menu is of unknown origin).
2. Confirm hours and the summer-break dates; are Sundays/Mondays/Tuesdays always closed?
3. Which flagged dish photos (BC-18, BC-19, BC-20) are theirs? Fresh photos of pho, pad kee mao, papaya salad, the bar, exterior, Sou's Snack Shop.
4. Owner names for the story (Sue/Sou and Larry) and permission to quote the Post-Crescent / Fox Cities Magazine lines.
5. Delivery/takeout channels (DoorDash page exists; not verified).
6. Is the 2012 opening year right (the old site says "four years")?
