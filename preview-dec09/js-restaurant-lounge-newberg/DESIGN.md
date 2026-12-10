# DESIGN: J's Restaurant & Lounge, Newberg, Oregon

> Lead: batch H #8 · Pack: /workspace/gunafix-leads/research/js-restaurant-lounge-newberg.md · Working files: /workspace/gunafix-leads/research/js-work/ · Old site: https://jsnewberg.weebly.com/ (Weebly free subdomain, "Powered by Weebly", sitemap lastmod 19 Apr 2025)
> Language: **US English (en-US)**. Dates MM/DD, 12-hour clock, USD.
> Build spec for a private redesign preview. Nothing has been sent to the business; nothing is published.

---

## 0. Pack digest, flags and decisions needed (read first)

| # | Flag | What the builder does |
|---|---|---|
| F1 | **The main 6-page menu PDF has almost no prices** (only "15.99 Half sandwich" and "Substitute sweet potato fries for only 1.99."). An older unlinked PDF (js-menu-for-web.pdf, 2020, text in js-work/alt_menu.txt) has prices but is out of date. | Show the dishes WITHOUT prices on the main menu, with one clear line "Prices: call (503) 538-5925" (preview chip "prices needed"). Show prices only where the current PDFs print them: Breakfast Specials, Kid's Menu, Social Hour, and the 1.99 sweet-potato-fries upgrade. Keep the 2020 prices out of the page (they may be wrong); the builder keeps them in a hidden data file at most. The odd "15.99 Half sandwich" stays in the data file with display:false until the owner explains it (it sits on the Grilled Turkey, Bacon & Swiss line). |
| F2 | **Hours conflict.** Own site: Restaurant 7am–9pm, Lounge 7am–10pm, 7 days. Directories: daily 7–10pm. RestaurantJump (social copy): dining room 7–9, lounge to 10 Sun–Wed and midnight Thu–Sat, late happy-hour menu after 9. Restaurant Guru shows Thursday 7–3 (likely error). | Use the own-site hours (Restaurant 7am–9pm, Lounge 7am–10pm, 7 days a week) + preview chip "confirm hours". No live "Open now" badge until confirmed. |
| F3 | **Stale 50th-anniversary logo.** The badge says "1975 — 2025 Celebrating 50 Years" and it is now Dec 2026. | Use the badge as the business gives it (their Facebook avatar still uses it). Open question for the owner: keep or update. Do not edit the badge. |
| F4 | **"Business of the Year"** (Newberg Chamber of Commerce) is only on their own Facebook post of 6 Nov 2026; no independent confirmation. | Show as a small ribbon with source "per J's Facebook, 11/06/2026" and preview chip "confirm". |
| F5 | **Name variants:** "J's Restaurant & Lounge" (own site, Yelp) vs "J's Family Restaurant & Lounge" (Google Maps). | Use "J's Restaurant & Lounge" as the brand; the Google listing name appears only in the reviews section source line. |
| F6 | **Photos are old (2016-era, black-cloth studio style) and few** (see section 6). | Design around them honestly; ask for fresh photos (breakfast, pies/bakery, lounge, exterior). Never fill with stock. |
| F7 | **No exterior, lounge, bakery, pie or staff photo** exists in the owner's own images. | None of those is shown or implied. |
| F8 | Their own domain jsnewberg.com 301-redirects to the Weebly menu page over http. | n/a (launch note). |
| F9 | Typos in the old PDFs ("towe", "beakfast", "parmasan", "ZUCHINI", "tarter", "Chorizo SCramble") | Correct them on the page (table in 10.4) and report the list to the owner. |
| F10 | Reviews: 7 Google reviews with name/date, 3 more likely-Google, 3 Yelp, 3 Zmenu; Google 4.4★ (1,718 reviews per Restaurant Guru; counts vary 1,645–1,718 by source and date). | Section 11. Show "4.4★ on Google" with "1,700+ reviews" only if the owner agrees; otherwise show the 4.4 and "Google" without a count. |

---

## 1. Concept and mood

**"Order Up since 1975."** J's has been the Newberg family restaurant and lounge for 51 years: 50 seats in 1975 as "J's Family Diner and Pie House", 250 seats today, breakfast all day, local beef and eggs, bread and desserts baked from scratch with Bob's Red Mill flour, and a lounge with the Oregon Lottery. Their printed menus are already well designed: **cream paper, mint panels, black type, a round black badge with a calligraphic "J's" and a mint ribbon**.

The demo is a **diner counter at the kitchen pass**: cream order tickets hanging on a steel rail in front of a black pass window, mint ribbon labels, double thin rules like the logo lockup, big condensed caps with a calligraphic "J's". The 3D centrepiece is **the order rail**: the tickets are real dishes and rooms and you travel along the rail as you scroll.

Mood words: nostalgic, warm, generous, honest, community-proud, retro-elegant (not kitschy 50s: no checkerboards, no neon, no jukebox clip-art). Voice: friendly and plain, in the owner's own phrases ("Proudly serving Newberg since 1975", "Everything we make homemade we do with passion and the best ingredient of all, Love.").

---

## 2. Palette (sampled from their logo, menu PDFs and photos)

| Role | Name | Hex | Where it comes from |
|---|---|---|---|
| Main 1 | Menu cream | **#FFFEF1** | Page background of the menu PDF renders (js-work/render_main-1.png, sampled #FFFEF1); pack #FFFEF0 |
| Main 2 | Seafoam mint | **#B4E4CC** | Section bands/header bars of the menu PDFs (sampled #B4E4CC in render_main-2.png; pack #B8E6D1); logo ribbon is lighter (#B4DED2 in the badge JPG) |
| Main 3 | Badge black | **#020202** | The logo disc (site-11 badge) and pack value; used as page black sections |
| Text ink | Menu ink | **#231F20** | Body text colour in the menu PDFs (pack) |
| Support | Logo grey | **#7B8A87** | "1975" / "2025" text in the badge (sampled) |
| Support | Booth teal | **#244842** | Teal/green vinyl chairs and booths in photos site-04 / site-05 (sampled #244842) |
| Support | Ceiling burgundy | **#782A24** | Red ceiling and wood trim in site-04 (sampled #782A24) |
| Accent (rare) | Brioche orange | **#EA6612** | The bun colour in the burger photos (sampled #EA6612 from site-07); only for tiny price flags and the "SPECIAL" stamps |
| Mint tint | Mint 30% | #E1F3E9 | 30% mint on cream for table zebra stripes (derived: mix of #B4E4CC and #FFFEF1) |

Balance: cream 50%, black 25%, mint 17%, teal/burgundy/orange 8% in total. Sections alternate cream → black (food) → mint band (specials) → cream → black (footer). Mint text on cream fails contrast: **mint is only a fill; text on mint is ink #231F20 (≈ 13:1)**. Cream on black ≈ 19:1. Burgundy #782A24 text on cream ≈ 9:1; teal #244842 on cream ≈ 11:1; orange never carries text.

---

## 3. Typography (Google Fonts, free)

| Role | Font | Weights | Notes |
|---|---|---|---|
| Display | **Antonio** | 500, 600, 700 | Tall condensed caps like the Tommaso headings in their menu PDFs |
| Script | **Yellowtail** | 400 | Calligraphic like the logo "J's" and the Nautik script in the PDFs; large display only (≥ 32px) |
| Body | **Source Serif 4** (opsz axis) | 400, 500, 600, italic 400 | Minion-like serif of the PDFs, highly readable at 17px |
| UI/labels | **Antonio** 600 caps with letter-spacing | | One family for labels keeps the system tight |

### Scale per device
| Token | Laptop ≥1025 (1440) | iPad 768–1024 | Phone ≤767 (390) |
|---|---|---|---|
| Hero script "J's" | clamp(260px, 30vw, 460px) / lh .8 | clamp(200px, 34vw, 320px) | 58vw (~226px) |
| Hero outline "1975" (Antonio, stroke 2px) | 26vw / .8 | 30vw | 46vw |
| H1 secondary "RESTAURANT & LOUNGE" | clamp(48px, 5.4vw, 84px) / .95 / ls .06em | 56px | 34px |
| H2 section | clamp(72px, 8vw, 128px) / .9 / ls .01em caps | 80px | 52px |
| H3 | 36px / 1 / ls .04em caps | 32px | 26px |
| Ticket title | 36px / .95 caps | 32px | 28px |
| Body | 18px / 1.6 | 17px / 1.6 | 16.5px / 1.55 |
| Lead | 24px / 1.4 italic | 21px / 1.45 | 19px / 1.45 |
| Menu item name | Antonio 600 22px / 1.1 / ls .05em caps | 20px | 19px |
| Menu description | Source Serif 4 16px / 1.45 | 16px | 15.5px |
| Price | Antonio 600 24px | 22px | 20px |
| Nav/labels | Antonio 600 13px / ls .18em caps | 13px | 12px |
| Review text | Source Serif 4 17px / 1.55 italic | 16.5px | 16px |
Rules: lining numerals; ampersands in Source Serif italic inside Antonio headings for charm; "J's" is never set in caps (always the script); max line length 64ch.

---

## 4. Spacing, grid, shape

- Base unit 8px: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192.
- Section padding: laptop 128–192px, iPad 96px, phone 64px.
- Grid: laptop 12 columns, max 1360px, margin 64px, gutter 28px; iPad 8 columns, margin 40px, gutter 20px; phone 4 columns, margin 20px, gutter 12px.
- Motif: **double thin rule** (two 1px ink lines 5px apart) copied from the horizontal logo lockup, used above/below every H2 and between menu categories. Mint **ribbon** shape (rectangle with notched, folded ends) copied from the badge, used for section kickers.
- Radii: tickets 6px top / zig-zag bottom; cards 4px; buttons 999px pills; photos 2px (square, with a 1px ink inner keyline).
- Shadows: soft dark on tickets only (0 24px 48px rgba(0,0,0,.35)); flat elsewhere.
- Touch targets ≥ 48px; focus ring 3px #B4E4CC on black / 3px #244842 on cream, 2px offset.

---

## 5. Components

**Nav (laptop):** 76px sticky. Left: horizontal lockup logo (site-10, 388×100 → 232px wide). Centre: Home · Our Menu · Photos · Directions · Join Our Team (the old site's five items) plus Story and Reviews; 13px Antonio caps. Right: pill "CALL (503) 538-5925" (ink, 44px), outline pill "DIRECTIONS", Facebook icon (38px). Over the black hero the bar is transparent with cream text; after 80px it turns cream with a double-rule bottom.
**Nav (iPad):** 68px: lockup (180px) · pill CALL · menu button → right drawer 62vw, black, Antonio 44px links, mint numbering.
**Nav (phone):** 60px: badge icon (fb-profile-pic 200×200 → 40px) + small "J's" script · menu button → full-screen black sheet with 12vw Antonio links; **sticky bottom bar** 64px: CALL · DIRECTIONS · MENU (black, mint, cream), safe-area aware.
**Buttons:** pills 48px (phone 52px), Antonio 600 14px ls .16em caps; solid ink / solid mint / outline 2px ink. Hover (laptop): a mint fill "ticket-print" wipes up from the bottom (clip-path, 280ms). Touch: :active scale .97 + fill.
**Ticket card** (centrepiece and promos): cream, mint header strip ("ORDER" label + "No. 07"), photo 4:3, title, text, dashed rule, footer "Newberg · since 1975". Bottom edge zig-zag (CSS mask).
**Menu rows:** name (Antonio caps) · dotted leader · price (when printed) / or description only. Row padding 16px 0; hairline double rule between categories. Add-ons shown as small ink-outline chips ("Add bacon", "Gluten free bread (additional)"). Allergen note ("Consuming raw or undercooked…", "shared cooking and preparation areas…") in a footer block of every menu tab.
**Category tabs:** laptop: sticky left column list (Antonio 22px) with a mint dot on the active one; iPad: horizontal chip row under the nav; phone: chip row + accordion per category.
**Breakfast-special cards (Mon–Fri 7–11):** 7 cards in a grid (laptop 4 + 3, iPad 3 columns, phone 1 column swipe): mint card, dish name (THE YAMHILL etc.), description, price in a brioche-orange circle (Antonio 28px), footnote below the grid.
**Social Hour panel:** black card, two mint pills ("Family Dining Room 2:30pm–4:30pm", "Lounge 3pm–6pm"), 9 items with prices in 2 columns, small print.
**Kid's menu:** cream card with a mint ribbon "12 and under"; no cartoons (the PDF's kid drawings are NOT used).
**Review cards:** cream on black sections or black-outline on cream; 4px radius; stars in brioche orange; name Antonio 600; date/source line small caps; text italic serif. Same size for all ratings.
**Hours block:** double-rule box: "Restaurant 7am–9pm", "Lounge 7am–10pm", "7 Days a Week", plus "Social Hour" lines; chip "confirm hours".
**Staff block:** "General Manager Bonnie Weeks · Assistant General Manager Danesa Knox · Assistant Manager Autumn Lauber" as in the old homepage, 3 small cards.
**Footer:** ink background, mint double rule on top, giant script "J's" in cream (outline) behind the address; address, phone, email, hours, Facebook, Instagram, "Join Our Team", "© 2026 J's Restaurant & Lounge". Preview line "Redesign proposal by GunaFix · not the official site".
**Lightbox / cursor:** cream disc cursor 14px → mint 72px "VIEW" over photos (fine pointer only). Lightbox black 94%, swipe, Esc.

---

## 6. Photo plan (real photos only)

Policy: only the business's own images. Paths: P = /workspace/gunafix-leads/research/js-restaurant-lounge-newberg-photos/ · W = /workspace/gunafix-leads/research/js-work/. Copy used files into assets/, convert to AVIF/WebP at native size, never upscale > 1.12×, record origin in SOURCES.md. **No AI, no stock, no illustrations/cartoons.**

### 6.1 Usable photos (all from jsnewberg.weebly.com unless noted)
| ID | File | Native | What it shows | Where | Crop / treatment | Max display |
|---|---|---|---|---|---|---|
| JS-1 | P/site-07-img-20160703-143516805-hdr_orig.jpg | 1066×800 | Tall burger: lettuce, tomato, red onion, pickles, fries, on black cloth | **Hero** burger "spotlight"; Burgers category preview; rail ticket "Burgers" | Placed on the black hero panel with mix-blend-mode: lighten and a radial feather mask (ellipse 62% 66%) so the black cloth dissolves into #020202 | 760px |
| JS-2 | P/site-06-blackened-salmon_1_orig.jpg | 600×800 | Blackened salmon burger with coleslaw, tomato, lettuce, fries | Rail ticket "Blackened Salmon Burger"; Burgers tab | 3:4 portrait ticket photo | 600px |
| JS-3 | P/site-08-img-20160703-144240634-hdr_orig.jpg | 1066×800 | Burger with bacon, onion rings, lettuce, fries | Gallery; Burgers preview | 4:3 | 760px |
| JS-4 | P/site-09-img-20160703-151701484_1_orig.jpg | 1066×800 | Burger with bacon, mushrooms, lettuce, red onion, pickle, fries | Gallery | 4:3 | 760px |
| JS-5 | P/site-01-11203009-1656140807953426-822656584049886236-n_orig.jpg | 960×720 | Salad with blue-cheese crumbles, bacon, avocado, egg, croutons, olives, tomato | Rail ticket "Fresh Salads"; Salads preview | 4:3 | 700px |
| JS-6 | P/site-02-11216232-1656151797952327-1546925791057889708-o_orig.jpg | 1066×800 | Breaded fried chicken on a salad with bacon, olives, tomato, croutons | Gallery; Lunch preview | 4:3 | 760px |
| JS-7 | P/site-03-11229826-1656140804620093-1398988538639233680-n_orig.jpg | 960×720 | Grilled chicken salad with feta, red onion, Kalamata olives | Rail ticket 05 "Salads, your way"; Salads preview alt | 4:3 | 700px |
| JS-8 | P/site-12-og-image-1946502.jpg | 400×266 | Biscuits smothered in white country gravy | Rail ticket "Biscuits & Gravy"; Breakfast preview | 3:2, used at ≤ 400px as a small print | 400px |
| JS-9 | P/site-04-3950_1_orig.jpg | 600×800 | Busy dining room, teal vinyl chairs, red ceiling, ceiling fans (guests visible from behind/side) | Rail ticket "Dine-in"; Story section | 3:4; keep guests small, no zoom; flag privacy | 480px |
| JS-10 | P/site-05-3954_1_orig.jpg | 600×800 | Long dining room, teal booths by the windows, plants | Rail ticket "250-seat…"; Story | 3:4 | 480px |
| JS-11 | P/site-11-header-bg-js-50th-logo-1000x667.jpg | 520×347 | Round badge "J's · 1975 — 2025 · Celebrating 50 Years" on white | **Hero badge**, rail ticket 0 | mix-blend-mode: multiply on cream; max 460px; on black place inside a cream circle | 460px |
| JS-12 | P/site-10-js-50th-logo-with-text-horizontal.jpg | 388×100 | Lockup: badge + "RESTAURANT & LOUNGE / BAKERY / BREAKFAST • LUNCH • DINNER / 7 DAYS A WEEK" | Nav logo, footer | as is, multiply on cream | 232px (up to 388px) |
| JS-13 | P/fb-profile-pic.jpg | 200×200 | The round badge (Facebook avatar) | Favicon/touch icon, phone nav icon | circle crop | 64px |
| JS-14 | P/rg-interior-2026-09.jpg | 550×733 | Table with water glasses, coffee mug, spindle-back chairs at a counter, RESTROOMS sign (Restaurant Guru, Sept 2026) | Optional gallery print | **Crop to the top 60% (y 0–0.60) to remove the cartoon sticker** at bottom right → 550×440. Third-party host; plausibly a guest photo: flag, use only if the owner agrees | 440px |

### 6.2 Reference only (do not place)
P/restaurantji-01.jpg and restaurantji-02.jpg (aggregator collages: include a menu page, a group of young people and a man at the lounge counter: third-party, people identifiable), W/render_*.png (renders of the menu PDFs: use as visual reference for layout/colours), W/hi_*_crop.png, W/contact_sheet*.png, W/logos.png.
The four PDFs themselves are the owner's documents: offer them as "Download PDF" links (Full menu, Breakfast Specials, Kid's Menu, Social Hour) from W/*.pdf.

### 6.3 Excluded
Anything on Weebly theme backgrounds, the dead Urbanspoon badge, and the mascot-style cartoons. **Kid's menu line-drawings are not used.**

### 6.4 Shortage handling
- Own usable photos: 9 food/room photos + gravy + logos. Food shots are all 2016-era "plate on black cloth", so black food sections are the natural stage; mix-blend + feathering lets them melt into the page without fake cut-outs.
- Missing: breakfast skillets/pancakes/omelettes, prime rib, pies and bakery (the brand is "Pie House" and "Bakery"), lounge/bar, exterior sign, staff, community. **Do not mock or suggest them.** The bakery/pie story is told with type only and the line from the menu ("fresh baked breads, desserts and breakfast treats made from Bob's Red Mill raw materials").
- Request from owner: 10–15 current photos (breakfast plates, pie slice, lounge, exterior, sign).

---

## 7. 3D centrepiece: "The Order Rail"

**Idea:** a kitchen order rail. Cream tickets hang from a steel rail running away from you into a black pass window. Each ticket carries a real J's photo and a line from their own menu/story. As you scroll you glide along the rail: the active ticket swings face-on in the centre, the next ones line up behind it getting smaller, finished tickets sweep past your shoulders and out of view. It differs from fan, fold, cube, ring, coverflow, sign and flip: it is a **depth corridor of hanging pendulum cards**, camera-driven.

### 7.1 Construction (CSS 3D)
- Pinned stage .rail-stage: height 100svh, background #020202 with a faint vertical gradient to #0b0b0b; perspective 1800px (phone 1200px), perspective-origin 50% 22% (the rail seems to run up and away).
- .rail-bar: a 14px steel bar (linear-gradient #E9ECEB → #9AA6A3 → #E9ECEB) spanning the full width at 14svh, with a small shadow below; 12 brackets (6×16px) every 120px. Along z the bar is drawn in perspective as 3 long segments (1 plane rotated rotateX(90deg), width 14px, length 6000px) so it converges convincingly.
- .ticket i (i = 0…9): 360×560px (laptop; phone 305×480), position absolute, left 50%, top 14svh, transform-origin 50% 0 (the clip); transform: translate3d(x_i, 0, z_i) rotateY(r_i) rotateZ(sway_i). A metal clip (CSS: 26×38px rounded rect, gradient) at the top overlapping the bar.
- Depth law: z_i = −i × 520px (phone −i × 340px); x_i = (i odd ? 1 : −1) × min(i, 3) × 90px (zig-zag so tickets don't hide each other); r_i = (i odd ? −1 : 1) × min(i,3) × 6deg. A camera value C (0…N−1, driven by scroll) shifts every ticket's z by +C × 520px. The ticket at C ≈ i is at z = 0, x = 0, r = 0.
- Passed tickets (C > i): z grows positive, x eases outward (± 140% of width), r → ±38deg, opacity → 0 over the last 300px before the camera plane; pointer-events none.
- Ticket content (back faces hidden): mint header "ORDER · No. 0i", photo 4:3 (or 3:4 for JS-2), title, 2–3 lines of the business's own words, dashed rule, footer "J's · Newberg · since 1975", CTA arrow "See on the menu".
- The shadow of each ticket falls on the black pass wall: a blurred dark ellipse under it scaled with distance.

### 7.2 The 10 tickets (all text from the old site/pack; photos from 6.1)
| No. | Photo | Title | Copy |
|---|---|---|---|
| 00 | JS-11 badge | SINCE 1975 | "Proudly serving Newberg since 1975!" · "Back in 1975 J's started as J's Family Diner and Pie House, a 50-seat small family restaurant…" |
| 01 | JS-1 | BURGERS | "Our all-natural 1/2 lb. burgers are locally sourced from Newport Pride, a co-op of local ranchers. No growth hormones, no antibiotics—Only natural grass grazed and vegetarian-fed English Angus!" |
| 02 | JS-2 | BLACKENED SALMON BURGER | "4 oz. salmon fillet seared with Cajun seasoning, topped with fresh coleslaw, lettuce, tomato, onion and creamy chipotle aioli" |
| 03 | JS-5 | FRESH SALADS | "All salads are served with our homemade Brioche dinner roll." |
| 04 | JS-8 | BISCUITS & GRAVY | "Our homemade biscuits smothered in country sausage gravy." |
| 05 | JS-7 | SALADS, YOUR WAY | "Substitute Romaine lettuce on any of our salads." (menu text under Fresh Salads) |
| 06 | JS-3 | COOKED TO ORDER | "All burgers are cooked to order, and served on our own homemade brioche buns." |
| 07 | JS-10 | 250 SEATS | "…our 250-seat family restaurant and lounge." |
| 08 | JS-9 | DINE-IN · TAKE-OUT · CURBSIDE | "Dine-In Service · Full Menu Lounge, Oregon Lottery · Take-Out and Curbside Pick-Up · 7 Days a Week" |
| 09 | no photo (cream ticket with a big phone number in Antonio and a mint stamp "ORDER UP") | CALL US | "(503) 538-5925" · "Restaurant 7am–9pm · Lounge 7am–10pm" · buttons Call / Directions |
Photos are never captioned with a dish name they might not show (JS-5, JS-7, JS-3 captions are menu-category lines, not dish claims).

### 7.3 Scroll behaviour
- ScrollTrigger pins .rail-stage for (N−1) × 70vh + 100vh (≈ 730vh laptop; ≈ 640vh phone at 60vh per ticket), scrub 0.8 on the camera C (gsap.quickTo/ timeline).
- When a ticket becomes active (|C − i| < 0.15): its sway gets a one-time elastic "ding" (rotateZ ±3° damped over 0.9s) and the HUD counter flips (digit roll).
- HUD: left "No. 03 / 09" counter (Antonio 120px, outline), right: the ticket's category in script "Fresh Salads"; bottom: a thin mint progress bar and a small "scroll" cue that disappears after the first ticket.
- The previous section's final heading is mirrored in the first ticket: the cream hero fades to black as the stage enters (background colour tween over 40vh).
- Exit: the final ticket (CALL US) stays; the pass shutter (black top/bottom bars) slides open to reveal the cream menu section (clip-path curtain, 0.9s).

### 7.4 Pointer
- Stage tilt: rotateY(px × 6°) rotateX(−py × 3°) with quickTo 0.9s; ticket under the cursor lifts translateZ +40px with a deeper shadow; cursor becomes the mint "VIEW" disc; click jumps to the matching menu category (lenis.scrollTo).
- Tickets ahead respond with a tiny parallax: x += px × 12px × depth.

### 7.5 Idle
- Pendulum sway on every visible ticket: rotateZ = sin(t × 0.9 + i × 1.3) × 1.5° (transform-origin at the clip); the steel rail glints: a 2s linear highlight travelling along the bar every 7s.
- Pauses off-screen and on hidden tab.

### 7.6 Responsive behaviour
- **Laptop:** as above, tickets 360×560, pointer tilt, HUD left/right.
- **iPad portrait:** tickets 320×500; x offsets halved; perspective 1400px; HUD counter small (top-left) and category script under the ticket; no pointer tilt; tap a ticket = next ticket (camera tween 0.8s) and long pin 60vh per ticket.
- **iPad landscape 1180×820 (laptop layout, touch):** laptop grid, tickets 320×500, no pointer; drag horizontally on the stage also steps the camera (touch-action: pan-y so vertical scroll stays native).
- **Phone:** tickets 305×480, perspective 1200px, perspective-origin 50% 12%; **x offsets 0** and next tickets peek as a deck (each deeper ticket only 22px higher and 0.9× smaller) so the corridor reads as a stack; swipe up/down scroll as usual; tap on the ticket opens it as a bottom sheet with the full description and the menu link.

### 7.7 Reduced motion and fallback
- prefers-reduced-motion or no 3D: no pin. The tickets become a **horizontal scroll-snap row** (82vw / 360px wide cards, native swipe) without tilt, sway or camera; HUD counter static. The hero burger and badge stay static.

---

## 8. Motion system

- **Lenis** (cdn.jsdelivr.net/npm/lenis@1.1.20, defer): lerp 0.09, smoothWheel true, syncTouch false; anchors via lenis.scrollTo with offset −76. lenis.on("scroll", ScrollTrigger.update); gsap.ticker drives lenis.raf; lagSmoothing(0).
- **GSAP 3.12.5 + ScrollTrigger**, **SplitType 0.3.4** via CDN, defer.
- **Headline reveal:** masked split-text; chars of Antonio headings slide up 110% with stagger .028, expo.out 1.1s; the script "J's" draws in with a clip-path left→right 1.2s (like a pen stroke).
- **Hero layers (laptop):** back: outlined "1975" (Antonio, stroke 2px at 18% ink) drifting 0.2× scroll; middle: burger spotlight floating (translateY ±10px sine 6s) with parallax 0.08×; front: script "J's" 0.04× the other way; ribbon over them. Pointer parallax ±14px / ±8px / ±22px.
- **Kitchen-printer reveal:** menu categories print line by line: each row clip-path inset(0 0 100% 0) → inset(0), ease steps(6) (paper-printer stutter), stagger .05, on category change and on scroll-in.
- **Pass-shutter transition:** page load (once per session): two black panels (top/bottom) with a 6px mint edge open from the middle in 0.9s, the double-rule logo fades in at the centre first. Section anchors use a quick 0.4s mint wipe.
- **Marquee:** "LOCALLY SOURCED" strip of the owner's own partner names in outlined Antonio: **ST. HELEN'S BEEF ✦ CARLTON FARMS ✦ YAMHILL FARMS ✦ COUNTRY NATURAL BEEF ✦ WILLAMETTE EGG FARMS ✦ BOB'S RED MILL ✦ NEWPORT PRIDE ✦ DAKOTA ROAST ✦ ZENNER'S** (names as written in the menu text), 64s loop, reverses with scroll velocity. Appears once under the hero and once above the footer.
- **Pinned section:** the Order Rail (section 7). A second light pin: the Story timeline (laptop only): "1975 → 1999 → today" the three paragraphs swap beside the two interior photos for 3 × 80vh.
- **Cursor-reactive menu (laptop):** hovering a category in the left list shows its photo preview (category-level only: Breakfast → JS-8, Burgers → JS-1, Salads → JS-5, Lunch → JS-6) in a 220×165 ticket-shaped print following the cursor; touch: tapping a category header expands a thumbnail.
- **Floating idle loops:** hero burger, ribbon (2° tilt), badge (±3° rotateZ, 8s).
- **Reduced motion:** Lenis off; shutter off; split-text off; no pins; marquee static; hover previews as static thumbnails; tickets as a swipe row; transitions ≤ 150ms colour/opacity only.
- **Performance budget:** LCP = hero H1 text; JS < 160KB gz; images AVIF/WebP, lazy below the fold, hero burger preloaded at 760w; max 10 tickets × 1 photo decoded lazily as they approach (IntersectionObserver by camera distance); no backdrop-filter; mobile ≥ 55fps (iPhone 12 / iPad 9).

---

## 9. Layout per device

Breakpoints by width: **Laptop ≥1025px** (1440×900); **iPad 768–1024px** (820×1180 portrait; 1024×768 landscape); **iPad landscape 1180×820** is ≥1025px so it uses the laptop grid with touch rules (pointer: coarse → no cursor effects, svh units, larger targets); **Phone ≤767px** (390×844).

### 9.1 Laptop
- **Hero (100svh):** split 7/5. Left on cream: ribbon "Proudly serving Newberg since 1975!" (mint) over the script "J's" (30vw, black) with the outlined "1975" behind; "RESTAURANT & LOUNGE" Antonio 5.4vw; the one-line promise "Breakfast • Lunch • Dinner · 7 Days a Week" with the Bakery word as in the lockup; pills CALL (503) 538-5925 · VIEW THE MENU · DIRECTIONS; the hours block chip under. Right (cols 7–12): a black panel bleeding off the right/top edge (clip-path diagonal 6° cut on the left edge) holding the burger JS-1 floating; the badge JS-11 (260px) overlapping the panel's lower-left corner. Marquee at the bottom.
- **Info strip:** four tiles: "Dine-In Service", "Full Menu Lounge, Oregon Lottery", "Take-Out and Curbside Pick-Up", "7 Days a Week" with big icons made of type (no clip-art), each separated by double rules.
- **Order Rail** (pinned, 730vh).
- **Menu:** 12-col: left sticky category list (cols 1–3, with hover photo preview), right content (cols 4–12) in two columns of rows, receipt-print reveal. Above: tabs "Breakfast · Lunch · Dinner · Kids · Social Hour · Specials". PDF download buttons on the right.
- **Breakfast Specials (mint band):** 7 cards 4+3, then the footnote; "Mon–Fri 7am–11am (Dine-In Only)".
- **Social Hour (black):** two columns: pills with times left, the 9 items with prices right.
- **Story (cream, pinned timeline):** left sticky big years; centre paragraphs; right two tall prints JS-9/JS-10 with parallax; below, the sourcing paragraph and partner list.
- **Family dining & lounge:** two equal panels; hover on one expands it to 62% (flex-grow), the other shrinks to 38% with its text; each panel lists its hours and services (restaurant 7am–9pm; lounge 7am–10pm, Oregon Lottery, 21+ only if the owner confirms: the pack's RestaurantJump snippet says adults-only lounge for guests 21+; add chip).
- **Gallery:** asymmetric mosaic of the 9 food/room photos (2 large, 4 medium), hover zoom 1.04, click lightbox; Facebook CTA "Friend Us on Facebook!" (the old site's own wording) under it.
- **Reviews:** left sticky score block, right 2-column masonry (Google first, then the other sources with labels).
- **Join Our Team (mint band):** big heading, "Employment Application" PDF button, optional hiring ribbon "WE'RE HIRING COOKS — START ASAP!" (J's Facebook post 08/10/2026: preview chip "confirm still open").
- **Visit:** hours block, address, phone, email, staff cards, map card (OpenStreetMap embed greyscale, 480px) + "Get directions" (Google Maps link from the old site's Directions item), parties-of-8 note.
- **Footer** as in section 5.

### 9.2 iPad (768–1024px)
- **Nav:** 68px with lockup + CALL pill + drawer.
- **Hero portrait 820×1180:** stacked: ribbon; script "J's" 34vw centred; "RESTAURANT & LOUNGE"; burger JS-1 on a black rounded band (full width, 56vw high) with the badge overlapping its top-left; pills in a row; below that the hours block. Landscape 1024×768: two columns 52/48, burger panel on the right.
- **Rail:** as 7.6 (tickets 320×500).
- **Menu:** category chip row (horizontal, sticky under nav) + a single column of rows in 2 columns where the width allows (≥ 820px); tap a chip → print reveal; photo preview as inline thumbnail on tap.
- **Specials:** 3 cards per row (3+3+1 centred).
- **Social Hour:** stacked pills then 2-column items.
- **Story:** no pin; stacked: years row, paragraphs, two prints side by side (3:4 each).
- **Dining/lounge:** two stacked cards with tabs (tap to switch) instead of hover-expand.
- **Gallery:** 3 columns; **Reviews:** 2 columns; **Visit:** two columns (info | map).
- Hover → tap everywhere; sticky bottom action bar is NOT used on iPad (the nav pill is enough).

### 9.3 Phone (≤767px, 390×844)
- **Nav:** 60px + black full-screen sheet + sticky bottom bar (CALL · DIRECTIONS · MENU).
- **Hero:** ribbon; script "J's" 58vw; "1975" outline behind at 46vw; "RESTAURANT & LOUNGE" 34px; burger JS-1 on a black full-bleed band 62vw high; badge 120px overlapping; two full-width pills (CALL, VIEW THE MENU); hours chip.
- **Rail:** 305×480 tickets in a deck, 640vh pin (60vh per ticket), tap opens bottom sheet.
- **Menu:** chip row sticky; categories as accordions (first open), rows 56px min, prices right-aligned, add-on chips wrap; PDF download list at the end.
- **Specials:** horizontal snap carousel (cards 78vw) with the footnote under.
- **Social Hour:** vertical card, two pills stacked, items in one column.
- **Story:** years as a small vertical stepper; paragraphs; prints in a swipe pair.
- **Dining/lounge:** tabs (two buttons) switching a single panel.
- **Gallery:** 2-column masonry, "more" button; **Reviews:** snap carousel (cards 84vw) grouped by source with a sticky label; **Join Our Team:** full-width card with button; **Visit:** stacked cards, map 260px.
- No parallax, no marquee reversal, shutter shortened to 0.6s.

---

## 10. Content inventory (original language: English)

### 10.1 Section map
| Section | Content (source) |
|---|---|
| Nav | Home, Our Menu, Photos, Directions (Google Maps place link from the old site), Friend Us on Facebook! (http://www.facebook.com/js.newberg), Join Our Team! |
| Hero | "J's Restaurant & Lounge" · "Proudly serving Newberg since 1975!!!" (display one "!" and list it in the corrections table) · "Call Us" tel:5035385925 |
| Info strip | "Dine-In Service" · "Full Menu Lounge, Oregon Lottery" · "Take-Out and Curbside Pick-Up" · "7 Days a Week" |
| Hours | "Restaurant 7am-9pm / Lounge 7am-10pm" (conflicts: F2) |
| Staff | General Manager: Bonnie Weeks · Assistant General Manager: Danesa Knox · Assistant Manager: Autumn Lauber |
| Contact | Phone (503) 538-5925 · Email jsnewberg@gmail.com · Address 2017 Portland Rd, Newberg, OR 97132 (the old site never writes the address out; it is in the Directions link and every directory) · second phone +1 (503) 538-3569 is unverified (allbiz only): do NOT show |
| Menu | 10.3 (A–D) |
| Story | 10.2 |
| Jobs | "Join Our Team!" · "Employment Application" (PDF js_employement_application.pdf; the file name has a typo, rename to js_employment_application.pdf when hosting). The form asks for: applicant name; home/work/cell phone; street; city, state and zip; position of interest 1 and 2; personal reference + phone; work experience (position & reason for separation, company/phone/direct supervisor, from, to); education history (high school, vocational, undergraduate, graduate); hours of availability Mon–Sun, weekends yes/no, holidays yes/no; technical skills; interest in position; other; applicant signature and date |
| Social | Facebook (own site link) · Instagram https://www.instagram.com/jsrestaurant.newberg/ (from Restaurantji; not on their own site: chip "confirm") · TripAdvisor and Yelp listing links only as review sources |
| Awards | "Business of the Year" (F4) |
| Booking | Phone only ("Accepts reservations" per directories; no widget): CTA "Call to reserve" |
| Policy | "Parties of 8 or more will be subject to 18% gratuity." |
| Footer | Menu footers (raw/undercooked and shared-kitchen notes), © 2026 |

### 10.2–10.6 Verbatim pack content (source of truth: copy text exactly, applying only the corrections in the table below)

Reference map: **10.2** = *Story / about text*; **10.3** = *Menu (4 PDFs…)* with parts **A** main menu, **B** Breakfast Specials, **C** Kid's Menu, **D** Social Hour; the other blocks below are pages, contact, hours, booking, social.

**Corrections to apply on the page (and report to the owner):** "looking towe future" → "looking toward future"; "beakfast reds" → "breakfast reds"; "parmasan" → "parmesan"; "FRESH CUT ZUCHINI spears" → "FRESH CUT ZUCCHINI spears"; "tarter sauce" → "tartar sauce"; "Chorizo SCramble" → "Chorizo Scramble"; "Proudly serving Newberg since 1975!!!" → one "!"; lower-case dish names in the PDF ("quesadilla", "fettuccine alfredo", "choice new york strip steak*") → title case; "Js PASTA and meatballs" → "J's Pasta and Meatballs"; "Hand buttermilk-battered chicken tenders" keep as written (flag: probably "hand-battered").

### Pages (sitemap.xml lists 4 URLs, all `<lastmod>2025-04-19T19:37:34+00:00</lastmod>` = 19 Apr 2025, 21:37 Berlin time)
Navigation: Home `/` · Our Menu `/our-menu.html` · Photos `/photos.html` · Directions (external Google Maps link) · Friend Us on Facebook! (external Facebook link) · Join Our Team! `/join-our-team.html`

- **Home**: banner "J's Restaurant & Lounge / Proudly serving Newberg since 1975!!!" with a "Call Us" link (`tel:5035385925`). Body text:
  "Dine-In Service / Full Menu Lounge, Oregon Lottery / Take-Out and Curbside Pick-Up / 7 Days a Week"
  "Restaurant 7am-9pm / Lounge 7am-10pm"
  "General Manager: Bonnie Weeks / Assistant General Manager: Danesa Knox / Assistant Manager: Autumn Lauber"
  "Phone Number: (503) 538-5925 / Email: [Cloudflare-protected]"
  "Find us on Facebook". Footer: "Powered by [Weebly logo] · Create your own unique website with customizable templates. Get Started".
  No address is written on the page. The address only appears inside the "Directions" Google Maps URL.
- **Our Menu**: four buttons, each opening a PDF (see below). There is no HTML menu.
- **Photos**: a gallery of 9 photos (see section 2). There are no captions and no alt text on the gallery images.
- **Join Our Team!**: one link, "Employment Application", to `/uploads/1/0/8/4/10841141/js_employement_application.pdf` (2 pages, PDF created 29 Nov 2023; the file name misspells "employment").

### Contact details
| Item | Value | Source |
|---|---|---|
| Phone | (503) 538-5925 | Own homepage; matches all directories |
| Second phone | +1 (503) 538-3569 | Only on allbiz.com (a directory). Not on their site, so treat as unverified |
| Email | **jsnewberg@gmail.com** | Own site, Cloudflare-protected; I decoded it and it matches the tracker. It appears on all 4 pages |
| Address | 2017 Portland Rd, Newberg, OR 97132 | Google Maps "Directions" link on the site; directories. **Not written out on any page** |
| Own domain | **jsnewberg.com** (and www.jsnewberg.com) | Listed as "Website" on RestaurantJump, Wanderlog, Checkle, restaurants10 and allbiz. DNS: Squarespace (198.49.23.145 / ext-sq.squarespace.com). **https://jsnewberg.com/ returns HTTP 301 → `http://jsnewberg.weebly.com/our-menu.html`**, so the menu page opens, not the homepage, and it goes over plain http |

### Opening hours: CONFLICT
| Source | Hours |
|---|---|
| Own homepage | "Restaurant 7am-9pm / Lounge 7am-10pm", "7 Days a Week" |
| Yahoo Local, Yelp, Restaurantji, Wanderlog, MapQuest, Zmenu, restaurants10 | Daily 7:00 AM – 10:00 PM |
| RestaurantJump "Social Profile" (wording looks like it was copied from their social media) | "Our family dining room is open daily from 7 AM – 9 PM. For guests 21+, our adults-only lounge offers Oregon Lottery and extended hours: 7 AM – 10 PM (Sun–Wed) and until midnight (Thu–Sat). While our full dinner menu is served until 9 PM, the lounge stays active with a late-night happy hour food menu available from 9 PM until close." |
| Restaurant Guru | Daily 7AM-10PM, **but Thursday 7AM-3PM** (looks like a directory error) |
| Allbiz | Daily 7:00 AM – 9:00 PM |

The design team should confirm hours with the business before publishing them.

### Story / about text
The website has **no About/story page**. The story is on page 1 of the main menu PDF. Verbatim (from `js_restaurant_-_large_6-page_menu_-_web.pdf`, extracted with pdftotext):

> Here at J's we are very proud to be a part of our great Newberg community, celebrating our past and looking forward to the future.
>
> Back in 1975 J's started as J's Family Diner and Pie House, a 50-seat small family restaurant that was a welcome new casual dining experience for the people. Originally built here in Newberg as the 4th restaurant in the J's group, this was met with great excitement by the community. And still today we continue the tradition of proud service and freshest foods which was established by the original owner.
>
> Very soon after opening, General Manager Craig took over as owner and operated J's with great success until 1999. During this period 3 building additions were added on to accommodate demand which morphed the building into what you see today, our 250-seat family restaurant and lounge.
>
> In 1999, the current owner Sean Reed and his father Jim took over and began the current legacy, always looking towe future trends with constant guardianship honoring the past, in fact today's current menu still has 25% of the original menu's crowd favorites represented.
>
> Over the last decade, we have diligently worked to continue to improve with forward looking stewardship focused on local and sustainable fresh from scratch products. Every day we make conscientious decisions to source responsibly, always looking for the closest regional products with no GMO's and absolutely no growth hormones.
>
> Our current menu features all locally sourced meats and produce from great partners such as St. Helen's Beef, Carlton Farms, Yamhill Farms, Country Natural Beef, the list goes on and on. We create from scratch daily fresh baked breads, desserts and breakfast treats made from Bob's Red Mill raw materials. Homemade soups – you bet. Everything we make homemade we do with passion and the best ingredient of all, Love.
>
> Thank you for making the decision to join us here at your family restaurant, the staff looks forward to serving you with enthusiasm and a drive to be the best at what we do. We hope you can feel the difference that local and passion makes in your dining experience.
>
> Enjoy your visit today!

Typo in the original: "looking towe future" (probably "toward").

Owner: **Sean Reed** (menu story; allbiz lists "Sean Reed – Owner"; the 6 Nov 2026 Facebook post thanks "our owner, SEAN REED"). The cover of the menu and breakfast-specials PDFs carries a "1975 — 2025 · Celebrating 50 Years" logo.

### Menu (4 PDFs linked from /our-menu.html)
All four PDFs were downloaded on 7 Dec 2026. The main menu was transcribed with `pdftotext -layout` (poppler). The breakfast-specials, kids and social-hour PDFs have **no text layer** (they are image-only; pdftotext returned nothing), so I rendered them with `pdftoppm` and read the text from the images.

| Button on site | File | Pages | PDF created | Prices? |
|---|---|---|---|---|
| "Breakfast, Lunch & Dinner Menu" | `/uploads/1/0/8/4/10841141/js_restaurant_-_large_6-page_menu_-_web.pdf` | 6 | 12 Nov 2024 (server Last-Modified 12 Nov 2024) | **Almost none**: only "15.99 Half sandwich" and "Substitute sweet potato fries for only 1.99." |
| "Kid's Menu" | `/uploads/1/0/8/4/10841141/js_restaurant_-_kids_menu_2024.2025-cropped.pdf` | 1 | 12 Nov 2024 | Yes |
| "Breakfast Specials Mon-Fri 7AM - 11AM ( Dine-In Only )" | `/uploads/1/0/8/4/10841141/js_restaurant_-_breakfast_special_menu_2024.25-cropped.pdf` | 1 | 12 Nov 2024 | Yes |
| "Daily Happy Hour Family Dining & Lounge ( Dine-In Only )" | `/uploads/1/0/8/4/10841141/js_restaurant_-_social_hour_menus_2024.25-cropped.pdf` | 1 (titled "SOCIAL HOUR") | 12 Nov 2024 | Yes |

**Unlinked older menu with prices:** `https://jsnewberg.weebly.com/uploads/1/0/8/4/10841141/js-menu-for-web.pdf` (6 pages, PDF created 23 Apr 2020, server Last-Modified 11 Apr 2024). It still answers 200 but is **not linked** from the current site. It has the same layout and story, but **with prices**, e.g. "NEW YORK STEAK & Local Farm Fresh Eggs … 14.99", "Our Famous Chicken Fried Steak … 12.99", "Two Egg Breakfast With choice of above sides 7.99", "Greek Omelette 10.99". So the Nov 2024 main menu looks like a reprint with the prices removed. Design note: only use these 2020 prices if the business confirms they're still valid.

#### A. Main menu: Breakfast, Lunch & Dinner (6-page PDF, verbatim, prices as printed, i.e. almost none)
Cover: "BAKERY / BREAKFAST • LUNCH • DINNER / 7 DAYS A WEEK", 50-years logo "1975 — 2025 · Celebrating 50 Years", "RESTAURANT & LOUNGE", story (above), "Proudly Serving Newberg Since 1975".

**BREAKFASTS – TRADITIONAL** ("Traditional breakfasts are served with fresh eggs from the local Willamette Egg Farms, your choice of fresh hash browns or our famous breakfast reds & toast (egg whites available — just ask)")
- NEW YORK STEAK & Local Farm Fresh Eggs: 10 ounce New York Steak lightly seasoned and cooked to order
- Ranch Breakfast 3x3: Three local farm fresh eggs, three bacon & three sausage links
- Two Egg Breakfast: With choice of above sides
- Our Famous Chicken Fried Steak: Topped with our homemade country gravy, served with two local farm fresh eggs
- Classic Traditional Breakfast: Two local farm fresh eggs any style served with choice of bacon (regular or pepper), ham, sausage links, or Zenner's apple chicken sausage
- (Callout) Substitute your toast with gluten free bread (additional)

**BISCUITS & BENEDICTS**
- BISCUITS & GRAVY: Our homemade biscuits smothered in country sausage gravy. Single Half Full
- J's Biscuits & Gravy Breakfast: Homemade biscuits smothered in country gravy, served with two local farm fresh eggs & your choice of bacon (regular or pepper), ham, sausage links, or Zenner's apple chicken sausage
- florentine pepper bacon benedict: Grilled English muffin, pepper bacon, sautéed spinach and poached eggs topped with hollandaise and green onion. Served with choice of shredded hash browns or our famous **beakfast** reds *(typo in original)*
- Portland Benedict: Grilled English muffin, Canadian bacon & poached eggs topped with hollandaise. Served with choice of fresh shredded hash browns or our famous breakfast reds
- Sitka Benedict: Grilled English muffin, tomato & scrambled eggs topped with hollandaise & avocado. Served with choice of fresh shredded hash browns or our famous breakfast reds

**OMELETTES** ("Our 4 egg omelettes (from locally-sourced Willamette Egg Farms) are served with your choice of fresh shredded hash browns or our famous breakfast reds & toast.")
- Farmers Omelette: Ham, bacon, sausage, onion & green peppers topped with Swiss cheese & our homemade country gravy
- Oregon Bay Shrimp Omelette: Bay shrimp with cheddar cheese topped with fresh avocado & sour cream
- J's Omelette: Sautéed Zenner's apple chicken sausage, fresh mushrooms & Swiss cheese
- Greek Omelette: Kalamata olives, feta cheese, tomato, onion, spinach
- Veggie Omelette: Fresh zucchini, tomatoes, onions, green peppers & fresh sliced mushrooms topped with cheddar cheese
- Denver Omelette: Ham, green peppers, onions & cheddar cheese
- (Callout) STUFF IT! Stuff your hash browns or breakfast reds (Cheddar cheese, sour cream & green onions) / Add bacon (additional)
- **Create Your Own Omelette**: Start with our fluffy four egg omelette | two egg omelette. Add all the ingredients you like to make your own masterpiece (additional). Ingredients: Ham, Bacon, Onions, Sausage, Tomatoes, Black Olives, Mushrooms, Sour Cream, Spinach, Zucchini, Cheddar, Monterey Jack, Pepper Jack, Swiss, Feta, Taco Meat, Bell Peppers, Kalamata Olives, Jalapeños, Pico de Gallo, Apple Chicken Sausage (additional)

**SPECIALTY SKILLETS** (corner note: "Parties of 8 or more will be subject to 18% gratuity.")
- Veggie Skillet: Zucchini, mushroom, onion, green pepper & tomato, scrambled with eggs & breakfast reds, topped with cheddar cheese, served with toast
- Corned Beef Hash Skillet: Sautéed old fashioned corned beef hash with fresh shredded hash browns, onions, and topped with farm fresh eggs. Served with toast
- florentine pepper bacon Skillet: Sautéed breakfast reds, pepper bacon and spinach topped with farm fresh eggs, hollandaise and diced tomato. Served with toast
- Ranch Skillet: Diced ham, green peppers, onions, breakfast reds, & farm fresh scrambled eggs, smothered with hollandaise, served with toast
- Country Skillet: Bacon & sausage mixed with farm fresh scrambled eggs & breakfast reds piled on a homemade biscuit & topped with our homemade country gravy
- Chorizo SCramble *(odd capitalisation in original)*: Scrambled eggs, chorizo sausage, hash browns and onions, topped with sour cream and Monterey Jack cheese. Served with toast

**FRENCH TOAST, PANCAKES, WAFFLES**
- Stack of 5 Sweet Cream Pancakes
- Short Stack of 3 Sweet Cream Pancakes
- French Toast
- Waffle
- Fresh Strawberry Waffle
- Blueberry Pancakes
- Chicken and Waffle
- French Toast Breakfast: Served with two eggs any style, & choice of bacon (regular or pepper), ham, sausage links, or Zenner's apple chicken sausage
- Pancake Breakfast (3 Sweet Cream Cakes): Served with two eggs any style, and choice of bacon (regular or pepper), ham, sausage links, or Zenner's apple chicken sausage
- Waffle Breakfast: Served with two eggs any style, and choice of bacon (regular or pepper), ham, sausage links, or Zenner's apple chicken sausage

**ON THE SIDE (breakfast)**: Hot Cereal · One Egg · Two Eggs · Bowl of Fruit · Hash Browns or Breakfast Reds · Toast, Biscuit or English Muffin · Bacon, Ham, or Sausage (links or patty) · Zenner's Apple Chicken Sausage, or Pepper Bacon

**BEVERAGES (Non-alcoholic)**
- Teas (unlimited refills): Hot Tea, Fresh Brewed Iced Tea, Hot & Iced
- Sodas (unlimited refills): Pepsi, Diet Pepsi, Mug Root Beer, Mountain Dew, Mist Twist, Dr. Pepper
- Coffee (unlimited refills): We proudly pour Dakota Roast!
- Favorites (limit one refill): Strawberry Lemonade, Raspberry Lemonade, Raspberry Arnold Palmer, Raspberry Iced Tea, Shirley Temple, Roy Rogers, Arnold Palmer
- Juices: Orange, Cranberry, Grapefruit, Apple, Tomato, Pineapple, Lemonade
- Milk: 2%, Chocolate, Hot Chocolate; Small, Large, Hot Chocolate

**LUNCHES – SANDWICHES** ("Served with your choice of French fries, seasoned tots, garlic mashed potatoes, homemade potato salad, soup, or salad. Make any sandwich a wrap—just ask!")
- The B.L.T.: Thick-cut pepper bacon, lettuce, tomatoes & mayo toasted on sourdough bread (avocado additional) Half sandwich
- Meatball sliders: A trio of Italian meatballs topped with our homemade Pomodoro sauce, melted Parmesan & Monterey jack cheeses
- Traditional Reuben: New York deli-style corned beef prepared in house. Grilled on marbled rye with Swiss, sauerkraut and New York deli sauce
- Monte Cristo: Thick grilled French toast stuffed with premium deli ham, turkey, cheddar & Swiss, with homemade wild raspberry sauce for dipping
- The ClubHouse: Made with two slices of our thick-cut sourdough, layered with deli ham, turkey breast, peppered bacon, lettuce, tomato, and mayo
- J's Philly Steak Sandwich: Roast Beef au jus, grilled green peppers & onions, Swiss cheese all on a homemade brioche pub bun, horseradish sauce & au jus on the side
- French Dip: Roast beef au jus layered on a homemade brioche pub bun, horseradish sauce & au jus on the side
- Chicken, Bacon, Swiss & Avocado: Grilled natural chicken breast topped with pepper bacon, Swiss cheese & fresh avocado, lettuce, tomato & onions, served on a homemade brioche bun
- Grilled Turkey, Bacon & Swiss: Thick-cut pepper bacon, Swiss cheese, & deli turkey layered on grilled sourdough bread **15.99 Half sandwich** *(only main-menu dish with a price; it reads like a leftover)*
- (Callout) Substitute your toast with gluten free bread (additional)

**LUNCH ENTREES** ("Served with your choice of French fries, seasoned tots, homemade potato salad, soup or salad. Substitute sweet potato fries for only 1.99.")
- Chicken Fried Steak: Our famous chicken fried steak smothered in homemade country gravy
- J's Gourmet Grilled Cheese: Parmesan crusted sourdough filled with Monterey jack, cheddar and Swiss cheeses—grilled to perfection
- Chicken Tenders: Hand buttermilk-battered chicken tenders choice of homemade sauce for dipping
- Meatloaf: A freshly-baked mix of beef, pork, and veal, topped with our own brown gravy
- Fish & Chips: Hand-dipped in our buttermilk batter and golden fried. Served with coleslaw and homemade **tarter** sauce *(typo in original)*
- quesadilla: Grilled flour tortilla with shredded Monterey jack & cheddar cheese and our house made pico de gallo. Add grilled chicken or taco beef (additional). Add: Jalapeños, Cheese, Chopped Bacon (additional)
- J's Macaroni and cheese: A generous portion of cavatappi pasta, into which we blend our housemade four cheese (cheddar, jack, gorgonzola, and **parmasan**) sauce. Loaded with crispy bacon *(typo in original)*
- Chicken and Waffles: A fresh crispy waffle, topped with two chicken tender fillets. Served with our own maple butter and syrup
- Liver & Onions: Our famous grilled liver & sautéed sweet red onions topped with homemade beef gravy

**APPETIZERS**
- J's Double Dip: Homemade spinach artichoke dip & homemade salsa with tortilla chips
- Mozzarella Sticks: Italian breaded mozzarella sticks with marinara sauce
- Sea Salted Fries or Tots: With homemade ranch
- Sea Salted Sweet Potato Fries: With homemade ranch
- Nachos: Fresh made tortilla chips, Monterey jack & cheddar cheeses, olives, tomatoes, cilantro, jalapeños & green onions, homemade salsa & sour cream. Add fresh chicken (additional). Add grilled taco beef (additional)
- FRESH CUT ZUCHINI spears *(typo in original)*: Hand dipped in our own batter, served with your favorite dipping sauce
- Shrimp Scampi: Sautéed prawns with white wine, red pepper flakes & garlic
- Chicken Quesadilla: Grilled chicken and our house-made pico de gallo, shredded Monterey jack & cheddar cheeses grilled in flour tortilla

**BURGERS** ("Served with your choice of French fries, seasoned tots, garlic mashed potatoes, homemade potato salad, soup, or salad." / "Our all-natural 1/2 lb. burgers are locally sourced from Newport Pride, a co-op of local ranchers. No growth hormones, no antibiotics—Only natural grass grazed and vegetarian-fed English Angus! All burgers are cooked to order, and served on our own homemade brioche buns.")
- BBQ Burger: Our own homemade BBQ sauce tops this burger, prepared with onion rings, bacon and cheddar cheese.
- Chipotle Burger: Caramelized onions, grilled jalapeños, pepper jack cheese, chipotle aioli
- Gut Buster: Topped with sunny-side-up egg, pepper bacon & cheddar cheese
- Sunflower Burger: Vegetarian sunflower burger topped with Swiss cheese & avocado
- grilled cheese bacon Burger: We took our famous parmesan crusted gourmet grilled cheese and stuffed it with pepper bacon and a thick, juicy hamburger patty
- All American: Classic cheddar cheeseburger with lettuce, tomato, onion, burger spread. Add bacon - additional)
- Oregon Mushroom & Swiss: Piled high with sautéed onions and mushrooms and topped with melted Swiss cheese
- Patty Melt: Grilled thick marbled rye bread with fresh sautéed onions & Swiss cheese and Thousand Island dressing
- macaroni & cheese burger: Our homemade, creamy macaroni & cheese (add bacon - additional)
- Blackened Salmon Burger: 4 oz. salmon fillet seared with Cajun seasoning, topped with fresh coleslaw, lettuce, tomato, onion and creamy chipotle aioli
- (Callout) Substitute sweet potato fries, garlic fries, mac-n-cheese, or Caesar salad (additional)

**FRESH SALADS** ("All salads are served with our homemade Brioche dinner roll. Substitute Romaine lettuce on any of our salads.")
- Taco salad: Romaine lettuce topped with Monterey Jack & cheddar cheese, tomato, olives, avocado, & taco beef served in a crispy tortilla shell topped with sour cream and homemade pico de gallo
- Traditional Cobb: Mixed spring greens topped with bleu cheese, bacon, turkey, olives, tomatoes, egg, & avocado
- Chef Salad: Mixed spring greens topped with ham & turkey breast, cheddar & Monterey jack cheese, egg, tomatoes, & croutons
- Oregon Bay Shrimp: Mixed spring greens topped with Monterey Jack, tomato, olives, NW bay shrimp, croutons, & avocado
- chicken Fajita Salad: Mixed spring greens topped with cheddar & Monterey jack cheese, tomatoes, olives, grilled chicken breast sauteed in Achiote sauce, green peppers, & onions; served in a crispy tortilla shell with sour cream, avocado, & homemade pico de gallo
- Caesar salad: Crisp romaine tossed with Caesar dressing, croutons & Parmesan cheese, Add grilled chicken - additional; Add blackened salmon - additional
- Greek salad: Mixed spring greens topped with grilled chicken, Kalamata olives, feta, tomatoes, cucumbers & red onions
- SOUP, SALAD & Bread COMBO: We'll keep bringing you refills as long as you are still hungry! (Sorry, no split orders or to-go orders)

**DINNERS** ("Choice of soup or house salad, a freshly-baked brioche roll, and seasonal veggies. Then choose one of your favorite side dishes: homemade garlic mashed potatoes, seasoned tots, homemade potato salad, or French fries. Baked potato available after 4pm daily.")
- CHICKEN FRIED STEAK: Topped with homemade country gravy
- FISH & Chips: Hand-dipped Cod in our buttermilk batter and golden fried. Served with coleslaw and homemade tarter sauce
- GRILLED SALMON: Lightly seasoned and served with lemon wedge and tartar sauce
- LIVER & ONIONs: Our famous grilled liver & sautéed sweet red onions, topped with homemade beef gravy
- chicken santa fe: Grilled chicken brushed with BBQ sauce, topped with melted cheddar cheese, chopped pepper bacon, house made black bean and corn salsa, green onion, and crispy tortilla strips
- choice new york strip steak*: A 10 ounce, locally-sourced steak, cooked to perfection
- SLOW-ROASTED PRIME RIB*. .......... 8 oz (Available Friday and Saturday only). ....... 12 oz.
- RIB-EYE STEAK* ........ 8 oz. ........ 12 oz.
- * Add blue cheese / Add sauteed mushrooms / Add grilled onions / Add chopped bacon
- Meatloaf: A freshly-baked mix of beef, pork, and veal, topped with our own brown gravy
- (Callouts) Substitute Caesar salad (additional) · Add sautéed prawns (additional) · Substitute sweet potato fries (additional)

**PASTA** ("You have a choice of soup or house salad. Served with a fresh brioche garlic cheese roll.")
- Js PASTA and meatballs: Locally-sourced, fresh ground pork, and beef meatballs with our own Pomodoro sauce on a bed of fettuccini. Finished with fresh parmesan cheese and basil.
- fettuccine alfredo: Served in a rich and creamy alfredo sauce made in our kitchen, with fettuccine pasta. Add grilled chicken breast / Add wild Alaskan salmon / Add sautéed prawns
- fettuccine chicken bruschetta: Fresh diced tomatoes and onions sautéed in garlic butter & white wine. Tossed with grilled chicken, fettuccine pasta and topped with fresh basil and parmesan
- three cheese Tortellini: Tortellini pasta stuffed with ricotta, parmesan, and romano cheese in a creamy white sauce, chicken, and topped with parmesan cheese
- J's Macaroni and cheese: A generous portion of cavatappi pasta, into which we blend our housemade four cheese (cheddar, jack, gorgonzola, and parmesan) sauce. Loaded with crispy bacon

**ON THE SIDE (lunch/dinner)**: French Fries · Seasoned Tater Tots · Onion Rings · Baked Potato · Baked Potato - Loaded · Seasonal Veggies · Dinner Salad · Side Salad · Sweet Potato Fries · Macaroni & Cheese - Large · Macaroni & Cheese - Small · Cole Slaw · Homemade Potato Salad · Garlic Mashed Potatoes · Dinner Rolls (2) · Home Made Soup of the Day - Cup · Home Made Soup of the Day - Bowl

Footer of every page: "* Consuming raw or undercooked meats, poultry, seafood shellfish or egg dishes may increase your risk of food borne illnesses." / "* Please note that normal kitchen operations involve shared cooking and preparation areas, therefore our facility can not guarantee 100% gluten free." / "Proudly Serving Newberg Since 1975"

#### B. Breakfast Specials (image-only PDF, read from render; prices as printed)
"BREAKFAST SPECIALS — Available Monday through Friday, 7am to 11am"
- THE YAMHILL: Bacon and sausage, scrambled with eggs and breakfast red potatoes, piled on a fresh biscuit, and topped with our homemade country gravy **9.59**
- THE ST. PAUL: One egg, one bacon, one sausage, and one slice of homemade French toast **8.99**
- THE DUNDEE: One egg, one bacon, one sausage, and two sweet cream pancakes **8.59**
- THE NEWBERG: One egg, one bacon, one sausage, and one slice of toast **8.59**
- THE CHAMPOEG: One egg over hard, with ham and cheddar cheese on grilled thick sourdough, served with fruit **8.99**
- THE MCMINNVILLE: One egg, one bacon, one sausage, and our homemade biscuit & gravy **8.99**
- THE LAFAYETTE: Chorizo pork sausage scrambled with eggs and jack cheese. Served with flour tortillas, sour cream and homemade pico de gallo **8.59**
- Add HASH BROWNS or BREAKFAST RED POTATOES **1.99**; THEN STUFF IT! for an additional **1.99**
- "May not be used in conjunction with any other offers, and not available on weekends or holidays. No take-out orders, and no substitutions please."

#### C. Kid's Menu (12 and under) (image-only PDF, read from render)
- BUILD YOUR OWN BREAKFAST: Pick 3 **6.29** · Pick 5 **8.49**. Choices: Toast, Bacon, Pancake, Hash Browns, Egg, Sausage, French Toast, Fruit
- MACARONI & CHEESE: With choice of side. A kids classic! **7.09**
- HAM & CHEESE SCRAMBLE: Diced ham scrambled with cheddar cheese and eggs. Served with hash browns and toast **7.19**
- STRAWBERRY WAFFLE: Golden waffle topped with fresh strawberries and real whipped cream **8.99**
- HAMBURGER: Plain & dry burger on our homemade brioche bun, served with your choice of seasoned tots, fries, fresh veggies, or fruit **7.19**
- CHICKEN TENDERS: Hand-breaded chicken tenders served with your choice of seasoned tots, fries, fresh veggies, or fruit **7.19**
- GRILLED CHEESE: Grilled to perfection on our homemade white bread, served with your choice of seasoned tots, fries, fresh veggies, or fruit **6.19**
- FETTUCCINE ALFREDO: Creamy Alfredo sauce tossed with fettuccine pasta **7.19**
- KIDS DRINKS, REFILLABLE: Soda 2.39 · Hot Chocolate 2.39 · Lemonade 2.39 · Strawberry Lemonade 3.39
- KIDS DRINKS, NON-REFILLABLE: Milk (regular or chocolate) 2.39 · Juice (orange, apple, cranberry or pineapple) 2.39 · Refills (milk or juice) 1.29

#### D. Social Hour (image-only PDF, read from render)
"SOCIAL HOUR — Family Dining Room: 2:30pm to 4:30pm Daily / Lounge: 3pm to 6pm Daily"
- FRIED ZUCCHINI 5.79 · J's MACARONI & CHEESE 4.79 · CAESAR SALAD 5.79 (Add Chicken 2.00) · ONION RINGS 5.79 · CHICKEN TENDERS WITH TATER TOTS 7.79
- SPINACH DIP WITH CHIPS 7.79 · J's NACHOS 7.79 (Add Chicken 2.00, Add Taco Beef 2.00) · 1/2 LB. ALL-AMERICAN BURGER WITH TOTS 8.79 · J's FAMOUS FISH TACOS 8.79
- "May not be used in conjunction with any other offers. One beverage order per person required. No take-out orders, and no substitutions please."

### Booking method
The site has **no booking form, online ordering or reservation widget**. The only route is the phone, (503) 538-5925 ("Call Us" link). MapQuest, Yelp and Zmenu list "Accepts reservations".

### Social links and review platforms
| Platform | URL | Source / note |
|---|---|---|
| Facebook | http://www.facebook.com/js.newberg (→ https://www.facebook.com/js.newberg) | Linked from every page of their site as "Friend Us on Facebook!"; active posts through 6 Nov 2026. RestaurantJump snippet: "2951 likes · 8 talking about this · 619 were here" |
| Instagram | https://www.instagram.com/jsrestaurant.newberg/ | Linked from Restaurantji's social icons for this restaurant. **Not linked from their own site.** I couldn't open Instagram to check how recent it is |
| Urbanspoon | http://www.urbanspoon.com/r/24/1180381/restaurant/Portland/Js-Restaurant-Lounge-Newberg | An old Urbanspoon badge script embedded on the homepage. **Dead**: urbanspoon.com now 301-redirects to the Zomato homepage |
| Google Maps | Place URL in the "Directions" nav (see Contact) | Listed under the name "J's Family Restaurant & Lounge" |
| TripAdvisor | https://www.tripadvisor.com/Restaurant_Review-g51991-d462706-Reviews-J_s_Family_Restaurant-Newberg_Oregon.html | 3.8/5, 100 reviews (Wanderlog, TripAdvisor list) |
| Yelp | https://www.yelp.com/biz/js-restaurant-and-lounge-newberg | 199 reviews, "Claimed"; owner shown as "Bonnie W." |

Name variants across sources: "J's Restaurant & Lounge" (own site, Yelp, Yahoo) vs "J's Family Restaurant & Lounge" (Google Maps, Restaurant Guru, Restaurantji, Wanderlog).

---



---

## 11. Reviews, verbatim (all reviews in the pack, with their sources)

Display rules: headline "**4.4★ on Google**" (Google rating per Restaurant Guru/Wanderlog; count 1,645–1,718 depending on the date of the aggregator: use "1,700+" only with the owner's OK, otherwise omit the count). Every quote below is copied exactly from the pack: no edits, no trimming (the Yelp quote of Jessie P. is already truncated by Yahoo with "..."; keep the "..."), no paraphrase. Each card shows reviewer name, stars when the pack gives them, date as given, and the **source label** (Google via Wanderlog / Google via Restaurant Guru / RestaurantJump (platform not stated) / Yelp via Yahoo Local / Zmenu (platform not stated)). Two Google reviews from Restaurant Guru have no star rating in the pack: show no stars on them (never invent). The 2★ and 1★-style critical reviews (Adan M, Hannah S, Ali K, Joyce B's mixed text) are shown at the same size and weight as the praise.
Section order on the page: (1) Google (7), (2) "More guest words" from RestaurantJump (3), (3) Yelp (3), (4) Zmenu (3). The rating table below is for the score block.

### Source: pack section 3, reviews (verbatim)

### Overall rating
| Platform | Rating | Count | Source |
|---|---|---|---|
| Google | **4.4 / 5** | **1,718** (Restaurant Guru); 1,699 (Wanderlog); 1,645 (RestaurantJump, 13 Apr 2026) | restaurantguru.com, wanderlog.com |
| TripAdvisor | 3.8 / 5 | 100 | Wanderlog, Restaurant Guru |
| Facebook | 4.3 / 5 | 130 | Restaurant Guru |
| Yelp | 4.0 (Yahoo Local) vs 3.8 (Yelp page title in search) | 199 | Yahoo Local / Yelp search snippet. **Conflict** |
| Restaurant Guru rank | #3 of 93 restaurants in Newberg | 2159 votes | Restaurant Guru |

### Google reviews, verbatim
Taken from RestaurantJump (https://restaurantjump.com/js-family-restaurant-lounge-97132/, which shows Google-hosted photos and the same review texts) and Wanderlog (which labels them "from Google" and gives ratings and dates). Star ratings and dates are as Wanderlog shows them.

1. **DubChen B** (RestaurantJump: "DubChen Badanger"), **5/5**, Mar 31, 2025, Google (via Wanderlog):
   > "I had an experience, and I'm gonna rave about it! A coworker recommended this place to me. All he had to say was, "breakfast all day" and I was in! This place is the epitome of a cozy diner in every way! The service is phenomenal! The food is to die for and the ambience is conducive to pigging out! Again, no shots of our meals out of respect as pictures cannot do them justice! Believe me when I say, one of the best dining experiences in the PNW! We will definitely be eating here again!"

2. **Jennifer V**, **4/5**, Dec 29, 2024, Google (via Wanderlog):
   > "This was a solid choice and we look forward to bringing family back. Lots of options and lovely staff. We ordered mozzarella sticks, two burgers, and a veggie skillet. Everything was great and particularly loved the battered fries. The brioche style buns were a tasty touch. Can see this becoming a favorite spot. Edit: Brought the rest of the family back the next day for dinner. Ordered chicken and waffles, the chipotle burger, and the clubhouse. All were a hit. Highlight though, my brother-in-law has struggled to eat much after my sister passed away. The chicken and waffles was the first meal in almost six months I've seen him devour. That alone made my heart so happy."

3. **Joyce B** (RestaurantJump: "Joyce Brehe"), **5/5**, Oct 19, 2025, Google (via Wanderlog):
   > "Visted J's Family Restaurant for breakfast with a party of two around 11am on a Friday morning. We'd driven in from Salem very early to go to the Medical Center, so by 11am we were badly in need of coffee! They weren't too busy so we were seated right away, but it took a long time for a waitress to come to our table. We ordered, and the food came out pretty quickly. After the food was served, we had to wait for further attention. Our server was nice enough and brought us what we needed, but it was our overall impression that things seem to move at their own, slower pace here so we just enjoyed our food and waited patiently when we needed something. The food was good but not stellar. It was missing that "ummm" that some other establishments have. Maybe J's use less sodium in their recipes? Maybe they spice things gently? We'd eat here again. Next time we'll be more mentally prepared to enjoy a leisurely experience."

4. **Sharan K** (RestaurantJump: "sharan kumar"), **5/5**, Dec 23, 2025, Google (via Wanderlog):
   > "Great experience! I ordered pancakes, coffee, and a veggie skillet, and everything was served hot and fresh. The food was delicious, and the service was quick and friendly."

5. **Adan M** (RestaurantJump: "Adan Martinez"), **2/5**, Jan 11, 2026, Google (via Wanderlog):
   > "The food was great hats off to the cooks and the bartenders with the great drinks, I got the prime rib and it was perfect, and the bloody marry was also pretty good. Our server was crap, Teresa O, I don't even care to much about the mistakes made on our orders but she made us pay for food we never got argued with us about it so we ended up just paying for it."

6. **Peggy**, "a month ago on Google" (≈ Nov 2026), stars not shown, Restaurant Guru:
   > "Went in later evening to give a friend a nice birthday dinner and drinks. I had dinner, she had the birthday cake and drinks. We sat in the bar area in a booth. The waitress was nice very efficient, quick, and totally friendly. Not overly friendly to be a bother for sure. My Alfredo was excellent! The drinks were great. I just wish I had room in my tummy for the drinks too because u can't take it with you. Overall I recommend giving it a try and would go again. Food: 5 Service: 5 Atmosphere: 4"

7. **Jessica Rincon**, "a month ago on Google" (≈ Nov 2026), stars not shown, Restaurant Guru:
   > "Our server was Jacqueline. She was super friendly and thoughtful with our family. We had to older family members and one small child, from Beaverton for a football game. She practiced patience with the numerous questions and always had a smile. The restaurant was busy but she seemed happy and helpful. Our food came quick and was exactly how we ordered. Compliments to her and the kitchen. We would definitely come back next time we are through the area. Meal type: Brunch Food: 5 Service: 5 Atmosphere: 5"

Also on RestaurantJump (stars from that page's star icons; no dates; Google-hosted photos on the same page suggest Google, but the page doesn't say so):
- **Caitlin Orcutt**, 5/5: "Our extended family of 20 came in to eat for a surprise birthday brunch, and the staff was absolutely amazing. Carl was so sweet and welcoming when we walked in, and our server Jackie did an incredible job taking care of us despite all the chaos. On top of that, the food was absolutely delicious. We couldn't have asked for a better experience!"
- **Noel**, 5/5: "Have been there a handful of times.  It tends to be a busy place and at times orders are forgotten, delayed or messed up but the restaurant makes it up to the customer!   They are always friendly and accommodating!!! Will continue to go to "J's house" as my grand baby calls it."
- **maria rice**, 4/5: "First time at J's.  Had the veggie omelette and chicken sandwich at our table.  Took home the whole strawberry pie.  They gave me a whole can of whipping cream for the to go pie!!!! Service was great!"

### Yelp reviews, verbatim (via Yahoo Local, which labels the feed "yelp")
- **Tara D.**, 25 Jul 2026, 5★: "Jeanine and Carl were great wait staff, very friendly and helpful. Great service and food!"
- **Hannah S.**, 16 Aug 2026, 2★: "Sadly this use to be a great diner style location with great food and service sadly through the different owners it is now horrible food quality. The service is still wonderful!"
- **Jessie P.**, 22 Nov 2025, 4★ (truncated by Yahoo): "Really lovely people work here. We come in for breakfast every once in a while, and they do a nice job meeting your needs. The food is comforting but not thrilling. We all find something we..."

### Other recent guest reviews (Zmenu "What Guests Say", platform not stated)
- **Alice L.**, October 23, 2026: "Jacqueline was friendly, beautiful, fun, and attentive, even bringing me a fresh iced tea unprompted. Great, quick service and delicious food!"
- **Zack T.**, April 20, 2026: "Delicious Monte Cristo, generous tater tots, friendly staff, quick service, and easy substitutions. Great experience—I'll definitely return."
- **Ali K.**, April 28, 2026: "Never received a menu. I waited endlessly with no service or attention at all."

**Count: 7 Google reviews quoted verbatim** (5 with stars + dates from Wanderlog, 2 recent with "a month ago" from Restaurant Guru), plus 3 more likely-Google from RestaurantJump, 3 Yelp, and 3 Zmenu.

Review themes: staff named often (Jacqueline/Jackie, Carl, Jeanine, Tasha, Aly); praise for friendly service, big portions, pies, biscuits & gravy, prime rib, chicken & waffles, the brioche buns. Criticisms: slow or inattentive service when busy, and some say food quality has slipped.

---



---

## 12. How this demo beats the current site

| Current site (jsnewberg.weebly.com, tested 7 Dec 2026) | This demo |
|---|---|
| Free Weebly subdomain + "Powered by Weebly" ad on every page; typed domain jsnewberg.com 301s to http:// menu page | Own-brand look with the real badge; clean single domain, HTTPS-only; no builder ad |
| **Menu is 4 PDFs**, the main one with no prices, three image-only (unreadable to search and screen readers) | Whole menu as live HTML text, tabs/accordions, dish photos where real, printed prices where the PDFs give them, PDFs kept as downloads |
| Homepage is thin: tagline, services, hours, 3 manager names, phone; no address text, no story, no photos, no booking | Full story (1975 → today), address and map, hours, staff, photos, reviews, jobs, call/directions CTAs |
| No viewport meta tag (not mobile-friendly; separate "Mobile Site" link) | Three purpose-built layouts (laptop, iPad, phone) with a sticky call/directions bar |
| Photos: 9 undated, uncaptioned gallery images, no alt text | Curated, captioned, alt-texted, lightbox; food stage + room prints; request list for fresh photos |
| Cloudflare challenge 403 on bots; ~1.5 MB home, ~3 MB photos page, 481 KB + 534 KB Weebly JS | Static, edge-cached; first-view target < 1.2 MB on phone; JS < 160 KB gz |
| Dead Urbanspoon badge script (mixed content) | Removed; modern review block with real quotes and sources |
| Typos in site meta ("Brekfast") and in the PDFs (towe, beakfast, parmasan, ZUCHINI, tarter) | Proofed copy, corrections listed for the owner |
| Stale "Celebrating 50 Years" without context; no award mention | Badge kept with the owner's decision pending; the Facebook "Business of the Year" post is shown flagged |
| Jobs: a single link to a PDF with a misspelled file name | A real "Join Our Team" section with the PDF and a plain list of what the form asks for |
| No structured data; no address on page | Restaurant JSON-LD (name, address 2017 Portland Rd, phone, hours once confirmed), clear address text and map |
| Generic Weebly theme | Order Rail 3D centrepiece built from their real photos, receipt-printer menu reveals, mint/cream/black system from their own print design |

---

## 13. Accessibility, SEO and technical notes

- Semantic landmarks; one h1; skip link; menu = headings + lists; prices in <data>.
- The rail: the pinned stage is wrapped in a section with an h2 and an off-screen ordered list of the 10 tickets (text + alt) so keyboard and screen-reader users get the same content; ticket focus order = DOM order; "Skip the rail" link before it. Camera changes announce via aria-live="polite" only on ticket change.
- All motion honours prefers-reduced-motion (section 7.7, section 8). No auto-playing sound.
- Contrast: see section 2 (mint is fill-only). Focus rings as in section 4. Targets ≥ 48px on touch.
- Structured data: Restaurant, name "J's Restaurant & Lounge", address 2017 Portland Rd, Newberg, OR 97132, telephone +1-503-538-5925, openingHours only once confirmed, sameAs Facebook/Instagram/Yelp/TripAdvisor URLs from the pack, servesCuisine American (not stated by the owner; add only with confirmation).
- Preview build: noindex + the line "Redesign proposal by GunaFix · not the official site".

---

## 14. Builder checklist

- [ ] Copy only the photos in 6.1 (JS-1…JS-13; JS-14 only with the crop and the owner's OK); no stock, no AI, no kid-menu drawings, no aggregator collages.
- [ ] Tokens: cream #FFFEF1, mint #B4E4CC, black #020202, ink #231F20, grey #7B8A87, teal #244842, burgundy #782A24, orange #EA6612 (price circles only).
- [ ] Fonts: Antonio, Yellowtail, Source Serif 4 (swap, latin).
- [ ] Hero layers and burger spotlight (mix-blend + feather mask), badge multiply on cream.
- [ ] **Order Rail**: 10 tickets, depth law z = −i×520, camera pin (N−1)×70vh+100vh, sway, ding, pointer tilt (fine pointer), tap/drag on touch, reduced-motion swipe row.
- [ ] Menu: full HTML from 10.3 with corrections; prices only on B, C, D and the 1.99 upgrade; "Prices: call" line + chip; allergen footers; PDF download buttons (4 files).
- [ ] Specials (7 cards), Kid's menu, Social Hour with times and small print ("May not be used in conjunction with any other offers…").
- [ ] Story (10.2) with the "toward" fix; sourcing list and marquee names; owner Sean Reed named only as in the story text (the pack allows it: menu story + allbiz + Facebook post): put "owner Sean Reed" in the story timeline (1999).
- [ ] Reviews: all items in section 11, sources labelled, exact text, no stars where the pack gives none.
- [ ] Hours as in F2 with chip; no live open badge; staff cards; address text; phone tel:+15035385925; mailto jsnewberg@gmail.com; Directions link = the Google Maps place URL of the old site (and the one in the pack's photo section).
- [ ] Jobs section with the PDF and the hiring ribbon (chip).
- [ ] Award ribbon with source and chip (F4).
- [ ] Three layouts verified at 1440×900, 820×1180, 1180×820 (touch), 1024×768, 390×844; no horizontal scroll.
- [ ] Lenis (syncTouch false), GSAP, ScrollTrigger, SplitType via CDN with defer; shutter transition once per session; marquee; kitchen-printer reveals.
- [ ] Lighthouse mobile: Perf ≥ 90, A11y ≥ 95; preview noindex.
- [ ] Preview chips for: prices needed, hours, Business of the Year, hiring, Instagram link, 21+ lounge. Removed at launch.
- [ ] Nothing sent to the business; nothing published.

### Open questions (for Marko / the owner)
1. Current prices for the main menu (the 2020 PDF is out of date).
2. Confirm hours (restaurant 7–9, lounge 7–10, late lounge hours Thu–Sat?).
3. Keep the "Celebrating 50 Years" badge or provide a new one?
4. Fresh photos (breakfast plates, pie slice/bakery, lounge, exterior, sign).
5. Is the Chamber "Business of the Year" award confirmed for use? Is "WE'RE HIRING COOKS" still current?
6. What is "15.99 Half sandwich" on the Grilled Turkey, Bacon & Swiss line?
7. Is the lounge strictly 21+? Is the Instagram account @jsrestaurant.newberg theirs?
