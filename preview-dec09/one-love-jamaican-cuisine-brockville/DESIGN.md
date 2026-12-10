# DESIGN: One Love Jamaican Cuisine — « The Bunting » (125 Stewart Blvd, Brockville, Ontario)

Batch H · lead 9 (small tier, up to $600) · slug `one-love-jamaican-cuisine-brockville` · design spec v1 (9 Dec 2026)
Sources: research pack `/workspace/gunafix-leads/research/one-love-jamaican-cuisine-brockville.md`, photos in `…/one-love-jamaican-cuisine-brockville-photos/` (29 files), working files `…/work-onelove/` (raw HTML, crops).
Language of the site: **English (en-CA)**. Nothing contacted, nothing published.

## 0. Flags for the builder / Marko

| # | Flag | Handling |
|---|---|---|
| 1 | **Menu prices conflict across four sources** (own site vs printed in-store menu vs in-store digital screen vs SkipTheDishes; e.g. Chicken $23 / $23 / $18 / $16, Oxtail $28 / $28 / $26 / $28). The pack concludes the own-site menu is out of date or inconsistent. | The demo shows **the own-site menu and its prices exactly as published** (the owner's own page), with a **"$"** added and a visible, removable "Prices: confirm with Clint" chip in the spec only. The three other price sets are kept in a data file (`price_site`, `price_board`, `price_skip`) so the client can switch in one line. **Skip prices are never shown** (delivery mark-ups). |
| 2 | **No currency on the old site** ("23", "26", "10"). | "$" is added; the business is in Ontario and the in-store screen and chalkboard use "$", so CAD is assumed. **Confirm.** |
| 3 | **Own-site internal conflict:** Seafood "26" but its list says coconut curry shrimp "($28)". | Shown as written: Seafood $26, coconut curry shrimp $28. |
| 4 | **The own-site "Rasta Pasta" photo is probably the wrong dish.** `ownsite_menu_extras_rasta-pasta.jpeg` (828×1098) shows orange elbow macaroni with a fork (it looks like mac and cheese). The site's description is a cold pasta with corn, broccoli, onion, cauliflower, tomato and bell peppers; the Restaurantji close-up `food_rasta-pasta_closeup.jpg` (tri-colour rotini, tomato wedges, creamy sauce) matches it. | **Close-up used for Rasta Pasta; the macaroni photo is NOT used** (could be "Mac & Cheese with Real Bacon" from the in-store board, but that is unverified). |
| 5 | **Burned-in captions** on four own-site photos: "Stewed pork. With steam vegetables" (typo in the image), "Oxtail", "Ackee and salt fish", and on the Restaurantji photo "Escovitch king fish". | Every use is **cropped below the caption** (crops in Section 5). If the client has the clean originals, use those. |
| 6 | **Photo rights:** the 9 own-site photos are presumably theirs. The 20 Restaurantji photos may be customers' (the logo-banner catering table is clearly theirs). | Used, flagged for the owner's OK before launch. No stock, no AI, no illustrations. |
| 7 | **Excluded photos:** `chalkboard_student-menu_tintedwisdom.jpg` (the "STUDENT MENU only" chalkboard with "@TintedWisdom INSTAGRAM": a different business); `food_poutine_brown-gravy-white-drizzle_blurry.jpg` (blurry); `screenshot_doordash_rasta-pasta_with-logo.jpg` (a DoorDash page; its white bowl on marble looks like a studio shot, not their container, so not trusted); `ownsite_header_logo_banner_273px_LOWRES` (273×185, superseded by the 1110×806 logo); `instore_digital-menu-board_screen.jpg` (a photo of a screen at an angle, unreadable at display size; used as a **content source** only); the three `screenshot_ownsite_menu_*` files (reference). | Not shown on the site. |
| 8 | **Third-party signage in the exterior photos:** "Stingers Indoor Paintball & Rec Centre", "The Capitol Axe Throwing", "CORE" are other businesses' signs. | They are used only in the "Find us" block because the restaurant is inside that building; captions say so. The One Love directional sign is tiny: it sits at about x 250–350, y 685–800 in the 2000×924 original, **left of the building entrance** (viewed after zooming). |
| 9 | **No interior or dining-area photo, no owner or staff photo.** Reviewers describe "more like a counter with few tables", Bob Marley posters, music. | Not invented. The only in-shop images are the chalkboard (hand-drawn palm tree is on their real board) and the logo. Ask Clint for counter, dining-area and portrait photos. |
| 10 | **Hours conflict** (5 versions; only Monday closed is common). | Default display = **Restaurantji, updated 10 Nov 2026** (the most recent dated listing): Tue–Wed 11–7, Thu–Sat 11–8, Sun 12–7, Mon closed. Confirm with the owner. |
| 11 | **Phone:** (613) 499-9244 everywhere except Apple Maps, which shows (416) 885-3765 (Toronto code). | Use **(613) 499-9244** only. |
| 12 | **Email shown?** The lead email wclint706@gmail.com is a personal-looking address. | Shown only in the contact block as on the old site (`mailto:`); client decides. |
| 13 | **Owner name:** "Clint" / "Clint Wright" in press and reviews; "Clint and Kim" in one Yelp review. | Names appear only inside attributed quotes and the "Meet Clint" block, which uses press and review quotes, never a written bio. |
| 14 | **Social:** two Facebook pages and a group, Instagram @onelovejamaicancuisine1, TikTok, Yelp. | Own-site links only in the footer (Facebook profile id 61551027071408, Instagram, TikTok); the others stay in the inventory. |
| 15 | **Ordering:** SkipTheDishes and DoorDash links exist; a Facebook post also mentions Uber Eats (no link found). | "Order" button group: Call, Skip, DoorDash. Uber Eats only if the client supplies the link. |
| 16 | **Menu placeholder text on the old site:** « Add a footnote if this applies to your business ». | Dropped. Real footnote used: the "Each meal comes with…" line. |
| 17 | **Access note:** the box could not open the GoDaddy site by curl; the pack read the live text with WebFetch (which drops prices) and the Wayback snapshot of 31 Jan 2025. | Prices are from the snapshot **and** the Restaurantji screenshots of the site menu (uploaded 9 Mar 2026), which agree. |

## 1. Concept and mood

**« Hang the flag. Follow the smell. »** One Love is a one-counter Jamaican kitchen run by Clint, who was born and raised in Jamaica, tucked inside the Stingers rec centre at the Brockville Shopping Centre, off the 401 (exit 696). Reviewers call it a **hidden gem** ("the building looks abandoned", "do not let the location stop you") and the food **the best they've had**: jerk chicken, curry goat, oxtail, festival, a hot sauce that makes people want to take a bottle home. Its logo is a bright flag-coloured banner with a palm tree and a green bird.

The site fixes the one problem the reviews keep repeating: the place is hard to find and does not look like much from the outside. So the hero is **a flag you can see from the highway**: the real logo banner flies on a pole in WebGL, and below it **a string of bunting made from their real food photos** flutters across the screen. Scroll walks along the bunting, one pennant (one dish) at a time. The rest of the page is a bright, honest takeaway menu with big prices, a clear "how to find us" block that shows the real exit and the real sign, catering, and the reviews.

Mood: **colour-block street food.** Black ground, hot yellow, island green, one signal red, the real photos of food in white takeout boxes. Confident, loud type, plain talk. No palm-tree clip-art, no reggae cartoon, no flag emoji; the only palm tree and bird are the ones in their own logo and the chalk palm on their own chalkboard photo.

Voice (English, friendly, direct; the owner's own lines first): « Authentic Jamaican Cuisine » · « Best Jamaican cuisine in the city » · « All food is made not spicy! » · « If you would like it to be, please ask and we will include spicy gravy. » · « Better yet, see us in person! » · « We do catering. »

## 2. Palette (sampled from the business's own logo and photos)

Main three:

| Role | Name | Hex | Where it came from |
|---|---|---|---|
| Main 1 (base) | **Rasta Black** | `#010204` | Logo outlines and the bottom address bar (sampled `#010204` in the pack; the pixel sample agrees). Page base on dark sections. |
| Main 2 (signature) | **Yaad Yellow** | `#F7EB01` | The logo's middle band (4,019 px mean `#F7EB02`). Headlines on black, primary button fill, marquee text. |
| Main 3 | **Island Green** | `#17B24A` | The logo's top band (5,396 px mean `#18B149`; pack `#17B24A`). Section bands, "open" state, price tags. |

Supporting:

| Name | Hex | Source |
|---|---|---|
| **Signal Red** | `#EA1D24` | The logo's bottom band and the red "One Love" letters (6,258 px mean `#EB1B24`; pack `#EA1D24`). Sparingly: a stripe, a sticker, hover. **Red light** `#FF5A5F` (a lightened step) for small red text on black. |
| **Takeout White** | `#D9D5CD` | The foam containers in the food photos (14,011 px mean `#D9D5CD`). Card surfaces, plate-like discs behind photos. |
| **Paper** | `#F7F3E8` | A warm off-white derived from Takeout White. Light sections and text on dark. |
| **Gravy** | `#28170D` | The dark jerk/oxtail gravy in the food photos (2,785 px mean `#28170D`). Shadows, food-photo vignettes. |
| **Rice Gold** | `#C7A206` | Yellow rice and festival in the curry-shrimp photo (3,016 px mean `#C7A206`). Dividers, small ornaments. |
| **Deep Green** | `#0E5A26` | Island Green at ~55 % depth. Text/headings on Paper. |
| **Deep Red** | `#B8101A` | Signal Red darkened. Text accents on Paper. |

Contrast (computed):

| Pair | Ratio | Use |
|---|---|---|
| Yaad Yellow `#F7EB01` on Rasta Black | 16.64 | headlines on black |
| Rasta Black on Yaad Yellow | 16.64 | **primary button label** |
| Paper `#F7F3E8` on Rasta Black | 18.72 | body on black |
| Island Green `#17B24A` on Rasta Black | 7.42 | prices, labels on black |
| Rasta Black on Island Green | 7.42 | text on green bands |
| Signal Red `#EA1D24` on Rasta Black | 4.65 | large text and graphics; small red text uses Red light `#FF5A5F` (6.80) |
| White on Signal Red | 4.47 | **large/bold (≥ 18.66 px) only**; small labels on red use Rasta Black (4.65) |
| White on Island Green | 2.80 | **never** |
| Deep Green `#0E5A26` on Paper | 7.55 | headings on paper |
| Deep Red `#B8101A` on Paper | 6.06 | accents on paper |
| Yaad Yellow on Deep Green | 6.71 | text on dark-green bands |
| White on Deep Green | 8.37 | text on dark-green bands |

Page rhythm (the logo's three bands, reused as wavy dividers cut with CSS `clip-path` and no illustration): Rasta Black hero → Island Green band → Paper (menu) → Rasta Black (catering) → Yaad Yellow band (find us) → Rasta Black (reviews, footer). A **three-stripe divider** (green / yellow / red, 6 px each, gently wavy) separates sections.

## 3. Typography (Google Fonts, free; Mulish is the old site's own font)

| Role | Font | Weights | Why |
|---|---|---|---|
| Display / headings / prices | **Bowlby One** | 400 | Fat, round, poster-like capitals: it matches the weight of the logo's « JAMAICAN CUISINE » lettering. Used uppercase for H1/H2 and for price numerals. |
| Accent script | **Kaushan Script** | 400 | A brush script close to the red « One Love » letters, used only for short accents (« One Love », « We do catering »), never for paragraphs. |
| Body / UI | **Mulish** | 400, 600, 800 | **The old site's own font ("Muli", renamed Mulish)**; round and friendly, very legible; tabular figures for the hours. |

The logo is always the real image, never retyped.

Scale (size / line-height, tracking):

| Style | Laptop ≥1025 | iPad 768–1024 | Phone ≤767 | Tracking |
|---|---|---|---|---|
| H1 (« Authentic Jamaican Cuisine ») | 80/80 Bowlby uppercase | 56/58 | 38/40 | 0 |
| H2 section | 56/58 Bowlby uppercase | 42/46 | 32/34 | 0 |
| H3 dish / card | 28/32 Bowlby | 24/28 | 22/26 | 0 |
| Price | 36/36 Bowlby, Yaad Yellow or Island Green | 30/30 | 28/28 | 0 |
| Lead | 24/34 Mulish 600 | 21/30 | 19/28 | 0 |
| Body | 18/28 Mulish 400 | 17/27 | 16/25 | 0 |
| Menu variety line | 16/24 Mulish 600 | 15/23 | 15/22 | 0 |
| Script accent | 56/56 Kaushan | 44/44 | 36/36 | 0 |
| Button / nav / label | 15/16 Mulish 800 uppercase | 15/16 | 14/16 | +0.08em |
| Caption / legal | 13/19 Mulish 400 | 13/19 | 12/18 | +0.02em |

Rules: Bowlby is never used below 20 px; paragraphs never in Bowlby or Kaushan; uppercase only for headings, labels and buttons; prices always with "$".

## 4. Spacing, grid and components

**Base unit 8 px.** Tokens: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section padding: laptop 112, iPad 88, phone 64 (hero pinned section excepted). Radii: **photos 24** (like the rounded foam clamshell), cards 20, buttons 999 (pill), chips 999. Dividers: the **three-stripe** (green / yellow / red, 6 px each) drawn as a gentle wave with an SVG path used as `mask-image` (a wave, not an illustration), 18 px tall.

| Grid | Laptop ≥1025 | iPad 768–1024 | Phone ≤767 |
|---|---|---|---|
| Columns | 12 | 8 | 4 |
| Max content width | 1240 | fluid | fluid |
| Side margin | 56 | 32 | 20 |
| Gutter | 28 | 24 | 16 |

| Component | Laptop | iPad | Phone |
|---|---|---|---|
| **Nav bar** | fixed 72 high; Rasta Black 90 % + blur after 60 px; left: the real logo at 96×70; links: Menu · Catering · Find us · Reviews (Mulish 800 15 uppercase, gap 36); right: phone number (« (613) 499-9244 ») and a yellow **Order** button (opens a 3-option popover: Call · SkipTheDishes · DoorDash). | 64 high, logo 84×61, links in a bottom sheet; Order button stays | 56 high, logo 72×52, burger 44×44; **bottom action bar** (60 high, safe-area aware): Call · Order · Directions |
| **Primary button** | 56 high, padding 0 32, pill, fill Yaad Yellow, label Rasta Black 15/16 uppercase +0.08em; hover: fill Paper and 3 px lift; arrow glyph nudges. | 56 | 60 |
| **Secondary button** | 56 high, 3 px Paper border, transparent, label Paper | | |
| **Focus ring** | 3 px Paper + 3 px Rasta Black outer on dark; 3 px Rasta Black + 3 px Yaad Yellow outer on light | | |
| **Menu card (main)** | 12-col: price block (Bowlby 36, Yaad Yellow on black / Deep Green on Paper) left, name Bowlby 28 uppercase, varieties as a green-dot list (Mulish 600 16), photo right in a 24 px frame with an 8 px Takeout White rim (like the container rim). Min height 260. Two cards per row. | 1 per row, photo above | 1 per row, photo 16:10 above the text |
| **Extras / drinks row** | single line: name … dotted leader … price (Bowlby 22), varieties under the name | | |
| **"Not spicy" banner** | Island Green band, Rasta Black text: « All food is made not spicy! » + the spicy-gravy line + « VEGETARIAN OPTIONS ARE AVAILABLE » chip | | |
| **Review card** | Paper card, 24 radius, 32 padding, quote Mulish 600 20/30 in Rasta Black, name in Bowlby 16 Deep Green, source chip. No stars drawn per review (the sources do not give them reliably, see Section 10). Width 440. | 400 | 86 vw snap |
| **Hours block** | 7 rows on Yaad Yellow: day Bowlby 18, times Mulish 800 18 tabular; today inverted (Rasta Black pill); « Closed » in Deep Red. Width 440. | 440 | 100 % |
| **Order buttons** | Three large stacked buttons: **Call to order** (tel), **SkipTheDishes**, **DoorDash** (external links, `rel="noopener"`) | | |
| **Footer** | Rasta Black, logo 160 wide, address, phone, hours short, social icons (Facebook, Instagram, TikTok as 44×44 buttons), three-stripe divider at the top, legal line « © One Love Jamaican Cuisine » (the year is generated, not the old 2023) | 2 columns | 1 column |

## 5. Photo plan (all 29 files viewed; ONLY the business's own real photos; screenshots reference only)

Shortages (honest): **no interior, dining area, counter, staff or owner photo; only one chalkboard and one logo; the exterior is shown only through two shots of the neighbouring businesses' building.** Several dishes the reviews love (jerk chicken on its own, curry goat, jerk-chicken poutine) have no clean dedicated photo; "three takeout plates" and the chicken plate stand in for the chicken.

Pennant crops (square, 1:1, exported at 512×512 WebP for the WebGL textures; crops avoid the burned-in captions):

| # | File | Crop (from the original) | Pennant caption (words from the old site / pack only) |
|---|---|---|---|
| 1 | `food_three-takeout-plates_chicken_oxtail_festival.jpg` (2000×1500) | centre square x 250–1750 | Chicken, oxtail and festival with rice and coleslaw |
| 2 | `ownsite_menu_oxtail-currygoat_oxtail-plate.jpeg` (828×1098) | y 22–100 % (below the « Oxtail » caption), square | Oxtail |
| 3 | `food_curry-shrimp_fried-patties_takeout.jpg` (720×960) | square y 8–83 % | Curry shrimp, yellow rice and fried patties |
| 4 | `ownsite_menu_jerkpoutine_loaded-poutine.jpeg` (828×1005) | square y 5–88 % | Jerk poutine |
| 5 | `ownsite_menu_chicken_curry-chicken-plate.jpeg` (828×1056) | square y 15–90 % | Chicken |
| 6 | `ownsite_menu_extras_jamaican-chicken-soup.jpeg` (828×850) | square (native) | Jamaican chicken soup |
| 7 | `food_rasta-pasta_closeup.jpg` (828×1078) | square y 10–84 % | Rasta pasta |
| 8 | `ownsite_menu_seafood_ackee-saltfish_with-printed-menu.jpeg` (828×1473) | square y 42–100 % (below the printed menu and the caption) | Ackee and salt fish |
| 9 | `food_escovitch-king-fish_festival.jpg` (1153×2048) | square y 46–100 % (below the « Escovitch king fish » label) | Escovitch king fish |
| 10 | `ownsite_menu_beefpork_stewed-pork-vegetables.jpeg` (828×1461) | square y 22–78 % (below the caption) | Stewed pork with steamed vegetables |

Laptop/iPad landscape string shows pennants 1–9 (pennant 10 appears on the menu card); phone and iPad portrait show 1–7 (fewer draw calls). The order is chosen for colour rhythm (white box / dark gravy / yellow rice / brown / …), not ranking.

| File | Verdict | Where it goes | Crop / treatment |
|---|---|---|---|
| `logo_full_we-do-catering_stewart-village.jpg` (1110×806) | **USE (hero object)** | **The waving flag texture** at full frame; nav and footer logo (≤ 160 css); OG image base | Full frame, no crop. At hero size (≈ 640 css px wide on laptop) it renders at ~1.7x. 1110 px is the best file available; request the original. |
| `catering_buffet_chafing-dishes_station.jpg` (2048×946) | USE | Catering section lead (16:7 strip) | Full frame, 24 px radius; no people. |
| `catering_outdoor_buffet_chafing-dishes_fruit.jpg` (1536×2048) | USE | Catering tile (portrait, ≤ 480 css) | Native 3:4. |
| `catering_table_festival-patties_logo-banner.jpg` (2048×946) | **USE** (proves it is theirs: the One Love logo banner is on the table front) | Catering tile + Open Graph alternate | Full frame. |
| `catering_table_sandwiches-fruit-platter.jpg` (2048×946) | USE | Catering tile | Full frame. |
| `catering_tent_chafing-dish_fried-items.jpg` (2048×1367) | USE | Catering tile | Native 3:2. |
| `instore_chalkboard_todays-menu.jpg` (1182×2000) | USE | « Today's menu » block (framed, ≤ 420 css wide), with a transcription beside it | Native 0.59:1; the hand-drawn chalk palm and the Jamaican flag above the board are **on their real wall**. Lines clearly legible: Jerk chicken, Stewed pork, Curry chicken, Fried chicken, Coconut curry shrimp, Oxtail, Curry goat and the footnote about rice and peas / pumpkin rice, coleslaw and festival; some bracketed times are not legible at this size. |
| `instore_digital-menu-board_screen.jpg` (1506×2000) | **Content source only** | – | Prices and extra items transcribed from the pack. |
| `exterior_stewart-village_core_sign_directional-sign.jpg` (2000×924) | **USE** | « Find us » (two images: the full frame and a **zoom** on the small One Love sign with the green arrow: crop x 150–700, y 600–924, ≈ 550×324, shown at ≤ 550 css) | Zoom is soft (1x); label the arrow and the small sign with CSS callouts, not by redrawing the photo. |
| `exterior_stingers-rec-centre_building.jpg` (2000×1500) | USE | « Find us »: « Look for the Stingers building » | Full frame. Other businesses' signs are visible (flag 8). |
| `ownsite_menu_chicken_curry-chicken-plate.jpeg`, `…oxtail-plate`, `…beefpork_stewed-pork`, `…seafood_ackee`, `…jamaican-chicken-soup` | USE | Menu cards: **Chicken**, **Oxtail & Curry Goat**, **Beef & Pork**, **Seafood**, **Jamaican Chicken Soup** | Same crops as the pennant table, 16:10 landscape crops from the same regions on laptop/iPad, 1:1 on phone. |
| `ownsite_menu_poutine_jerk-poutine.jpeg` (828×619) | USE | Menu card **Poutine** | Native 4:3. |
| `ownsite_menu_jerkpoutine_loaded-poutine.jpeg` | USE | Menu card **Jerk Poutine** | Native. |
| `food_rasta-pasta_closeup.jpg` | USE | Menu card **Rasta Pasta** | Crop above. |
| `ownsite_menu_extras_rasta-pasta.jpeg` | **EXCLUDED** (flag 4) | – | – |
| `food_poutine_brown-gravy-white-drizzle_blurry.jpg` | **EXCLUDED** (blurry) | – | – |
| `chalkboard_student-menu_tintedwisdom.jpg` | **EXCLUDED** (another business) | – | – |
| `ownsite_header_logo_banner_273px_LOWRES_Jamacian-typo.jpg` | **EXCLUDED** (273×185, superseded) | – | – |
| `screenshot_doordash_rasta-pasta_with-logo.jpg`, `screenshot_ownsite_menu_top/middle/extras-drinks.jpg` | Reference only | – | – |

Treatment of all food photos: +6 % saturation, +3 % contrast, a 10 % Gravy vignette; no filters that change colour of the food; WebP/AVIF, ≤ 1400 px long edge for page images and 512×512 for WebGL textures; `width`/`height` set; lazy except the logo texture and the first three pennants.

**Photos to request from Clint** (none invented, none generated): the counter and dining area with the Bob Marley posters mentioned by reviewers; Clint at work; a clean plate each of jerk chicken, curry goat, oxtail, escovitch fish; the hot sauce bottle; clean versions of the four captioned photos; the logo as a vector.

## 6. The 3D centrepiece: « The Bunting » (WebGL cloth: a waving logo flag and a string of food-photo pennants)

**What it is.** A real-time **cloth simulation in a shader**. On the left a **flag pole** flies the real One Love logo banner (1110×806) as a rippling flag. Across the lower half of the viewport a **string of swallow-tail pennants**, each textured with one of their real food photos, sags in a catenary curve and flutters in the same wind. **Scroll walks the camera along the string**, bringing one pennant after another to the front where it turns flat to the viewer and its dish name and menu line fade in as normal HTML. The wind reacts to scroll speed and to the pointer. Distinct from the other Batch H centrepieces (cylinder arc, bar runway, WebGL mezze table, tile wall, order rail, turntable, folding screen, swinging signs): **soft cloth driven by wind**, not rigid parts.

### Construction (Three.js r160, ES-module import map; one canvas behind the hero text)
- Renderer: `WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })`, `outputColorSpace = SRGBColorSpace`, `toneMapping = ACESFilmicToneMapping` (exposure 1.0), pixel ratio capped at **1.75 laptop, 1.5 iPad, 1.25 phone**. Transparent clear so the hero's black and the three-stripe wave show through.
- Camera: perspective, fov 32°, at z = 9 (laptop), looking at the string; moves along x with the scroll.
- **Flag:** `PlaneGeometry(4.0, 2.905, 56, 40)` (aspect of 1110×806). A thin dark pole (`CylinderGeometry(0.035, 0.035, 5.2, 12)`, Rasta Black) with a small sphere finial in Rice Gold `#C7A206` stands at the left edge; the flag is pinned to the pole. Custom `ShaderMaterial` with the logo as `uTex` (anisotropy 8, mipmaps on):
  - **Vertex:** `float pin = smoothstep(0.0, 0.18, uv.x);` (zero displacement at the pole) `float w1 = sin(uv.x*7.0 - uTime*3.1 + uv.y*1.7);` `float w2 = sin(uv.x*13.0 - uTime*5.3 + uv.y*3.1)*0.35;` `pos.z += pin * (w1 + w2) * uWind * 0.22;` `pos.y += pin * sin(uv.x*5.0 - uTime*2.2) * uWind * 0.04;` plus a pointer **gust**: `pos.z += pin * uGust * exp(-pow((uv.x*4.0 - uGustX), 2.0)) * 0.3;`
  - **Fragment:** shading from the screen-space derivative normal (`normalize(cross(dFdx(vPos), dFdy(vPos)))`) with one warm key light (Paper, intensity 0.35) and ambient 0.78, so folds of the cloth catch light and shadow while the logo colours stay true; a very small specular (0.04). The logo is **never** recoloured.
- **Bunting string:** a `CatmullRomCurve3` sampled to a catenary y = a·(cosh(x/a) − 1) with a = 6, spanning x ∈ [−9, +9], rendered as a 0.012 radius tube in Rasta Black. N = 9 pennants (laptop and iPad landscape), 7 (iPad portrait and phone).
- **Pennant:** `PlaneGeometry(0.95, 1.15, 14, 16)` with an **alphaMap** generated on a 128×128 canvas in code (a rectangle with a V-notch at the bottom: the swallow-tail), double-sided, the 512×512 food crop as `uTex` (cover-fit with a 6 % inner margin), a 0.04-wide Paper border painted on the canvas texture edge so each pennant reads like a fabric flag with a stitched hem. Hung from the string by its top edge (displacement weight = uv.y distance from the top), wave amplitude 0.12 at the tail. **Each pennant has its own phase and a slightly different stiffness** (0.8–1.2) so they never move in unison.
- **Wind uniform** `uWind` = 0.55 (base) + 0.9·|scrollVelocity|·k (smoothed, decays in ~600 ms) + 0.4·pointerSpeed (laptop); capped at 1.6. `uTime` advances at 1.0×; under high wind it advances at up to 1.3× for a snappier flutter.
- DOM above/below the canvas: the real H1 « Authentic Jamaican Cuisine » and tagline « Best Jamaican cuisine in the city » (live text, not in the canvas), phone and order buttons, and a **caption card** (Bowlby H3 + Mulish line) that swaps for the focused pennant.

### Behaviour
- **Load:** logo texture first (`fetchpriority="high"`), the flag fades in and the wind ramps 0 → 0.55 in 1.2 s; pennants stream in as their textures finish (each fades from 0 and drops 0.15 units into place). If WebGL or the textures fail, the static fallback below is shown.
- **Scroll (pinned 320 vh laptop, 300 iPad, 280 phone, scrub 0.6):**
  - 0–18 %: flag fills the left two-thirds, wind strong (the logo is huge); the string is visible at the bottom, camera far; H1 and buttons appear.
  - 18–72 %: the camera pans from the flag along the string (camera x −4 → +9, z 9 → 6.5); as pennant k crosses the centre it **comes forward** (z +1.0, scale ×1.35, wind weight ×0.35 so it nearly flattens) while its caption card cross-fades in (stagger 120 ms); the previous one relaxes back.
  - 72–100 %: the camera pulls back to show the whole string and the flag together, wind peaks (1.4) and then eases, the pin releases into the intro section.
- **Pointer (laptop):** a pointer-driven **gust**: moving across the canvas lifts the flag and the nearest pennants (Gaussian bump of 1.2 units wide); a click on a pennant jumps the timeline to it; the cursor is a 44 px Yaad Yellow ring labelled « Hungry? » over pennants.
- **Touch:** **tap a pennant** (raycast) to bring it forward; **drag horizontally** to scrub the camera (`touch-action: pan-y` so vertical page scroll is never blocked); a short two-finger tap does nothing. Device orientation is not used.
- **Idle:** the base wind keeps everything fluttering; when the tab is hidden or the canvas is off-screen the render loop pauses (`IntersectionObserver` + `visibilitychange`).
- **Reduced motion (`prefers-reduced-motion: reduce`)** and **no WebGL**: no canvas. The hero is the **real logo image as a flat banner** (CSS, max 640 px) with an 8 px Rasta Black pole, and below it a **static, wrapping row of pennants** drawn with `clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)` over the same 512 px food crops (no motion, no pin). The captions are always visible under each pennant. Lenis is off.
- **Performance and accessibility:** decorative canvas `aria-hidden="true"`; all captions are real DOM text; each pennant's photo has real alt text in a visually hidden list; textures total ≈ 9 × 40 KB; geometry ≈ 9 × 450 + 2,300 vertices (trivial); target 60 fps on an iPad (gen 9) and 45+ on mid phones; if the frame time exceeds 24 ms for 2 s, drop to pixel ratio 1.0 and halve the flag segments.

## 7. Motion system

Libraries (CDN, `defer`; Three.js loaded only when the hero is near the viewport): **Lenis 1.1** (`lerp 0.09`; off for reduced motion; native momentum on touch), **GSAP 3.12 + ScrollTrigger**, **SplitType 0.3**, **Three.js r160**. Lenis drives ScrollTrigger; the scroll velocity from Lenis feeds `uWind`.

| Moment | Effect | Timing | Reduced motion |
|---|---|---|---|
| Intro | A three-band curtain (green, yellow, red) slides up in 3 strips of 0.12 s offset, revealing the black hero | 0.9 s, once per session | none |
| Hero (pinned) | The Bunting (Section 6) | scrub | static banner + pennant row |
| Marquee 1 | « JERK CHICKEN · CURRY GOAT · OXTAIL · FESTIVAL · ACKEE AND SALT FISH · JERK POUTINE · RASTA PASTA · COCONUT CURRY SHRIMP » (names from the menu and the pack) in Bowlby 56/56 (phone 30), Yaad Yellow on Rasta Black; the three-band divider scrolls under it at half speed; 80 px/s; pauses off-screen | continuous | static wrapped list |
| Intro text | SplitType words rise 24 px, stagger 0.03 | 0.7 s | fade |
| Menu | Cards enter from below (60 px) with a slight rotation (−2° → 0°) and a Takeout White rim that "stamps" in; prices scale 0.8 → 1 with a bounce (`back.out(2)`) | 0.6 s, stagger 0.1 per row | fade only |
| Catering | Photos slide in from alternating sides; a 1.04 → 1 scale settle | 0.8 s | fade |
| Find us | The exit and directions steps count in (01, 02, 03); the zoomed sign photo gets two callout lines that draw on (stroke-dashoffset) | 0.9 s | static |
| Reviews | Cards slide in; the carousel is scroll-snap; auto-advance off | 0.6 s | static |
| Page transition (anchors, Order) | A **three-stripe wipe** (green, yellow, red panels) sweeps left to right while the target scrolls under it | 0.55 s | instant |
| Cursor (laptop) | 14 px Yaad Yellow dot → 44 px ring with « Hungry? » over pennants, « View » over photos | 0.2 s | hidden |

One pinned section only (the hero). JS budget (excluding Three.js) ≈ 55 KB gzip; Three.js r160 core tree-shaken ≈ 150 KB gzip, loaded after first paint; the fallback hero must already look good before it loads. All DOM animation uses `transform`/`opacity`.

## 8. Layouts per device (three genuinely different compositions)

Detection: laptop = `min-width: 1025px` and `pointer: fine`; **iPad landscape 1180×820 is wider than 1024 but is touch**, so the iPad layout applies whenever `(min-width: 768px) and (pointer: coarse)`; phone = `max-width: 767px`.

### 8.1 Laptop ≥1025px (preview 1440×900): « The Market Stall »: colour bands, a big price board and a sticky order rail

- **Grid:** 12 columns, 1240 max, margin 56, gutter 28. Sections are full-bleed colour bands (Section 2 rhythm) separated by the wavy three-stripe divider.
- **Nav:** real logo left, four links, phone number and yellow **Order** button right (popover: Call · SkipTheDishes · DoorDash).
- **Hero:** pinned 320 vh WebGL Bunting. Flag on the left 7 columns (≈ 640 px wide), H1 80/80 « AUTHENTIC JAMAICAN CUISINE » over the lower-left, tagline, two buttons (Order, See the menu); the string of pennants runs across the full width below. Caption card for the focused pennant sits at columns 9–12, above the string.
- **Marquee** straight after the hero (yellow on black).
- **Intro (Island Green band):** A short intro. Columns 1–6: the old site's own lines (« Authentic Jamaican Cuisine », « Best Jamaican cuisine in the city », « Better yet, see us in person! ») + one pulled quote (Clint, YouTube, Dec 2024: « my ingredients are I'd say 90% Jamaican spices because I get my spices shipped directly from Jamaica »); columns 8–12: the **"Not spicy" banner** card and the vegetarian chip.
- **Menu (Paper):** a **two-column price board**: left column Mains (Chicken, Seafood, Beef & Pork), right column Mains continued (Poutine, Jerk Poutine, Oxtail & Curry Goat) with Add On's beneath; then a full-width row: Extras (Rasta Pasta, Jamaican Chicken Soup) and a Drinks panel on Island Green (five drinks groups with prices). A **sticky order rail** (a 64 px-wide vertical strip on the right edge with phone and Skip/DoorDash icons) appears while the menu is in view. The « Each meal comes with your choice of pumpkin rice or rice and peas, coleslaw and a festival » note sits in a Yaad Yellow strip at the top of the board.
- **Today's menu (Rasta Black):** the chalkboard photo (420 px) with a transcription beside it and the old site's line « Better yet, see us in person! ».
- **Catering (Rasta Black):** headline « WE DO CATERING. » with the Kaushan « We do catering » accent; a lead catering photo (full-width strip) and four tiles; a call button; no prices or packages exist in the sources, so none are shown.
- **Find us (Yaad Yellow band):** three columns: **How to get here** (3 numbered steps: exit 696 off the 401, County Road 29 toward Brockville; 125 Stewart Blvd, Stewart Village / Brockville Shopping Centre; the Stingers building, with the small One Love sign and arrow), the **two exterior photos** (full + zoom with callouts), and the **hours block** with the order buttons. Map embed (lazy) below.
- **Reviews (Rasta Black):** three 440 px cards visible; the aggregate line « 4.9 from 336 ratings (Restaurantji, Nov 2026) »; a road-trip strip of the quotes that mention the 401 and EV charging.
- **Footer:** three columns.
- **Hover equivalents:** pennant lift and ring cursor are enhancements; tap equivalents exist for every one.

### 8.2 iPad 768–1024px (preview 820×1180 portrait and 1180×820 landscape): « The Takeaway Menu »: big rounded cards, two columns, a floating Order bar

- **Grid:** 8 columns, margin 32, gutter 24.
- **Nav:** 64 px top bar (logo, phone, burger); a **floating pill Order bar** (64 high, centred, 70 % width) stays at the bottom: Call · Skip · DoorDash.
- **Hero:** pinned 300 vh. **Portrait:** flag on top (80 % width), H1 56/58 below, string of 7 pennants across the lower third; the caption card slides in from the bottom. **Landscape (1180×820):** flag left, H1 right, string across the bottom with 9 pennants. Tap a pennant to bring it forward; drag to scrub.
- **Intro and "Not spicy":** stacked cards; the pulled quote in a Yaad Yellow card.
- **Menu:** **one column of big cards** (portrait) / two columns (landscape); photo above the text; price block overlays the photo corner as a Bowlby sticker. Mains first, then Extras, then Drinks in a two-up grid. Category chips (Mains · Extras · Drinks) stick under the top bar at 64.
- **Today's menu and Catering:** the chalkboard and catering photos as a **two-up snap carousel**; the catering strip uses the logo-banner table as the lead.
- **Find us:** steps as three cards; the zoom photo gets tap-to-enlarge; hours below.
- **Reviews:** snap carousel with 1.2 cards visible (portrait) / 2.2 (landscape).
- **Centrepiece adaptation:** 7 pennants (portrait) or 9 (landscape); pixel ratio 1.5; no pointer gusts; the drag/tap handlers replace them.
- **Tap equivalents:** « Hungry? » ring becomes a visible « Tap a flag » hint on first visit; all targets ≥ 48.

### 8.3 Phone ≤767px (preview 390×844): « The Counter »: a single column, a segmented menu and a bottom Call/Order bar

- **Grid:** 4 columns, margin 20, gutter 16.
- **Nav:** 56 px bar with the logo (72×52) and a burger. **Bottom action bar** (60 px) always visible: **Call**, **Order**, **Directions**.
- **Hero:** pinned 280 vh. Canvas fills the screen; the flag takes the top 40 % (≈ 350 px wide); H1 38/40 under it; the string of 7 pennants runs across the middle (they pass left-to-right as you scroll); the caption card sits above the action bar; buttons full width (60 high) after the pin releases.
- **Intro:** short; « Not spicy » banner as a full-width green card; vegetarian chip.
- **Menu:** a **segmented control** (Mains · Extras · Drinks, 48 high, sticky at 56) switches panels (no accordions, no hidden prices within a panel). Each main is one card: photo 16:10 on top, price sticker, name, varieties; Add On's as a small list. A one-line « Each meal comes with… » note stays pinned inside the Mains panel.
- **Today's menu:** chalkboard photo full width (max 360), transcription under it.
- **Catering:** a horizontal snap strip of the five catering photos (82 vw), « We do catering. » in Kaushan 36, a Call button.
- **Find us:** **Directions** button first; the three steps as a vertical stepper; the two exterior photos stacked (the zoom first); hours block with today inverted; lazy map.
- **Reviews:** snap carousel, 86 vw cards; the aggregate line above.
- **Centrepiece adaptation:** 7 pennants, pixel ratio 1.25, flag 36 × 26 segments, no gusts; tap to bring forward, drag to scrub; wind driven only by scroll.
- **Tap equivalents:** no hover anywhere; the pressed state scales 98 %; links are 48 px high.

## 9. Content inventory (English; nothing invented; everything below is from the old site unless tagged)

### 9.1 Structure proposed (the old site is one page; so is the new one, with anchors)
1. **Hero** (Bunting): logo flag, H1 « Authentic Jamaican Cuisine », tagline « Best Jamaican cuisine in the city », phone, Order.
2. **Intro**: the old site had **no story** (flag 13); the intro uses only the three old lines + attributed quotes (Section 9.3).
3. **Menu**: the own-site menu (Section 9.2) with the "not spicy" note and the vegetarian note.
4. **Today's menu** (the chalkboard photo and transcription).
5. **Catering** (« We do catering. » from the logo; photos).
6. **Find us**: address, steps from the 401, photos, hours, order links, map.
7. **Reviews.**
8. **Footer**: social links, legal line.

### 9.2 Old-site text, menu and prices, verbatim from the pack
### Header / hero (own site)
- Header banner image = their logo (file name "One Love **Jamacian** Website Picture-5b4d68b.jpg", misspelled).
- H1: "Authentic Jamaican Cuisine"
- Tagline: "Best Jamaican cuisine in the city"
- The nav has only the site name "One Love Jamaican Cuisine" (repeated) and "More". There are no other pages.

### Story / about text
- **No About/story section on the site.** The only descriptive lines are the H1 and tagline above.
- Background from other sources (not on the site):
  - Brockville mayor's Instagram, 9 Nov 2024: "…join Clint Wright and his family and friends for the official Grand Opening of One Love Jamaican Cuisine! Its a fantastic restaurant inside Stingers at the Brockville Shopping Centre, 125 Stewart Blvd."
  - YouTube, "Kate's Kitchen Party with Clint Wright", 3 Dec 2024 (transcript excerpt): "my name is Clint Wright … I was born in born and raised in Jamaica moved to Brockville in 2023 … purchased a food truck … last November I got the opportunity to come inside The Stingers building … my ingredients are I'd say 90% Jamaican spices because I get my spices shipped directly from Jamaica".
  - 401411.ca (road-trip guide, added 4 Jan 2025): "One Love Jamaican Cuisine is an amazing hidden gem that rewards finders with authentic Jamaican food and friendly service… Clint is always chatting with customers, offering recommendations, and sharing stories about his food." Also: "Distance from 401? take exit 696 for County Road 29 toward Brockville".

### Full menu on the own site (verbatim, English; prices exactly as shown, with no $ sign or currency on the site)
Source: Wayback snapshot 31 Jan 2025 HTML + Restaurantji screenshots of the site menu (uploaded 9 Mar 2026).

Intro note (menu section title): **"All food is made not spicy!"** / "If you would like it to be, please ask and we will include spicy gravy."
"'Each meal comes with your choice of pumpkin rice or rice and peas, coleslaw and a festival'"
"**VEGETARIAN OPTIONS ARE AVAILABLE**"

**Mains**
| Item (site heading) | Price | Description (verbatim) |
|---|---|---|
| Chicken | 23 | Jerk chicken / Jamaican style fried chicken / Brown stewed chicken / Curry chicken |
| Seafood | 26 | Red Snapper (when available. 45 min prep) / Kingfish (when available. 45 min prep) / Ackee and salt fish (when available. 45 min prep) / coconut curry shrimp. ($28) |
| Beef & Pork | 23 | Jerk pork / Stewed pork / Corned beef and steamed vegetables (45 min prep) |
| Poutine | 15 | Regular poutine with St Alberts cheese curds and house gravy |
| Jerk Poutine | 20 | Poutine made with St Alberts cheese curds, house gravy, and your choice of jerk pork, or jerk chicken on top. |
| Oxtail & Curry Goat | 28 | when available, please inquire |
| Add On's | 1 | Extra Festival ($1 EA) / Extra Spicy Gravy ($0.75 EA) / Can be added onto any poutine / Sautéed onions / Jalapeno / Bacon |

**Extras**
| Item | Price | Description (verbatim) |
|---|---|---|
| Rasta Pasta | 10 | Rasta pasta gives Italian pasta a Jamaican spin. Fresh, colourful and HUGE on flavour, our cold pasta includes corn, broccoli, green onion, cauliflower, tomato and bell peppers in a creamy sauce inspired by the Caribbean, and topped with cheese. |
| Jamaican Chicken Soup | 10 | Hearty and full of flavour, this classic Caribbean soup is made with a chicken and pumpkin soup base, then filled with chicken, dumplings and vegetables. |

**Drinks**
| Item | Price | Varieties |
|---|---|---|
| Island Soda | 3 | Pineapple / Ginger beer / Cream soda / Kola Champagne / Banana / Fruit punch |
| Pop | 2.50 | Coke / Pepsi / Ginger ale / Sprite / Crush |
| Tropical Rhythms | 4.50 | pineapple ginger / Sorrel ginger |
| water | 2 | – |
| Cool Running | 4.50 | pineapple & ginger / mango carrot / mango |

Menu footnote on the site (verbatim): **"Add a footnote if this applies to your business"**. This is GoDaddy template placeholder text that was never replaced.

### Menu prices elsewhere (conflict)
| Source | Chicken | Pork / Beef & Pork | Poutine | Jerk Poutine | Oxtail | Curry Goat | Seafood |
|---|---|---|---|---|---|---|---|
| Own website | 23 | 23 | 15 | 20 | 28 | 28 | 26 (coconut curry shrimp $28) |
| Printed in-store menu (visible in background of `ownsite_menu_seafood_ackee-saltfish_with-printed-menu.jpeg`, undated, blurry) | JERK CHICKEN $23.00; JAMAICAN STYLE FRIED CHICKEN $23.00; BROWN STEWED CHICKEN $23.00; CURRY CHICKEN $23.00 | – | – | – | oxtail $28.00 (line blurry, partly legible) | – | RED SNAPPER (45MIN PREP) $28.00 |
| In-store digital menu screen (photo `instore_digital-menu-board_screen.jpg`, undated) | CHICKEN: $18 (Jerk Chicken, Jamaican Style Fried Chicken, Brown Stewed Chicken, Curry Chicken, Curry Chicken Roti, Jerk Chicken Salad) | PORK: $18 (Jerk Pork, Stewed Pork) | POUTINE: $15 | JERK POUTINE: $18 | OXTAIL: $26 | CURRY GOAT: $26 | SEAFOOD: $26 (Coconut Curry Shrimp, Red Snapper, King Fish, Ackee & Salt Fish; "*Subject to availability *45 Minute Prep Time"). VEGETARIAN: $18 (Curry Chickpeas, Callaloo) |
| SkipTheDishes (fetched 7 and 9 Dec 2026) | Chicken $16.00 | Pork $16.00 | Poutine $17.00 | Jerk Poutine $22.00 | Oxtail (Large) $28.00 | Curry Goat (Large) $26.00 | Seafood: "See Item" (no price) |

More items on the digital screen that are **not** on the website: Curry Chicken Roti, Jerk Chicken Salad, Vegetarian (Curry Chickpeas, Callaloo), Mac & Cheese with Real Bacon ($5 small / $10 medium), Rasta Pasta $5 small / $10 medium, many drinks (Ting $3.50, Fanta $2.00, Coconut Water $3.50, Gatorade $3.50, Protein Shake $6.00, Energy Drinks $5.00, Chocolate Milk $1.50, Peanut Punch on Island Soda list, etc.). Its footnote: "*All Meal Comes with Rice& Peas or Pumpkin Rice Coleslaw, Festival. *IF AVAILABLE PLANTAINS*".
SkipTheDishes also lists smoothies at $8.00 each (Raspberry Yogurt, Strawberry Pina Colada, Mango Turmeric, Blueberry Protein, Banana Chocolate, Strawberry Banana, Creamy Green, Pineapple Mango, Carrot Cinnamon, Chia Seed Smoothie), Mac n' Cheese Poutine $23.00, Vegetarian $20.00, and Small/Large Mac and Cheese with Real Bacon $10.00/$15.00.
An Instagram post by @onelovejamaicancuisine1 (1 Mar 2025) lists "On the menu today": jerk chicken, jerk pork, curry chicken, brown stewed chicken, coconut curry shrimp, Jamaica style fried chicken, oxtail, curry goat, stewed pork, ackee and salt fish, red snapper/king fish, jerk poutine, rasta pasta, mac and cheese, curry chick peas (vegetarian), callaloo and vegetable (vegetarian), patties (beef), chicken vegetable soup.

**Conclusion:** the website menu is out of date or inconsistent with the in-store screen and Skip. The current prices need confirming with the business before they go on a new site.

### 9.3 Quotes that may be used in the intro (all attributed and unchanged; none is a written bio)
- The Brockville mayor's Instagram post, 9 Nov 2024: « …join Clint Wright and his family and friends for the official Grand Opening of One Love Jamaican Cuisine! Its a fantastic restaurant inside Stingers at the Brockville Shopping Centre, 125 Stewart Blvd. »
- Clint Wright, YouTube "Kate's Kitchen Party with Clint Wright", 3 Dec 2024 (transcript excerpt): « my name is Clint Wright … I was born in born and raised in Jamaica moved to Brockville in 2023 … purchased a food truck … last November I got the opportunity to come inside The Stingers building … my ingredients are I'd say 90% Jamaican spices because I get my spices shipped directly from Jamaica ».
- 401411.ca road-trip guide (added 4 Jan 2025): « One Love Jamaican Cuisine is an amazing hidden gem that rewards finders with authentic Jamaican food and friendly service… Clint is always chatting with customers, offering recommendations, and sharing stories about his food. » and « Distance from 401? take exit 696 for County Road 29 toward Brockville ».

### 9.4 The in-store board and chalkboard (content only; prices differ from the website, see Section 0 flag 1)
Digital board (undated): Chicken $18 (Jerk Chicken, Jamaican Style Fried Chicken, Brown Stewed Chicken, Curry Chicken, Curry Chicken Roti, Jerk Chicken Salad) · Pork $18 (Jerk Pork, Stewed Pork) · Poutine $15 · Jerk Poutine $18 · Oxtail $26 · Curry Goat $26 · Seafood $26 (Coconut Curry Shrimp, Red Snapper, King Fish, Ackee & Salt Fish; « *Subject to availability *45 Minute Prep Time ») · Vegetarian $18 (Curry Chickpeas, Callaloo) · Mac & Cheese with Real Bacon $5 small / $10 medium · Rasta Pasta $5 small / $10 medium · footnote « *All Meal Comes with Rice& Peas or Pumpkin Rice Coleslaw, Festival. *IF AVAILABLE PLANTAINS* ». These items are **not** on the old website; the demo shows them in an « Also in the shop » row only if the client approves (they are the owner's own screen, so they are real, but undated).

### 9.5 Contact, ordering, social (conflicts in Appendix A)
Address 125 Stewart Blvd, Brockville, ON K6V 4W4 (inside Stewart Village / Brockville Shopping Centre, in the Stingers building) · **(613) 499-9244** (tel link) · wclint706@gmail.com (flag 12) · Orders by phone (« walk in & order » per the TikTok bio) · SkipTheDishes https://skipthedishes.com/one-love-jamaican-cuisine-stewart-blvd · DoorDash https://www.doordash.com/store/one-love-jamaican-cuisine-brockville-26186702/ · Facebook https://www.facebook.com/profile.php?id=61551027071408 · Instagram https://www.instagram.com/onelovejamaicancuisine1 · TikTok https://www.tiktok.com/@onelovejamaicancuisine1 (256 followers, 38 videos at 7 Dec 2026).

### 9.6 Missing (not invented)
Story/about text beyond the quotes above, catering packages or prices, a drinks-and-sauce list beyond the menu (the hot sauce is praised in reviews but has no product listing), allergen/vegan labelling beyond « VEGETARIAN OPTIONS ARE AVAILABLE », interior and staff photos, current confirmed prices and hours, Uber Eats link, parking and EV-charging details (reviews mention charging a Tesla and a car nearby; no charger is listed in the sources).

## 10. Reviews, copied verbatim from the research pack (Section 3 of the pack)

Use as unedited quotes with name, source and date as given. Per-review stars are not reliably available (Restaurantji gives sub-scores for most; stars only for reviews 1–3), so **no stars are drawn per review**; the aggregate 4.9 from 336 ratings (Restaurantji, 10 Nov 2026) is shown with its source. The one negative review (Iskandare Ibragi, "Overpriced and upsell kids.") and the mixed ones (Jake D.) are included here for completeness; whether they appear on the public site is the client's editorial choice (never edit a quote). The pack could not read Google Maps itself.

## 3. Reviews (verbatim)

### Overall rating
| Source | Rating | Count |
|---|---|---|
| Restaurantji (updated 10 Nov 2026; aggregates Google) | 4.9 | 336 ratings (5★ 95%, 4★ 2%, 3★ 1%, 2★ 0%, 1★ 2%; Food 4.9, Atmosphere 4.8, Service 4.9) |
| Atly (search snippet) | 4.9 | 339 reviews (Google rating) |
| goto-where.com (search snippet) | 4.9 | 260 reviews |
| Yelp (search snippet / Apple Maps) | 4.7 | 9 reviews |
| Chamber of Commerce listing | 4.8 | 56 reviews |
| Brockville Tourism directory | 4.8 | – |

### Google reviews, verbatim, via Restaurantji comments page (each labelled "google" there)
Star rating: the comments page shows only Food/Service/Atmosphere sub-scores. For reviews 1–3 the Restaurantji main page HTML gives the star widget label "5 out of 5 stars". For the others the overall star rating is not shown, so I've listed the sub-scores only.

1. **Gokul Nair**, 5★, October 2026: "You know a place is special when the food stays on your mind long after the meal! 🤤❤ Today, One Love Jamaican Restaurant in Brockville surprised us with incredible oxtail curry, FESTIVAL that reminded me of a similar snack we call “Vettucake” from back home Kerala , India and a taste of the chef’s amazing goat curry. Every bite had something special! Good food, generous portions, and a chef who clearly takes pride in what he serves. One Love isn’t just a restaurant , it’s a discovery worth sharing! 🇯🇲🔥" (Food 5, Service 5, Atmosphere 4)
2. **Jung Do Martial Arts Academy**, October 2026: "A HIDDEN GEM OF BROCKVILLE We were passing through Brockville and stopped to charge the car. We decided to try something different and stopped by One Love to meet Clint. A gem hidden in the Stingers Rec. Centre. Great food makes a restaurant but great service and hospitality make the experience. We will definitely be back to try a few more dishes." (Food 5, Service 5, Atmosphere 5)
3. **Anand R**, October 2026: "I'm a huge fan of curry goat and have tried it at various Jamaican spots in Toronto. One Love's is the best I've ever had." (Food 5, Service 5, Atmosphere 5)
4. **Sherry Fry-Troyer**, October 2026: "We found this hidden gem while charging our Tesla. We tried the jerk chicken & curry chicken - both were delicious. The friendliness & service Clint offered us was exceptional & allowed us to sample a few other meats. I would highly recommend you try !" (Food 5, Service 5, Atmosphere 5)
5. **Tracy Cassels**, September 2026: "Do not let the location stop you (the building looks abandoned). This is some of the best jerk chicken my husband and I have had - it melts in your mouth and the flavour is incredible. The yellow rice is DELICIOUS, and the spicy gravy is truly spicy and delicious. We have already made our decision that this can be our lunch stop when we're driving eastbound. Also, it is right off the 401 which makes the stop easier when traveling (as we are)." (Food 5, Service 5, Atmosphere 3)
6. **Devin V**, September 2026: "Stopped by while I was in town after hearing about this place for a while. Had the jerk chicken and it really good. It was juicy, tender and full of flavour. The sauce made was flavourful too, especially when you mix it with the rice. The coleslaw and sweet fried bread were also a nice touch as sides and were really good too. Portions were generous and the service was excellent. I appreciate the friendly service. This place is definitely an underrated spot in Brockville. It’s tucked away and easy to miss. it’s nice having this kind of food in Brockville!" (Food 5, Service 5, Atmosphere 5)
7. **Brad**, January 2026 (listed "on Google" in a search snippet of the comments page): "This place should have a line up out the door the food is top notch. Amazing flavor hot sauce is amazing dude is genuine. I had ox tail jerk chicken and curry goat all were unreal. Show this man and his food some love!" (Atmosphere 5, Food 5, Service 5)
8. **Iskandare Ibragi**, January 2026 (search snippet, "on Google"), a negative one: "Overpriced and upsell kids." (Atmosphere 2, Food 3, Service 3)

Another Google review via Restaurantji (search snippet, reviewer name not shown, Nov 2025): "This place is awesome! In a very abandoned area, however the guy that works there is so kind and was very helpful when we ordered. I got the jerk chicken poutine and it was literally the best jerk chicken and best poutine I have ever had in my entire life."

### Yelp reviews (search snippets of https://www.yelp.ca/biz/one-love-jamaican-cuisine-brockville), verbatim; star ratings not visible in snippets
- **Naomi I.** (Redmond, Estados Unidos), 4 Jul 2026: "Don't be fooled by the location or the look of the restaurant (it's more like a counter with few tables). The food was sooooo good. We ordered the oxtail, yah man plater (with jerk chicken, fried chicken, curry chicken, stew pork), and bacon mac n cheese. The owners (Clint and Kim) are so nice. We left happy and full."
- **Jake D.** (Front of Yonge, Canadá), 19 Feb 2026: "Very authentic chicken and Jamaican style food. The chicken is spot on with my taste buds, however the service isn't great because it is in a different building and is not it's own restaurant. The ambience was incredibly cool!"
- **Brent R.** (Cochrane, Canadá), 20 Aug 2025: "Clint and Kim serve amazing Jamaican cuisine that is beyond delicious. We've eaten just about everything on the menu and loved it all." / "Haven't had anyone prepare a goat dish better, ever." / "And they are always so glad to see you." / "Eat in or take out, ya gotta try it out!"

### Other aggregator (goto-where.com, search snippet), verbatim; star ratings not shown
- **Ken Khlo (Kenkhlo)**, Jun 13, 2025: "This was hands down the best oxtail I’ve ever had—succulent, flavorful, and cooked to perfection. Every bite was rich and tender, seasoned just right."
- **Megan Tong**, May 25, 2025: "Best Jamaican food I’ve had in a long time! The ox tail and curry goat are flavourful and tender and the hot sauce is amazing. The owner makes everything himself (including the hot sauce) and you can taste the love in everything he serves up. We will be back!"

**Total: 8 Google reviews (via Restaurantji) + 3 Yelp + 2 aggregator = 13 verbatim quotes.** Direct Google Maps review text could not be fetched from the shell.

Recurring themes: "hidden gem" (the location is hard to find, inside a rec centre / old Zellers), jerk chicken, curry goat, oxtail, festival, homemade hot sauce, generous portions, owner Clint is friendly and checks on customers, 401 road-trip stop, EV-charging stop. Weak points: the building looks run down, takeout-style containers/plastic cutlery, one "overpriced" complaint.

---

## 11. How this demo beats the current site

| Current site (from pack Section 4) | This demo |
|---|---|
| Free GoDaddy subdomain with "Powered by GoDaddy" | Own domain, no builder branding |
| **One page with a nav that only repeats the name and "More"** | One page with a real nav, a menu index, order and call buttons, and four clear sections |
| Template placeholder left in the menu (« Add a footnote if this applies to your business ») | Real footnote: « Each meal comes with… » |
| Old copyright year (2023), typo in the image name, **273×185 logo** | Current year, the 1110×806 logo as the hero flag; request the vector |
| **Prices without a currency symbol**; "Seafood 26" vs "coconut curry shrimp ($28)" | "$" on every price; the Seafood exception shown clearly |
| Menu out of date vs in-store screen and Skip; no roti, vegetarian, mac & cheese | Structure ready for the board's items and a one-line price switch (flag 1) |
| Hours widget shows only "today"; directories disagree | One hours block with today highlighted |
| **No story/about** | Attributed press and review quotes (no invented bio) |
| **No online ordering links** although Skip/DoorDash exist | Call, Skip and DoorDash buttons in the nav, the hero, the Find us block and the bottom bar |
| Food photos are tiny menu thumbnails with burned-in captions | Clean square crops, big photos, the hero made of them |
| Images have no alt text (9 images, 0 alts) | Alt text on every image, captions as real text |
| ≈ 0.68 MB of builder scripts before images | ≈ 55 KB gzip site JS; Three.js loaded lazily after first paint; static fallback first |
| **Hard to find**: reviewers say « the building looks abandoned » | A « Find us » block with the exit number, three steps, and the **real sign photo with a callout** |

## 12. Builder checklist

- [ ] Menu from the old site's text exactly (Section 9.2), prices with "$", Seafood $26 and coconut curry shrimp $28; price fields ready for `price_board` and `price_skip` (Skip never shown).
- [ ] Pennant crops exactly as Section 5; verify no burned-in caption remains in any crop; do NOT use `ownsite_menu_extras_rasta-pasta.jpeg`, the blurry poutine, the student-menu chalkboard, the 273 px logo, any screenshot.
- [ ] Logo texture 1110×806 untouched; shader keeps logo colours (no tint beyond the 0.78/0.35 light model).
- [ ] WebGL: flag 56×40, pennants 14×16, wind model, scroll-velocity coupling, pointer gust, tap raycast, drag scrub, pixel-ratio caps, frame-time fallback; pause when hidden/off-screen.
- [ ] Static fallback for reduced motion and no WebGL: flat logo banner + wrapping pennant row (CSS clip-path); both must look finished on their own.
- [ ] One pinned section; Lenis off for reduced motion; marquee paused off-screen; Three.js lazy-loaded.
- [ ] Fonts: Bowlby One, Kaushan Script, Mulish (400/600/800); Bowlby never below 20 px.
- [ ] Palette tokens exactly as Section 2; no white text on Island Green; small red text on black uses Red light.
- [ ] Layouts per Section 8 (iPad landscape = touch layout; phone bottom bar and segmented menu; 48 px targets).
- [ ] Hours from one config object (Restaurantji 10 Nov 2026 default), computed in `America/Toronto`; mark « to confirm » in config.
- [ ] Find us: exit 696 text, three steps, full photo + zoomed sign with CSS callouts, third-party signs captioned as the building's tenants.
- [ ] Contact: (613) 499-9244 only; Order buttons: call, Skip, DoorDash; footer socials from the old site.
- [ ] Reviews exactly as Section 10, emoji and spelling intact; no per-review stars.
- [ ] Metadata, `Restaurant` JSON-LD (address, phone, hours, `servesCuisine: Jamaican`, aggregateRating 4.9/336 with source), redirects, 404, privacy text from the client; Lighthouse mobile ≥ 90, CLS < 0.05.
- [ ] Nothing is published and nobody is contacted: demo for the owner pitch only.

## Appendix A. Old-site and source facts, verbatim from the research pack (builder's source of truth)

### Opening hours (sources conflict)
| Source | Mon | Tue | Wed | Thu | Fri | Sat | Sun |
|---|---|---|---|---|---|---|---|
| Own site hours widget | only shows "Open today 10:30 a.m. – 10:00 p.m." (no weekly table in the HTML) | | | | | | |
| Apple Maps (9 Dec 2026; Yelp data) | Closed | 10:30 AM – 7:00 PM | 10:30 AM – 7:00 PM | 10:30 AM – 8:00 PM | 10:30 AM – 10:00 PM | 11:00 AM – 11:00 PM | 11:00 AM – 7:00 PM |
| 401411.ca (added 4 Jan 2025) | Closed | 10:30 a.m. – 07:00 p.m. | 10:30 a.m. – 07:00 p.m. | 10:30 a.m. – 08:00 p.m. | 10:30 a.m. – 10:00 p.m. | 11:00 a.m. – 11:00 p.m. | 11:00 a.m. – 07:00 p.m. |
| Restaurantji (updated 10 Nov 2026) | Closed | 11AM - 7PM | 11AM - 7PM | 11AM - 8PM | 11AM - 8PM | 11AM - 8PM | 12 - 7PM |
| Chamber of Commerce listing | Closed | 10:30 AM - 7:00 PM | 10:30 AM - 7:00 PM | 10:30 AM - 7:00 PM | 11:00 AM - 9:00 PM | 11:00 AM - 9:00 PM | 12:00 PM - 7:00 PM |
| Yelp (search snippet) | Closed | "Cerrado" (closed) | 11:30 AM - 7:00 PM | 11:30 AM - 7:00 PM | 11:30 AM - 7:00 PM | 11:30 AM - 7:00 PM | 11:30 AM - 7:00 PM |

All sources agree Monday is closed. The rest differ a lot. Yelp's Tuesday "closed" looks wrong. A Yelp review (Jana D.) says: "The hours were incorrect: this restaurant is open to 8:00 on Saturday nights." Hours must be confirmed with the business.

### Contact details
- **Address:** "125 Stewart Blvd, Brockville, ON K6V 4W4" (own site). The full logo adds "Located inside Stewart Village 125 Stewart Blvd (Brockville Shopping Centre)". Facebook posts say "please come inside the stingers building".
- **Phone:** "(613) 499 9244" (own site, tel link `tel:6134999244`). Restaurantji, Skip, Yellow Pages and the Chamber also give 613-499-9244. **Conflict:** Apple Maps lists "+1 (416) 885-3765", a Toronto-area code.
- **Email:** wclint706@gmail.com (own site, mailto link). Matches the lead.
- **Contact form:** GoDaddy form "Contact Us / Drop us a line!" with Name, Email*, Send (reCAPTCHA). Not used.
- Text next to the contact block: "Better yet, see us in person!" / "We love our customers, so feel free to visit during normal business hours." / "Get directions".

### Booking / ordering
- No booking or reservation on the site. No online ordering on the site.
- Third-party ordering: **SkipTheDishes** https://skipthedishes.com/one-love-jamaican-cuisine-stewart-blvd ; **DoorDash** https://www.doordash.com/store/one-love-jamaican-cuisine-brockville-26186702/ (Restaurantji shows an "Order Online – Doordash" link). A Facebook post (23 Jan, year not shown) says "Also on skip the dishes and uber eats".
- Orders by phone: TikTok bio "Call 613-499-9244 to order now / 125 Stewart Blvd Brockville walk in&order".

### Social links
| Platform | URL | Source |
|---|---|---|
| Facebook | https://www.facebook.com/profile.php?id=61551027071408 | own site Social section |
| Facebook (second page) | https://www.facebook.com/yaad.man.ting.onelovejamaicancuisine/ | search result; page name "Yaad Man Ting Onelovejamaicancuisine", verified account. Posts mention One Love Jamaican Cuisine, 125 Stewart Blvd. |
| Facebook group | https://www.facebook.com/groups/1436489713539899/ ("Onelove Jamaican Cuisine Brockville & Area", public group) | search result |
| Instagram | https://www.instagram.com/onelovejamaicancuisine1 | own site Social section |
| Instagram (second account, tagged by the mayor) | @onelovecuisine125 | mayor's Instagram post 9 Nov 2024 |
| TikTok | https://www.tiktok.com/@onelovejamaicancuisine1 | own site Social section. 256 followers, 38 videos, 1,066 likes (fetched 7 Dec 2026) |
| TripAdvisor | not found | – |
| Yelp | https://www.yelp.ca/biz/one-love-jamaican-cuisine-brockville | search result |
| Apple Maps | https://maps.apple.com/place?place-id=I50C7322BE3B656D | search result |
| Google Maps place URL | not obtained (Google consent wall) | – |

### Footer
"Copyright © 2023 One Love Jamaican Cuisine - All Rights Reserved." + "Powered by GoDaddy" (link to GoDaddy Website Builder).

---

