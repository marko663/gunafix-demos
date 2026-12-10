# DESIGN: Café Capuccino — "El Egipcio de Bilbao" (Gordóniz 2, Indautxu, Bilbao)

Batch H · lead 3 · slug `cafe-capuccino-bilbao` · design spec v1 (9 Dec 2026)
Sources: research pack `/workspace/gunafix-leads/research/cafe-capuccino-bilbao.md`, photos in `…/cafe-capuccino-bilbao-photos/`, work folder `…/cafe-capuccino-bilbao-work/`, saved own-site HTML `…/batchH/5f98a39c4f3c3.site123.me_.html`.
Language of the site: **Spanish (es-ES)** (the old site's only English is the slogan "WHERE IT ALL BEGINS"). Nothing contacted, nothing published.

## 0. Flags for the builder / Marko

| # | Flag | Handling |
|---|---|---|
| 1 | **Hero photo EXCLUDED:** `site_hero_tutankhamun_mask.jpg` (1080×1314, the old site's hero). Viewed: it is a glossy digitally rendered/illustrated graphic of Tutankhamun's golden mask on black, not a photo of the business, and almost certainly a third-party image (the pack itself says "check licensing"). | Not used anywhere. The Egyptian identity is carried by the real tableware, the logo, gold/navy colour and geometric ornament in code. |
| 2 | **Logo is only 150×150 px** (Instagram profile picture). | Use at ≤ 75 css px (crisp at 2x) in nav/favicons and ≤ 150 css px in footer. Everywhere else the name is typeset in Playfair Display. Ask the client for the original/vector. |
| 3 | **No interior or decor photos** exist. Reviews praise the Egyptian murals and decor ("decorada con murales de Egipto", "preciosa decoracion"), but the only venue photo is the storefront (it shows the narrow room through the open door). | Interior is shown only through the storefront photo. No placeholder boxes, no stock. Ask for 4–6 interior photos (murals, ceiling Nile illustration mentioned in a carta.menu review, the bar, the terrace). |
| 4 | **Food photos are amateur phone shots.** Five are good top-down plates on a dark counter (hummus, baba ganoush, lebna, Greek salad, sausages); three tall shots (falafel, kafta, Ramsés) are cluttered with printed-paper wrappers. | Top-down plates are the WebGL centrepiece; tall shots are cropped tightly (Section 5). |
| 5 | **Opening hours conflict badly:** own site (kitchen) Lun–Sáb 13:00–16:00 and 19:00–21:00, Dom 13:00–17:00; Google Maps (week of 7–13 Dec 2026) Lun cerrado, Mar–Jue 12:00–16:30 and 19:00–23:00, Vie–Sáb 12:00–17:00 and 19:00–24:00, Dom cerrado; PideMesa, Páginas Amarillas, TuCofre differ again. | Show **Google's hours** (most recent, includes holiday notes) with the badge "HORARIO POR CONFIRMAR". Own-site kitchen hours are listed in Section 9. |
| 6 | **Phones:** own site / Instagram / Google 722 64 05 99. Older directories 688 63 35 05 and 94 444 30 84 (probably old). | Use **722 64 05 99** only. |
| 7 | **The Google-linked domain cafecapuccinoylacanela.com is dead** (no DNS; registered until 16 Jan 2027). The only live site is the free SITE123 subdomain. | Design is domain-agnostic; recommend deploying on the existing domain. |
| 8 | **Old menu has typos and a missing price:** "Swarma Rollo", "Te Egipcio/ Tes", "Baklava´s", "JiarBi Labán"; "Baklava´s" price "S/M" (sin marcar, no price). | Names shown exactly as on the old site (typographic clean-up only). Proposed corrections are listed in Section 9 for client approval; not applied. Baklava price stays "S/M" shown as "Consultar". |
| 9 | **Menú del día:** not on the SITE123 site. The old domain advertised it ("De lunes a viernes… $9" in a search snippet, stray "$"); a chalkboard "menú del día" is visible in the storefront photo; reviewers mention it. | A "Menú del día" block exists with content and price marked "POR CONFIRMAR". No price shown. |
| 10 | Dish photo identifications ("Nakanek" for the sausages plate, "Ramsés" for the quartered pita) come from the pack's file labels, not from captions on the photos. | Captions use "según la carta" and builder confirms with client. |
| 11 | The owner/team names differ by source (El Correo: "Amed Abel" and wife Amparo; reviews: "Katy", "ahmed y su mujer"). | Names appear only inside attributed quotes. |
| 12 | Allergen info, languages and delivery partners: **missing**. Uber Eats listing closed since Oct 2021. | Do not invent; ordering is phone/WhatsApp only, as on the old site. |

## 1. Concept and mood

**"Una noche en el Nilo, en Indautxu."** Café Capuccino, known to everyone in Bilbao as **El Egipcio**, is a tiny family-run Egyptian tetería opposite the Alhóndiga (Azkuna Zentroa): a bright blue awning with hand-brushed white "CAPUCCINO", an open door onto a narrow room of wood panelling, patterned tableware in coral, teal and terracotta, a golden-topped counter. Dips, falafel, shawarma and pistachio cheesecake at prices that make reviewers say "Comida buenísima y encima barata!!". Warm service ("la dueña es super maja… si te dejas aconsejar por ella aciertas seguro"). A story from Cairo: in Bilbao since 1982, running this corner since 1999 (El Correo, 2024), "Más de 25 años ofreciendo cultura y comida Egipcia en Bilbao" (their Instagram).

The site is the **night-time mezze table**: deep Nile navy, gold, the awning blue as a bold accent, and the real food photographed from above floating on a rotating table in WebGL. Gold-on-navy follows their round logo; the awning blue follows their street front; the coral/teal/terracotta of the plates (sampled from the photos) are the only "warm" accents and appear only around food.

Voice (Spanish, hospitable, concise): "Sabores de Egipto en una moderna tetería." (Google description). No claims beyond the sources.

Tone words: nocturno · dorado · hospitalario · especiado · de barrio · cálido.

This demo is the **cinematic dark** one of the batch with a **WebGL** centrepiece; Duplex is the light marble one (CSS 3D dolly), Foresteria the wood sign-board (CSS 3D arc).

## 2. Palette (sampled from the business's own logo, storefront, site CSS and dish photos)

Main three:

| Role | Name | Hex | Where it came from |
|---|---|---|---|
| Base / night | **Nilo** | `#0C2649` | Navy field of the round logo (sample `#0C2649`; pack: ≈ `#0a254b–#0d264a`). Page background, nav, footer. Deeper variant for stage gradients: `#07172E` (derived, Nilo darkened 40%). |
| Signature | **Oro** | `#D4A655` | Gold of the logo lettering/pyramids (sample `#D4A655`; pack says approx `#ad9568`, mine is from the brightest gold pixels). Headlines, rules, rings, table trim. |
| Bold accent | **Azul toldo** | `#063ABD` | Storefront awning (sample `#063ABD`; pack ≈ `#0037be`). Large colour blocks, selected states, pills, the curtain wipe. |

Supporting:

| Role | Name | Hex | Source |
|---|---|---|---|
| Highlight gold | **Azafrán** | `#EEB731` | Current site's brand gold (`--global_main_color` in the SITE123 CSS). Prices, buttons on navy (8.3:1), the lit rim of the 3D plates. |
| Phone yellow | **Amarillo teléfono** | `#FACA46` | Phone digits on the storefront graphic (sample). Only on the phone/WhatsApp lockup. |
| Header plum | **Ciruela** | `#361B28` | Header bar colour of the current site (`--menu_color`). Mobile menu sheet and footer base so the old brand is recognised. |
| Counter black | **Barra** | `#141217` | Dark counter that surrounds every top-down dish photo (sample `#141217`/`#17151B`). WebGL stage clear colour so photos melt into the scene. |
| Light surface | **Papiro** | `#F7F9F8` | Off-white sections of the current site. Light cards (reviews) and menu page on small screens. |
| Warm light | **Pan pita** | `#DCC195` | Pita bread in the hummus photo (sample `#DCC195`). Dividers, soft shadows on Papiro. |
| Text gold on light | **Oro profundo** | `#7A5A1E` | Derived: Oro darkened to 6.0:1 on Papiro (the current site's gold-on-white has only 1.7:1). Small gold text on light surfaces. |
| Plate coral | **Coral** | `#F45337` | Coral plate under the lebna (sample). Dots, "nuevo" tags; graphic use only (4.4:1 on Nilo). |
| Plate teal | **Turquesa** | `#64B0A2` | Teal petals on the sausages plate (sample `#64B0A2`). Icons, links on Nilo (6.0:1). |
| Plate terracotta | **Terracota** | `#BC784F` | Rims of the patterned bowls (sample). Hairlines on Nilo. |
| Paprika | **Páprika** | `#D6922E` | Paprika on the hummus (sample). Hover glow. |
| Text on dark | Papiro | `#F7F9F8` | 14.3:1 on Nilo. |

Contrast (computed): Papiro on Nilo 14.3:1 · Azafrán on Nilo 8.3:1 · Oro on Nilo 6.8:1 · Turquesa on Nilo 6.0:1 · Papiro on Azul toldo 8.9:1 (white 8.9:1) · Azafrán on Azul toldo 4.9:1 · Oro on Azul toldo 4.0:1 (**large text only**) · Nilo on Papiro 14.3:1 · Azul toldo on Papiro 8.5:1 · Oro profundo on Papiro 6.0:1 · Coral on Nilo 4.4:1 (graphic only). **Never** Oro or Azafrán text on Papiro.

Gradients: stage `radial-gradient(90% 70% at 60% 40%, #123A6E 0%, #0C2649 45%, #07172E 100%)`; gold rule `linear-gradient(90deg, #D4A655, #EEB731, #D4A655)`.

## 3. Typography (Google Fonts; both are the fonts of the current site, so recognisable)

| Use | Font | Notes |
|---|---|---|
| Display, H1–H3, prices, review quotes | **Playfair Display** 700/900 + italic 400/700 | The current logo text, hero title and headings already use it. Uppercase for H1 and category names; italics for emphasis and reviews. `font-variant-numeric: lining-nums tabular-nums` for all prices (Playfair defaults to old-style figures). |
| Body, UI, nav, labels | **Chivo** 400/600/700 | The current site's body font. Nav in 600 uppercase, tracking .2em. |

No third font. No Arabic script is used (the sources contain none; do not invent any).

Type scale:

| Token | Laptop ≥1025 | iPad 768–1024 | Phone ≤767 | Tracking | Leading |
|---|---|---|---|---|---|
| H1 "EL EGIPCIO" / "DE BILBAO" (Playfair 900, uppercase) | 12vw ≈ 173px / 6vw ≈ 86px | portrait 13vw ≈ 107px / 6.5vw; landscape 10vw ≈ 118px / 5vw | 19vw ≈ 74px / 9vw ≈ 35px | −0.02em | 0.88 |
| Eyebrow "CAFÉ CAPUCCINO" (Chivo 600) | 14px | 13px | 12px | 0.3em | 1 |
| H2 (Playfair 700) | clamp(56px, 5.4vw, 88px) | 52px | 38px | −0.01em | 1.02 |
| H3 / dish name in the 3D overlay (Playfair 700) | 64px | 48px | 34px | 0 | 1.05 |
| Lead (Chivo 400) | 22px/1.55 | 20px/1.55 | 18px/1.55 | 0 | 1.55 |
| Body | 17px | 17px | 16px | 0 | 1.65 |
| Menu item (Playfair 700) / description (Chivo 15px 70%) | 26px | 22px | 20px | 0 | 1.2 |
| Price (Playfair 700 Azafrán) | 28px | 24px | 22px | 0 | 1 |
| Big price in overlay | 56px | 44px | 36px | 0 | 1 |
| Review quote (Playfair italic 400) | 24px | 21px | 18px | 0 | 1.4 |
| Nav / label (Chivo 600 uppercase) | 12px | 12px | 11px | 0.2em | 1 |
| Marquee outline | 11vw | 13vw | 20vw | 0.02em | 1 |

## 4. Spacing, grid and components

**Base unit 8px.** Tokens: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 176. Section padding: laptop 160px, iPad 112px, phone 72px. Radii: 0 on menu rows, 24px on cards, 999px pills, 50% on plates and the logo. Shadow on dark: gold glow `0 0 40px rgba(238,183,49,.18)`; on Papiro `0 16px 40px rgba(12,38,73,.16)`.

Grid: laptop 12 col, 88px margins, 28px gutter (max 1264). iPad 8 col, 44px margins, 24px gutter. Phone 4 col, 20px margins, 14px gutter.

**Ornament (CSS only, no clip-art):** a stepped "ziggurat" border built with `clip-path: polygon` steps (6 steps, 8px each) and a repeating petal pattern from `radial-gradient` echoing the radial petals on the plates, in Oro at 40% on Nilo. Dividers: 1px Oro hairline with a 7px diamond (rotated square) in the centre.

| Component | Spec |
|---|---|
| **Logo** | Round emblem (150×150 source) at 64px in nav (retina-crisp up to 75px), with the wordmark "CAFÉ CAPUCCINO" next to it (Playfair 700 18px, Oro, tracking .12em) and under it "EL EGIPCIO DE BILBAO" (Chivo 600 10px .3em, Papiro 70%). Footer: emblem 120px. |
| **Nav (laptop)** | Fixed, 84px, transparent → Nilo 80% + blur 12px after 60px. Left: logo lockup. Right: links ORÍGENES · CARTA · OPINIONES · HORARIO (12px, .2em) + pill "722 64 05 99" (Azafrán bg, Nilo text, 44px) + round WhatsApp button 44px (Azul toldo). Active link shows an Oro diamond under it. |
| **Buttons** | Pill 48/52px. Primary Azafrán (Nilo text, Chivo 700 13px .14em). Secondary 2px Oro outline → fills Oro with Nilo text on hover. Tertiary text link with Oro underline. Focus ring 3px Turquesa, 2px offset. Min tap target 48px. |
| **Category tab / index** | Sticky left index on laptop: category names in Playfair 700 22px uppercase, active one in Azafrán with a 40px Oro rule; others Papiro 50%. |
| **Menu row** | Name (Playfair 26px) + dotted leader (`2px dotted #D4A655` at 50%) + price (Azafrán 28px). Description under the name (Chivo 15px 70%). Row 76px laptop, 68px phone. Items with a photo show a 6px Oro dot before the name and the preview behaviour (Section 8). Baklava row shows "CONSULTAR" instead of a price. |
| **Review card** | Papiro card, 24px radius, 32px padding, Oro profundo big quote mark (Playfair 96px), quote Playfair italic, name Chivo 700 13px uppercase, 5 Azafrán dots rating, source chip "Google" (10px, Azul toldo outline) and the date where the pack gives one. 440px laptop, 360px iPad, 86vw phone. |
| **Hours block** | Nilo-on-Azul toldo panel (Azul toldo bg, Papiro text), 7 rows × 52px, today highlighted with an Azafrán pill, live "Abierto ahora / Cerrado ahora" computed in Europe/Madrid, badge "HORARIO POR CONFIRMAR". Rows show lunch and dinner ranges. |
| **Order card ("Pedido a domicilio o para recoger")** | Uses the business's own storefront graphic idea: Azul toldo bar, phone number in Amarillo teléfono (Playfair 900 56px laptop), WhatsApp icon button. Text exactly: "PEDIDO A DOMICILIO O PARA RECOGER". |
| **Map card** | 24px radius, 420px high laptop / 300 iPad / 220 phone; navy-tinted OSM tiles (`filter: invert(.9) hue-rotate(200deg) saturate(.6)`) with an Oro marker. Fixes the old site's broken map ("Max challenge attempts exceeded"). Address: Calle de Gordóniz, 2, Bilbao. |
| **Footer** | Ciruela base, Oro ziggurat border on top. Logo 120px, address, phone, email, Instagram, TripAdvisor (page exists as "Capuccino y La Canela"), small print "Café Capuccino Bilbao · El Egipcio de Bilbao · también conocido como Capuccino y La Canela" and a demo notice (removed at launch). |
| **Sticky bar (phone)** | 64px Nilo bar with gold top hairline: LLAMAR · WHATSAPP · CÓMO LLEGAR. Hides on scroll down. |

## 5. Photo plan (all 12 photos viewed; screenshots are reference only)

Rule: only the business's own real photos. No stock, no AI, no illustration.

| File | Px | What it shows (viewed) | Verdict | Where / treatment |
|---|---|---|---|---|
| `site_hero_tutankhamun_mask.jpg` | 1080×1314 | Rendered/illustrated golden pharaoh mask on black. | **EXCLUDED** (flag 1). | Never. |
| `site_menu_hummus.jpg` | 800×731 | Top-down hummus with paprika and herbs in a terracotta/sage bowl on a leaf-print plate, pita triangles, dark counter. | **USE (own site).** | WebGL plate 1 (APERITIVOS). Crop square centred (395, 370) side 720. Also menu preview thumbnail (circular 160px). |
| `site_menu_baba_ganoush_mutabal.jpg` | 800×816 | Baba ganoush in the same style bowl on a lilac plate, red sauce dish, grilled pita. | **USE (own site).** | WebGL plate 2. Crop centred (400, 418) side 790. |
| `site_menu_lebna.jpg` | 800×799 | Lebna with herbs and spice on a coral plate, fanned pita. | **USE (own site).** | WebGL plate 3. Crop centred (402, 405) side 765. Coral gives the ring its warm accent. |
| `site_menu_ensalada_griega.jpg` | 800×811 | Greek salad with feta, olives, tomato, sesame in a blue/coral patterned bowl, pita on top. | **USE (own site).** | WebGL plate 4 (ENSALADAS). Crop centred (390, 420) side 780 so the pita stays in. |
| `google_via_gastroranking_sausages_salad.jpg` | 1440×1440 | Sausages (Nakanek per pack) on lettuce with yoghurt sauce on a teal/blue petal plate. Sharpest image of the set. | **USE (Google photo; owner unconfirmed).** | WebGL plate 5 (ESPECIALIDADES). Crop centred (50%, 49%) side 98%. Also the og:image candidate (crop 1200×630 around the sausages). |
| `site_menu_racion_de_tarta.jpg` | 800×605 | Pistachio cheesecake slice with whipped cream rosettes on a slate board. | **USE (own site).** | WebGL standing card at the table centre (POSTRES), rounded-rectangle alpha mask; also the dessert menu thumbnail. |
| `site_menu_pita_ramses.jpg` | 800×1732 | Pita grilled and quartered with sesame, on a patterned plate and kraft paper. | **USE cropped (own site).** | "Pan pita" section tilt strip card 1; crop `y 12%–62%` (the pita, drop the empty paper at the bottom). |
| `site_menu_falafel.jpg` | 800×1732 | Falafel with tahini and spice in pita, wrapped in printed newspaper-style paper, on a floral plate. | **USE cropped (own site).** | Tilt strip card 2; crop `y 20%–58%`. The printed paper is theirs; keep it but crop away the edges of the counter. |
| `site_menu_kafta.jpg` | 800×1732 | Kafta patty in pita with tahini, sesame and sumac on printed paper. | **USE cropped (own site).** | Tilt strip card 3; crop `y 32%–72%`. |
| `google_via_gastroranking_storefront.jpg` | 1280×1600 | **Storefront**: royal-blue awning with "CAPUCCINO" in white brush script, open door into a narrow room (wood panelling, framed pictures, pendant lamps, patterned plates on a wooden table, a chalkboard "menú del día", flowers), framed by a blue border carrying the phone number "722 640 599" in yellow with phone and WhatsApp icons. | **USE (Google photo with the business's own overlay graphic; owner unconfirmed).** | (1) "Orígenes" section: **inner photo only**, crop `x 3.5%–97%, y 11.5%–99%` (about 1200×1400 source px), in a 24px rounded card with a gentle CSS 3D tilt on hover. (2) "Pedido" section: the **full graphic** as the order card reference (rebuilt in HTML so the number is real text, not an image). Never upscale beyond 640 css px wide. |
| `instagram_profile_pic_elegipciodebilbao.jpg` | 150×150 | Round navy and gold emblem: Eye of Horus, "CAFÉ" and "CAPUCCINO", three pyramids, "EL EGIPCIO DE BILBAO", small symbols. | **USE as logo only** (flag 2). | Nav and footer at ≤ 75 / 120 css px; favicon source (crop to the circle, 64×64). |
| `screenshot_*.png` (7) | — | Screenshots of the current site. | **Reference only.** | Never shipped. |
| Not obtained | — | Two more Google gallery photos failed to download; TripAdvisor blocked; Instagram login wall. | **Missing.** | Ask the client for interior, decor/murals, terrace, owner at work. |

Technical: export every shipped photo as WebP (quality 80) at ≤1024 px for textures, ≤1280 for the storefront, keep the original JPEGs in `/sources/`. Texture dimensions are non-power-of-two; Three.js r160 handles this (mipmaps on WebGL2).

## 6. The 3D centrepiece: "La mesa de mezze": WebGL table with real dish photos as plates

Unique to this demo: a **WebGL scene (Three.js r160)** of a round brass-and-navy table seen from above at an angle; the real top-down dish photos are **textures on circular plates** that sit on it. It turns as you scroll, each plate comes to the front, and the HTML overlay shows the dish name, description and price from the old site's menu. It is the only demo of the three that uses WebGL.

### Scene
```
renderer: WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
          setPixelRatio(min(devicePixelRatio, laptop 2 | iPad 1.5 | phone 1.25)); outputColorSpace = SRGBColorSpace
          toneMapping = ACESFilmicToneMapping (exposure 1.0)
camera:   PerspectiveCamera(fov 32) orbiting the table centre; (distance, elevation) tween between
          overview (9.5, 62°) and focus (6.4, 38°)
table:    CylinderGeometry(3.2, 3.3, 0.16, 96) navy #0C2649 + canvas texture of concentric gold rings and
          24 tick marks (procedural 2D drawing, abstract geometry, not an illustration)
          TorusGeometry(3.25, 0.035, 16, 128) gold MeshStandardMaterial {color:#D4A655, metalness:1, roughness:.32}
plates x5: CircleGeometry(1.05, 64) at ring radius 2.0, angles 0/72/144/216/288°, y = 0.095
          MeshStandardMaterial { map: dishTexture (cropped via texture.repeat/offset per Section 5),
          alphaMap: radial mask canvas (white to r=.46, fades to black by .5), transparent: true,
          roughness: .55, bumpMap: same texture, bumpScale: .5 (laptop/iPad only) }
          + thin gold rim RingGeometry(1.03, 1.08, 64) and a soft contact shadow (blurred radial dark plane)
          Order: hummus (APERITIVOS), baba ganoush (APERITIVOS), lebna (APERITIVOS), ensalada griega (ENSALADAS),
          sausages / Nakanek (ESPECIALIDADES)
totem:    PlaneGeometry(1.5, 1.13) standing at the centre (y = 0.85), the cheesecake photo with a rounded-rect alpha,
          billboarded to the camera with 0.1 lag (POSTRES)
lights:   AmbientLight(#F7F9F8, .35) · PointLight(#EEB731, 28, 12) following the pointer · PointLight(#063ABD, 18)
          back-left rim · RoomEnvironment PMREM envMap at intensity .25 for gold reflections
```
The photos' own near-black counter (#141217) around each plate blends with the table colour, and the radial alpha removes any hard square edge. Crop circles in Section 5 are starting values; builder tunes by eye so no counter edge or hand shows.

### Behaviour
- **Scroll (pinned, scrub 1):** pin length 600vh laptop, 480vh iPad, 420vh phone, six steps of equal length:
  1 **Hummus** (4,00 €) → 2 **Baba ganoush / Mutabal** (4,00 €) → 3 **Lebna** (4,00 €) → 4 **Griega** (5,50 €) → 5 **Nakanek** (6,50 €) → 6 **Ración de tarta** (2,50 €).
  Per step the table rotates `−72°` so the active plate faces the camera, the camera eases from overview to focus (distance 9.5→6.4, elevation 62°→38°, 1s), the active plate lifts 0.12 and its rim lights Azafrán. Step 6: the table sinks 0.3, the totem rises and scales 1.0→1.35 while the plates blur and dim to 55%.
  The HTML overlay (left on laptop) swaps with a masked slide-up: category label (APERITIVOS / ENSALADAS / ESPECIALIDADES / POSTRES), dish name, the old-site description, price. Descriptions and prices are exactly the old site's ("Puré de garbanzos con crema de sésamo", "Puré de berenjena con crema de sésamo", "Queso fresco con yogurt y hierbabuena", "Lechuga, tomate y queso feta con tahina", "Salchichas al estilo egipcio", "Queso y pistachos o Stracciatella").
- **Pointer (laptop only):** camera offsets ±0.3 on X/Y (lerp 0.06) for parallax; the warm point light follows the pointer; hovering a plate scales it 1.04 and shows the cursor label "VER EN LA CARTA"; click scrolls (Lenis `scrollTo`) to the menu row of that dish.
- **Idle:** table drift ±2° (sine 14s) on top of the scroll rotation; plates bob `y ± 0.012` with phase offsets; light flicker ±6% (candle, 3s); gold rim shimmer through the env map. Rendering loop pauses when the section is off-screen (IntersectionObserver) and when the tab is hidden.
- **Touch (iPad/phone):** no pointer parallax. Tap a plate (raycast) to jump to its step; horizontal swipe on the canvas also advances (threshold 40px). Pinned scroll is the primary control. Plate bump map and contact shadows are disabled on phone; table segments 48; max 1 light + env.
- **Hand-off:** after step 6, the camera swings to the top-down view (elevation 88°) and the plates fade, leaving the totem alone as the section scrolls away.
- **Reduced motion / no WebGL / low-power fallback:** no pin, no loop. Show a **static CSS composition**: a navy disc (min(86vw, 560px)) with the five dish photos as `border-radius: 50%` circles arranged on a ring with `transform: rotate(var(--a)) translate(var(--r)) rotate(calc(var(--a) * -1))` and the cheesecake as a rounded card in the middle (no perspective, no animation). With WebGL available but reduced motion on, render **one still frame** of the 3D scene (no loop) and show the menu normally below. The menu section is identical in all cases.
- **Failure handling:** wrap init in try/catch; on `webglcontextlost` swap to the static composition; textures load progressively (lowest-res placeholders first); show a Nilo skeleton disc while loading; no layout shift (canvas has fixed aspect box).

## 7. Motion system

Libraries from CDN with `defer` (Lenis 1.1, GSAP 3.12 + ScrollTrigger, SplitType 0.3); Three.js r160 as an ES module via import map (`https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js`), loaded only when the hero enters the viewport (IntersectionObserver) and never on reduced-motion beyond the one still frame. Pin exact versions with SRI.
```
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) { const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
```
- **Hero:** H1 split into chars and revealed with a masked slide-up (stagger .03s, 1s, `power4.out`); the line "DE BILBAO" outlines first (Oro stroke) then fills. The canvas (hero scene, overview camera) fades in over 1.2s after textures load. Type sandwich: the outline copy of "EGIPCIO" sits **in front** of the canvas (z-index 3, `pointer-events: none`), the filled copy **behind** it (z-index 1), so plates float between the two layers.
- **Reveals:** menu rows slide up 24px with a stagger of .04s; photo cards use a clip-path wipe from the bottom; review cards fan in (rotate ±3° → 0).
- **Pinned section:** the table (Section 6). Only one pin.
- **Marquee:** giant outline band (Oro stroke on Nilo, 2px): `HUMMUS ✦ LEBNA ✦ FALAFEL ✦ SHAWARMA ✦ BAKLAVA ✦ TÉ EGIPCIO ✦` (all words from the old menu) sliding behind the "Pan pita" tilt strip; a second band under the story in Playfair italic filled Oro: `MÁS DE 25 AÑOS DE COCINA EGIPCIA ✦ WHERE IT ALL BEGINS ✦`. Speed responds to scroll velocity; reduced motion = static.
- **Transitions ("pirámide"):** in-page navigation and the phone menu sheet use an **Azul toldo wipe with a stepped (ziggurat) leading edge**: `clip-path: polygon()` with 6 steps sweeping left→right in 700ms `power3.inOut`, a 4px Oro line on the edge; content swaps; wipe exits to the right. Reduced motion: 150ms fade.
- **Cursor (laptop):** Oro ring 36px with a 6px dot; label states "VER EN LA CARTA" (plates) and "ABRIR" (photos). Touch: none.
- **Hover → tap:** plate hover/tilt → tap to focus; menu-row hover photo preview → tap row expands its photo inline; card tilt → none; marquee hover pause → none.
- Animate only transform/opacity/clip-path; 60 fps target; WebGL frame budget 8 ms laptop, 12 ms phone.

## 8. Layouts per device (three genuinely different compositions)

### 8.1 Laptop ≥1025px (preview 1440×900): "La mesa": cinematic split screen with the table as the stage
- **Grid:** 12 col, 88px margins. The page is a sequence of full-viewport "scenes" on Nilo; typography is huge and layered over the canvas.
- **Nav:** fixed lockup + links + phone pill + WhatsApp (Section 4).
- **Hero (100vh, then the pinned table):** the canvas occupies cols 4–12 (right 70%, bleeding off the right edge), the 3D table in overview. H1 occupies cols 1–8: "EL EGIPCIO" 12vw / "DE BILBAO" 6vw, **sandwiching the canvas** (filled copy behind the plates, outline copy in front). Under the H1: eyebrow "CAFÉ CAPUCCINO", the Google description "Sabores de Egipto en una moderna tetería." and two buttons "VER LA CARTA" (Azafrán) / "LLAMAR 722 64 05 99" (outline). Bottom-left: rating lockup "4,5 ★ · 631 opiniones en Google". Bottom-right: "↓ GIRA LA MESA".
- **Pinned table (600vh):** the same canvas becomes the stage; overlay copy fixed at cols 1–4 (category label, dish name 64px, description, big price). Step counter "01 / 06" at the top right, six small gold diamonds as progress.
- **Orígenes (story):** 2 columns. Left cols 1–5: H2 "Orígenes" and the attributed story (Section 9). Right cols 7–12: the storefront inner photo in a 24px card with a 6° Y-tilt that follows the pointer, a gold stepped border offset 16px behind it, and a floating Azul toldo tag "FRENTE A LA ALHÓNDIGA" (from El Correo/blog, attributed).
- **Pan pita strip:** three tall tilt cards (falafel, kafta, Ramsés; 340×440 each) over the outline marquee; hover tilts ±8° and lifts; caption under each with name and price from the menu.
- **Carta (full menu, ONE page):** two columns: sticky category index left (cols 1–3), rows right (cols 4–12) in two sub-columns; all seven categories visible without tabs (fixes the old site's hidden tabs). **Cursor-reactive menu:** hovering a row that has a photo shows a floating circular preview (180px, follows the cursor with lerp 0.15, Oro ring) of that dish's real photo; rows without a photo show nothing.
- **Menú del día** (Azul toldo band): "Menú del día" heading, the line "De lunes a viernes" only if confirmed, content/price slot "POR CONFIRMAR".
- **Opiniones:** a pinned horizontal "fan" of cards would repeat other demos' decks, so instead: **two counter-rotating vertical columns** of review cards (cols 2–5 and 8–11) scrolling at different speeds as the page scrolls, centred H2 between them with the 4,5 ★ rating.
- **Pedido y contacto:** the order card (phone, WhatsApp, "PEDIDO A DOMICILIO O PARA RECOGER"), email, Instagram, address, hours block (Azul toldo) and map card (cols 7–12).
- **Footer.**

### 8.2 iPad 768–1024px (preview 820×1180 portrait, 1180×820 landscape): "La carta ilustrada": two-pane pinned canvas with a scrolling menu
- **Grid:** 8 col, 44px margins. The 3D table is a **pinned top pane** and the menu text scrolls beneath it; a split reading layout (nothing like the laptop's overlay).
- **Nav:** 72px bar: logo lockup left, "722 64 05 99" pill + 48px hamburger right. The hamburger opens a **side drawer from the right (60% width, Ciruela)** with the links at 30px Playfair, curtain wipe. Landscape ≥1100px shows inline links, no hamburger.
- **Hero:** *Portrait:* H1 centred at 13vw over the top of a canvas 62vw tall, plates in overview; eyebrow and two buttons under it. *Landscape:* left 45% H1 + buttons, right 55% canvas (no sandwich; type does not overlap the canvas).
- **Pinned table (480vh):** *Portrait:* canvas pinned in the top 56vh, overlay copy in the bottom 44vh (dish name 48px, description, price 44px), six step dots between them; tap a plate to jump. *Landscape:* canvas right 58%, overlay left.
- **Orígenes:** copy left, storefront photo right (380px) in a card with the stepped border; no pointer tilt, a slow idle tilt instead.
- **Pan pita:** a snap rail of the 3 cards (300×400), swipe.
- **Carta:** 2-column list (index becomes a **horizontal sticky chip bar** at the top, 7 chips, scroll-spy highlight). Row tap expands an inline photo (200px circular) under the row; one row open at a time.
- **Opiniones:** 2-column grid (360px cards), first 6 visible, "VER MÁS" reveals all.
- **Pedido y contacto:** order card full width; hours and map side by side in landscape, stacked in portrait; map tap-to-activate.
- **Hover → tap:** menu preview → tap-to-expand; plate hover → tap to focus; cursor ring removed.

### 8.3 Phone ≤767px (preview 390×844): "La mesa en la mano": a vertical, single-thumb flow
- **Grid:** 4 col, 20px margins, everything single column.
- **Nav:** 56px bar: emblem 40px + "CAFÉ CAPUCCINO" left, 44px hamburger right. Opens a **full-screen Ciruela sheet** (ziggurat wipe) with the links at 36px Playfair, a 52px phone pill, WhatsApp pill and the Instagram link. **Sticky bottom bar** (Section 4).
- **Hero (100svh):** H1 "EL EGIPCIO" 19vw / "DE BILBAO" 9vw at the top-left; the canvas fills the lower 60% with the table in overview, idle slow spin; two buttons under the title (stacked, full width).
- **Pinned table (420vh):** canvas pinned in the top 52vh (plates sized for 390px), overlay copy in the bottom 48vh: category chip, dish name 34px, description 16px, price 36px; six step dots; swipe on the canvas or tap a plate to move; haptic-free.
- **Orígenes:** story text first (18px), storefront photo full width (390 css px wide max) under it with rounded 24px corners.
- **Pan pita:** a vertical stack, each photo 4:5 at full width with caption; no tilt.
- **Carta:** **accordion**: 7 categories, header row 64px (name + count + chevron), the first category (APERITIVOS) open by default; rows 68px with a 56px circular thumbnail at the right for dishes with photos; tapping a thumbnail opens a lightbox sheet.
- **Opiniones:** **horizontal swipe carousel** (scroll-snap, 86vw cards), dots, "Ver todas" bottom sheet listing every review.
- **Pedido y contacto:** order card with a full-width Azafrán "LLAMAR 722 64 05 99" button and an Azul toldo "WHATSAPP" button; today's hours first, "Toda la semana" accordion; map is a static address card with "ABRIR EN MAPAS" (no map library on phone).
- **Footer:** centred, emblem 120px, 96px bottom padding for the sticky bar.
- **Hover → tap:** none needed; all targets ≥48px. No cursor, no tilt, no bump maps.

## 9. Content inventory (Spanish; nothing invented)

Tags: [own] SITE123 site, [IG] Instagram bio, [G] Google Maps data, [EC] El Correo 16/06/2024, [BT] Bilbao Turismo, [REV] review.

| Section | Content (verbatim) |
|---|---|
| Browser title | "Café Capuccino Bilbao - CAFÉ CAPUCCINO" [own] → new title "Café Capuccino · El Egipcio de Bilbao · Cocina egipcia en Indautxu". |
| Logo text | "Café Capuccino Bilbao" [own]; logo emblem "CAFÉ CAPUCCINO / EL EGIPCIO DE BILBAO". |
| Hero | Title "CAFÉ CAPUCCINO" and slogan "WHERE IT ALL BEGINS" [own] (kept, English as on the old site, in small caps under the H1). |
| Navigation (old) | "Página de inicio | Contacto | MENÚ" → new nav ORÍGENES · CARTA · OPINIONES · HORARIO (+ pedido). |
| Description lines | "Sabores de Egipto en una moderna tetería" / "Platos egipcios, libaneses y árabes en una moderna tetería, con terraza, decorada con murales de Egipto." [G]. Categories on Google: Restaurante egipcio, Restaurante árabe, Restaurante mediterráneo. |
| Orígenes (story, all attributed) | "Más de 25 años ofreciendo cultura y comida Egipcia en Bilbao. Café Capuccino: Where it all begins" [IG bio]. "Todo el mundo lo conoce como 'el egipcio de Bilbao' aunque los dos locales contiguos que regentan Amed Abel y su mujer, Amparo, lleven por nombre Capuccino y Canela." [EC]. Amed llegó a Bilbao en 1982, "fichado por el entonces propietario del café Iruña por su trato exquisito en un hotel de cinco estrellas de El Cairo". "Desde 1999 regenta un pequeño espacio junto a la Alhóndiga donde ofrece las recetas de su tierra." [EC]. "un pequeño local donde se puede degustar una cocina egipcia de calidad… Se come sentado en los taburetes que están junto a la barra." [BT]. The old site itself has **no story text**; show the quotes with source labels and keep "confirmar con el propietario" in the builder notes. |
| Address | "Calle de Gordóniz, 2, Bilbao, España" [own]; Gordóniz Kalea 2, 48011 Bilbao (Indautxu, Abando); metro Indautxu. Opposite Azkuna Zentroa Alhóndiga (reviews). |
| Order text | "PEDIDO A DOMICILIO O PARA RECOGER" [own] |
| Phone | "722640599 - Café Capuccino" [own] (display 722 64 05 99; `tel:+34722640599`). WhatsApp icon appears next to 722 640 599 on the storefront graphic, so the WhatsApp link `https://wa.me/34722640599` is supported; flag for confirmation. |
| Email | elegipciodebilbao@gmail.com [own] |
| Hours (old, kitchen) | "Lunes a Sábado (Cocina) de 13:00 a 16:00 / de 19:00 a 21:00" · "Domingo / (Cocina) de 13:00 a 17:00" [own]. **Displayed (Google, week of 7–13 Dec 2026):** Lun cerrado · Mar–Jue 12:00–16:30 y 19:00–23:00 · Vie–Sáb 12:00–17:00 y 19:00–24:00 · Dom cerrado. Badge "HORARIO POR CONFIRMAR". Holiday note from Google: "Día de la Inmaculada Concepción: el horario podría ser diferente" (a one-off, do not print). |
| Contact form (old) | Nombre, Teléfono, Dirección de correo electrónico, button "CONTACTO" (message field hidden). Not rebuilt as a form (nothing is submitted in a demo); replaced by call / WhatsApp / email buttons. If the client wants a form, add it as phase 2. |
| Social | Instagram https://www.instagram.com/elegipciodebilbao/ (@elegipciodebilbao, 3,071 followers, 155 posts per the pack) · TripAdvisor (page "Capuccino y La Canela") https://www.tripadvisor.es/Restaurant_Review-g187454-d6772450-Reviews-Capuccino_y_La_Canela-Bilbao_Province_of_Vizcaya_Basque_Country.html · Facebook: not found · TikTok: not found. |
| Booking | No online booking. Reviews advise reserving ("Recomiendo ir con reserva porque no es muy grande el local", Yosune Toro Gonzalez). CTA is "Llamar" / "WhatsApp"; Restaurant Guru lists "Booking" but no link exists. |
| Footer (old) | "Café Capuccino Bilbao" · "Copyright © 2026 Todos los derechos reservados" · "Con la tecnología de SITE123 - Páginas Web Gratis" (the last line is dropped). |
| Ratings | Google 4,5 ★ from 631 reseñas [G]; TripAdvisor 3,7/5 (161 opiniones; search snippet); TheFork 9,1 (23 reseñas; GastroRanking). Show Google only as the headline rating and TripAdvisor as a small second figure. |
| Allergens / languages / delivery | **Missing** in sources. One attributed vegetarian mention ("Very helpful for the vegetarians in the group", Sarah Hebbes). Uber Eats listing closed Oct 2021: not shown. Site in Spanish only. |
| Missing facts | Photos of interior/murals/terrace; menú del día content and price; certain hours; baklava price; allergens; Facebook; founding year confirmation from the owner. |

### Proposed menu structure (information architecture only; every item, description and price is the old site's)

The old menu has 7 tabs with only APERITIVOS visible by default and drinks mixed into POSTRES. The new Carta shows all on one page. Proposed split of the old "POSTRES" tab into **CAFÉS, TÉS E INFUSIONES** (Infusiones, Te Egipcio/ Tes, Café Bombón, Capuccino, Caramel Latte, Chocolate Clásico) and **POSTRES** (Ración de tarta, Baklava´s). Everything else unchanged. Display clean-ups that do not change content: decimal comma ("4,00 €"), spaces, "Baklava´s" typographic apostrophe, consistent capitalisation of "JiarBi Labán". **Proposed corrections for client approval (not applied):** "Swarma Rollo" → "Shawarma Rollo"; "Te Egipcio/ Tes" → "Té egipcio / Tés". "Baklava´s" price "S/M" is displayed as "CONSULTAR".

Dishes with real photos (preview/plate): Hummus, Baba ganoush/ Mutabal, Lebna, Griega, Nakanek (sausages photo, per pack), Ramsés, Falafel (3 unidades), Kafta (3 unidades), Ración de tarta. All other rows have no image and use text only.

### Old-site menu (verbatim from the pack)
The menu has category tabs: APERITIVOS · ENSALADAS · PAN PITA · ESPECIALIDADES · POSTRES · BEBIDAS · VINOS. By default only **APERITIVOS** is shown.

**APERITIVOS**
| Item | Description | Price |
|---|---|---|
| Hummus | Puré de garbanzos con crema de sésamo | 4.00 € |
| Baba ganoush/ Mutabal | Puré de berenjena con crema de sésamo | 4.00 € |
| Lebna | Queso fresco con yogurt y hierbabuena | 4.00 € |
| Variados | Salchichas, hummus y lebna | 5.00 € |

**ENSALADAS**
| Item | Description | Price |
|---|---|---|
| Ave | Lechuga, pollo y tomate con tahina | 5.50 € |
| JiarBi Labán | lechuga, tomate, crema de yogurt con pepino, hierbabuena y ajo | 5.50 € |
| Griega | Lechuga, tomate y queso feta con tahina | 5.50 € |
| Egipcia | Lechuga, tomate, guindillas no picantes y tahina | 5.50 € |

**PAN PITA**
| Item | Description | Price |
|---|---|---|
| Jamón y Queso | – | 5.50 € |
| Berenjena | – | 5.50 € |
| Campestre | Jamón de York con lechuga y tomate | 5.50 € |
| Vegetal | Verduras varias salteadas | 6.00 € |
| Shawarma Cebolla | Ternera especiada y cebolla dulce pochada | 6.50 € |
| Pollo | – | 6.50 € |
| Shawarma | Ternera con especias shawarma | 6.50 € |
| Ternera | – | 6.50 € |
| Ramsés | Ternera con tomate y lechuga | 7.50 € |
| Especial Pollo | Pollo con verduras salteadas | 7.50 € |
| Capuccino | Ternera con verduras salteadas | 7.50 € |
| Chef | Ternera especiada con tomate y berenjena | 7.50 € |

**ESPECIALIDADES**
| Item | Description | Price |
|---|---|---|
| Swarma Rollo [sic] | Falafel, ternera o pollo con lechuga, tomate y cebolla | 6.00 € |
| Falafel (3 unidades) | Croquetas de garbanzos, lechuga, tomate y cebolla en pan de pita | 6.00 € |
| Nakanek | Salchichas al estilo egipcio | 6.50 € |
| Dolma al plato | 4 unidades de hojas de parra rellenas de arroz | 6.50 € |
| Kafta (3 unidades) | Mini hamburguesas de ternera al grill con lechuga, tomate y cebolla en pan de pita | 7.50 € |
| Mousaka griega | Berenjenas al horno rellenas de ternera | 8.00 € |

**POSTRES** (this tab mixes drinks and desserts)
| Item | Description | Price |
|---|---|---|
| Infusiones | – | 1.50 € |
| Te Egipcio/ Tes | – | 2.00 € |
| Café Bombón | – | 2.50 € |
| Capuccino | – | 2.50 € |
| Caramel Latte | – | 2.50 € |
| Chocolate Clásico | – | 2.50 € |
| Ración de tarta | Queso y pistachos o Stracciatella | 2.50 € |
| Baklava´s | – | **S/M** (no price) |

**BEBIDAS**
| Item | Price |
|---|---|
| Agua | 1.20 € |
| Coca Cola 33CL | 2.00 € |
| Kas Naranja 33CL | 2.00 € |
| Nestea 33CL | 2.00 € |
| Cerveza Alhambra Reserva | 2.70 € |
| Desperados | 2.70 € |
| Cerveza Libanesa | 2.70 € |

**VINOS**
| Item | Price |
|---|---|
| Navarro | 10 € |
| Cordovín | 10 € |
| Rueda | 10 € |
| Vino Faustino Crianza | 12 € |

Menu notes:
- Missing prices: **Baklava´s = "S/M"**.
- No **menú del día** on the SITE123 site. The old custom domain advertised one ("De lunes a viernes… $9", per search snippet, with a stray "$"). Reviewers also mention a menú del día.
- Other dishes mentioned elsewhere but not on this menu: "Pan de palacio" and "turrón egipcio" (blog/reviews), "Aperitivo Makdus", "Ensalada Fatush", "Ensalada Palmitos", "Pan Pita con Alejandrina" (old 2021 Uber Eats menu). The menu may be out of date.

## 10. Reviews, copied verbatim from the research pack (Section 3 of the pack)

Display plan: the two counter-rotating columns (laptop) and the carousel (phone) show the **eight recent reviews** (Yosune Toro Gonzalez 12 Nov 2026, Sonia Bonifacio 05 Nov 2026, virginia de lecea 28 Oct 2026, Iñigo Insunza 28 Oct 2026, D Abshire 30 Sep 2026, Soufiane Majidi 05 Sep 2026, PAZ INTERIOR 21 Aug 2026, Sarah Hebbes) plus the older Sluurpy ones; "Ver todas" lists **every** review below, including the mildly critical one (Sonia Bonifacio: no lamb) unedited. D Abshire is shown in Spanish (GastroRanking text) with a "Read the original" toggle for the English (Restaurant Guru) text; both are verbatim from the pack and neither is retranslated. English reviews (Sarah Hebbes, TJR) stay in English. Source chip "Google" with date where the pack gives one. GastroRanking's 10,0/10 maps to 5 gold dots.
The text below is a verbatim copy of the pack's review section.

### Pack section 3 (verbatim)

**Overall rating: Google 4.5★ from 631 reviews** (Google Maps data, 7 Dec 2026; GastroRanking: Google 631, 9/10). TripAdvisor: 3.7/5 (161 opiniones, search snippet). TheFork: 23 reviews, 9.1 (GastroRanking).

Verbatim quotes. Each one is labelled with its source. Ratings from GastroRanking are on a 10-point scale.

1. **Yosune Toro Gonzalez**, 10,0/10, **12 Noviembre 2026**. Source: GastroRanking ("en Google").
   > "La comida es variada y excelente. Pero las 5 estrellas se las lleva el servicio, simpatía, rapidez… He vuelto varias veces para seguir probando la carta y nunca defrauda.
   > Recomiendo ir con reserva porque no es muy grande el local."

2. **Sonia Bonifacio**, 10,0/10, **05 Noviembre 2026**. Source: GastroRanking ("en Google").
   > "Comida rica, aunque no tenían cordero y me parece algo bastante relevante en la carta. La atención super buena, volveremos (a probar cordero 🤭)."

3. **virginia de lecea**, 10,0/10, **28 Octubre 2026**. Source: GastroRanking ("en Google").
   > "Siempre es un acierto! Y la tarta de chocolate y avellana un espectáculo"

4. **Iñigo Insunza**, 10,0/10, **28 Octubre 2026**. Source: GastroRanking ("en Google").
   > "Comida buenísima y encima barata!! No quedan sitios así ya. El local es acogedor y la dueña es super maja. Muy recomendable el falafel y los shawarmas, aunque si te dejas aconsejar por ella aciertas seguro. También hace unas tartas espectaculares de postre! Super recomendable, un sitio que no puede fallar"

5. **D Abshire**, 10,0/10, **30 Septiembre 2026**. Source: GastroRanking ("en Google"). Restaurant Guru shows the English original, "a month ago on Google".
   > Spanish (GastroRanking): "Uno de mis lugares FAVORITOS en Bilbao: Justo enfrente del Azkuna Zentroa Alhóndiga, un camarero y un chef maravillosos (¡que ya saben mi cerveza y mis platos favoritos!), y una carta sencilla, deliciosa y encantadora. Siempre intento probar algo nuevo cada vez que voy, y todo ha estado buenísimo… sabroso, rico, fresco y con una presentación impecable. Comida exquisita. Mi plato favorito del momento, que pido SIEMPRE, independientemente de lo demás: El LABNEH. ¡MUY RICO!"
   >
   > English (Restaurant Guru): "One of my very FAVOURITE places in Bilbao: Across the street from the Azkuna Zentroa Alhondiga, wonderful server & chef (who know my fav beer & fav orders already!), and a lovely, simple, DELICIOUS MENU. I endeavor to try something new each time I go - and it's ALL been good tasty, yummy, fresh, and so nicely presented. Beautiful Food. Current Fav that I order EVERY TIME - regardless of what else I order: The LABNEH. ¡MUY RICO!"

6. **Soufiane Majidi**, 10,0/10, **05 Septiembre 2026**. Source: GastroRanking ("en Google").
   > "Hemos comido aquí y la verdad es que nos ha encantado. La comida estaba buenísima, todo muy rico y bien preparado. Además, la camarera fue súper amable, atenta y simpática, y nos hizo sentir muy cómodos desde el primer momento. Sin duda, un sitio al que volveremos. ¡Muy recomendable!"

7. **PAZ INTERIOR**, 10,0/10, **21 Agosto 2026**. Source: GastroRanking ("en Google").
   > "Uno de los sitios que te maravillan desde la primera vista. Hemos pedido el café y el té negro y sinceramente el sabor nos ha dejado sin palabras, tanto como el trato de la camarera. Suerte!! Volveremos sin duda))"

8. **Sarah Hebbes**, star rating not shown, "3 months ago" (around Sept 2026). Source: Restaurant Guru ("on Google").
   > "Friendly welcome and great value, good quality, food. Very helpful for the vegetarians in the group. Extremely patient with our terrible Spanish! Lovely atmosphere."

Other Google reviews, verbatim, older (2023–2024), from Sluurpy's "Capuccino Y La Canela" reviews page (all labelled Google):
- **TJR**, "5 months ago", Restaurant Guru: "I got the lamb shawarma, hummus, and cheesecake. It was all amazing. I'll definitely be going back."
- **Fabi caracolillo**, 5.0, 18 May 2024: "La comida calidad precio está muy bien,pero quiero destacar el trato que da Katy a los comensales,todo el rato atenta de las necesidades del cliente y con una sonrisa y con buenas maneras siempre…"
- **Raquel Colorado Marañón**, 5.0, 15 May 2024: "Es uno de mis lugares preferidos de Bilbao. Nunca nos cansamos de volver. Es un sitio muy especial , recogido , su preciosa decoracion y muy familiar. Su  comida es única."
- **Inma Gutiérrez Bengoa**, 5.0, 28 Apr 2024: "Lo recomiendo por sus ricos platos y el trato agradable, llevo años yendo y nunca falla. Local muy agradable, relación precio calidad excelente y además con postres egipcios."
- **Enrique Vallejo**, 5.0, 15 Oct 2023: "…La decoración del local está ambientada naturalmente en Egipto, lo que hace que la estancia sea muy agradable… Vale la pena acercarse a este rincón de Egipto en Bilbao…"
- Google Maps snippet (contributor name not shown, no date): "Muy rico todo,buen ambiente y ahmed y su mujer,muy simpáticos,volveremos"

Critical notes from reviews (not design issues): small venue, "no tenían cordero" (Nov 2026).

Count: **8 recent verbatim reviews** (7 from GastroRanking, dated Aug–Nov 2026; 1 from Restaurant Guru) plus 6 older ones.

---

## 11. How this demo beats the current site

| Current site (verified in pack) | This demo |
|---|---|
| Google sends visitors to **cafecapuccinoylacanela.com**, which has no DNS record (HTTP 500 / TLS error). | A real, fast, memorable site, domain-agnostic, ready to be deployed on that domain (paid to 16 Jan 2027) or a new one. |
| Free SITE123 subdomain (5f98a39c4f3c3.site123.me), SITE123 ad banner that covers menu photos on phone, SITE123 favicon. | No ads, own favicon from the logo, clean URL. |
| Map shows "Max challenge attempts exceeded". | Working styled map plus "Cómo llegar" deep link. |
| Phone and email in gold #eeb731 on #f7f9f8 (≈1.7:1). | Every pairing ≥ 4.5:1 for text (Section 2); phone is a big readable pill. |
| Menu hidden behind 7 tabs, only APERITIVOS visible; wrapped tabs on phone. | One page, all categories visible, sticky index (laptop), chip bar (iPad), accordion (phone), photos on hover/tap. |
| Menu typos and a missing price; drinks listed under POSTRES. | Cleaner structure, original wording preserved, proposed corrections flagged for approval. |
| No story, no "Egyptian" statement above the fold (an English slogan and a pharaoh render only). | "EL EGIPCIO DE BILBAO" as the headline, an Orígenes section with attributed facts, real dishes on the table. |
| Hours wrong/conflicting (Sunday kitchen vs closed on Google). | One hours block with live open/closed, flagged for confirmation. |
| No ordering beyond a phone number; contact form with hidden message field. | Phone, WhatsApp and email buttons, sticky call bar on phone; order card repeating "PEDIDO A DOMICILIO O PARA RECOGER". |
| Only Instagram linked; 631 Google reviews and recent 2026 praise invisible. | Verbatim reviews with 2026 dates and the Google rating up front; TripAdvisor linked. |
| SEO: title = meta description, SITE123 boilerplate. | Real title/description, `Restaurant` JSON-LD (name, address, phone, cuisine "Egyptian", hours flagged), Open Graph card from the storefront/sausages photo. |
| Hero is a third-party-looking render of a pharaoh mask. | Hero is their own food on a real 3D table; no third-party imagery. |

## 12. Builder checklist

- [ ] Spanish copy only; strings from Section 9; menu data in `menu.json` with old-site wording (typographic clean-up only); proposed corrections NOT applied unless approved.
- [ ] Images shipped: hummus, baba ganoush, lebna, ensalada griega, sausages, tarta, pita Ramsés (cropped), falafel (cropped), kafta (cropped), storefront (inner crop + order graphic rebuilt in HTML), logo (≤75/120 css px). **Not shipped:** the Tutankhamun hero image, screenshots, anything else.
- [ ] Textures: WebP ≤1024px, circular crops per Section 5 tuned by eye, radial alpha mask, no visible counter edge.
- [ ] Three.js r160 module loaded lazily; pixel-ratio caps (2 / 1.5 / 1.25); loop pauses off-screen and on hidden tab; context-loss fallback.
- [ ] Reduced motion: no pin/loop; one still frame (or the static CSS ring composition when WebGL is unavailable); menu identical.
- [ ] Pinned table lengths 600 / 480 / 420vh; six steps with category labels APERITIVOS → ENSALADAS → ESPECIALIDADES → POSTRES; overlay text and prices from `menu.json` (never hard-coded in the scene).
- [ ] Type sandwich in the hero (filled copy behind, outline copy in front) on laptop only; iPad landscape and phone do not overlap type with the canvas.
- [ ] Lenis + GSAP/ScrollTrigger + SplitType from CDN with `defer`; Lenis off for reduced motion; native scroll on touch; `ScrollTrigger.config({ ignoreMobileResize: true })`.
- [ ] Marquees (2), ziggurat wipe transition, cursor ring (laptop only), cursor-reactive menu preview (laptop) / tap-expand (iPad) / accordion + lightbox (phone).
- [ ] Hours: Google's set with live pill (Europe/Madrid) and "HORARIO POR CONFIRMAR" badge; phone 722 64 05 99 only; WhatsApp link flagged.
- [ ] Reviews: exact text, names, dates as given, Google chip; D Abshire shown in the pack's Spanish with the English toggle; no new translations.
- [ ] Palette tokens exact; Oro/Azafrán never text on Papiro; Coral graphic only.
- [ ] Fonts self-hosted: Playfair Display (with lining-nums), Chivo.
- [ ] Screenshots at 1440×900, 820×1180, 1180×820 and 390×844; no horizontal scroll 320–1920; test on a real iPhone for WebGL performance.
- [ ] `SOURCES.md`: own-site dish photos (SITE123 CDN), storefront and sausages (Google photos via GastroRanking, owner unconfirmed), logo (Instagram profile picture).
- [ ] Lighthouse mobile ≥ 85 (WebGL), JS < 150 KB gz excluding CDN libs and Three.js; no AI generation, no stock, no illustrations, no third-party hero.
- [ ] Demo banner present; nothing published; nobody contacted.

## Appendix A. Old-site and source facts, verbatim from the research pack (builder's source of truth)

### Hero / header text (verbatim)
- Top-left logo text: "Café Capuccino Bilbao"
- Hero title: "CAFÉ CAPUCCINO"
- Hero slogan: "WHERE IT ALL BEGINS" (English)
- Hero background: photo of Tutankhamun's golden funerary mask on black.

### Contact block (verbatim, from homepage Contacto section and /contact)
- "Calle de Gordóniz, 2, Bilbao, España"
- "PEDIDO A DOMICILIO O PARA RECOGER"
- "722640599 - Café Capuccino"
- "elegipciodebilbao@gmail.com"
- "Lunes a Sábado (Cocina) de 13:00 a 16:00 / de 19:00 a 21:00"
- "Domingo / (Cocina) de 13:00 a 17:00"
- There is also a contact form: Nombre, Teléfono, Dirección de correo electrónico, and a "CONTACTO" button. The message textarea is hidden (`style="display: none;"`). **Not submitted.**
- The map area next to the contact details shows the error **"Max challenge attempts exceeded. Please refresh the page to try again!"** (see §4).

### Story / about
- **No story or about text on the SITE123 site.** The only tagline is "WHERE IT ALL BEGINS".
- Story from outside sources:
  - Instagram bio: "Más de 25 años ofreciendo cultura y comida Egipcia en Bilbao."
  - El Correo (16/06/2024): Amed (spelled "Amed Abel" in the article) arrived in Bilbao in 1982, "fichado por el entonces propietario del café Iruña por su trato exquisito en un hotel de cinco estrellas de El Cairo". "Desde 1999 regenta un pequeño espacio junto a la Alhóndiga donde ofrece las recetas de su tierra." He runs two adjacent premises with his wife Amparo. The article's headline calls it "el egipcio más célebre de Bilbao".
  - Google Maps description: "Sabores de Egipto en una moderna tetería" / "Platos egipcios, libaneses y árabes en una moderna tetería, con terraza, decorada con murales de Egipto."
  - Bilbao Turismo: "un pequeño local donde se puede degustar una cocina egipcia de calidad… Se come sentado en los taburetes que están junto a la barra."

### Opening hours (sources conflict badly)
| Source | Hours |
|---|---|
| **Own SITE123 site** | "Lunes a Sábado (Cocina) de 13:00 a 16:00 de 19:00 a 21:00 · Domingo (Cocina) de 13:00 a 17:00" |
| **Google Maps** (weekly data, week of 7–13 Dec 2026) | Mon **Cerrado**; Tue–Thu 12:00–16:30 & 19:00–23:00; Fri–Sat 12:00–17:00 & 19:00–24:00; Sun **Cerrado**. Note for Tue 8 Dec: "Día de la Inmaculada Concepción: el horario podría ser diferente". |
| Restaurant Guru / Wanderlog | Mon Closed; Tue–Thu 12PM–4:30PM & 7PM–11PM; Fri–Sat 12PM–5PM & 7PM–12AM; Sun Closed (matches Google) |
| PideMesa | "Abierto 7 días", Mon–Wed 13:00–16:00 & 20:00–23:00, Thu–Sat 13:00–16:00 & 20:00–23:45, Sun 19:00–23:00 |
| Páginas Amarillas | Mon–Sat 10:00–23:00, Sun 20:00–23:00 |
| tucofre.com | Wed–Fri, Tue 08:00–14:00 & 17:00–23:30; Sat–Sun 09:00–23:59; Mon "Día festivo" |

The own site and Google disagree on **Monday and Sunday** (the site shows Sunday kitchen hours; Google says closed) and on the kitchen end times (21:00 vs 23:00/24:00). **Confirm hours with the business.**

### Contact details across sources
- Phone on own site: **722640599** (also Instagram bio, Google Maps, Restaurant Guru, Wanderlog, El Correo).
- Older second number in directories: **688 63 35 05** (Páginas Amarillas, Bilbao Turismo, carta.menu, Sluurpy, PideMesa), plus "94 444 30 84" (Bilbao Turismo). These are probably old numbers.
- Emails: **elegipciodebilbao@gmail.com** (own SITE123 site). tucofre lists "CafCapuccinoBilbao@gmail.com". The blog listed "la-canela@hotmail.com" (2015-era blog).
- Address: Calle / Gordóniz Kalea 2, 48011 Bilbao (Indautxu, Abando). Metro: Indautxu.

### Booking method
- No online booking on the SITE123 site. Orders are by phone: "PEDIDO A DOMICILIO O PARA RECOGER" next to the phone number.
- Restaurant Guru lists feature "Booking". Reviewers repeatedly say the place is small and advise booking ("mejor reservar").

### Social links
- Instagram: https://www.instagram.com/elegipciodebilbao/ (linked from the site header, contact block and footer)
- Facebook: not linked on the site. The blog says "Web: Página de Facebook", but no Facebook URL was found.
- TikTok: not found.
- TripAdvisor: profile exists under the name "Capuccino y La Canela": https://www.tripadvisor.es/Restaurant_Review-g187454-d6772450-Reviews-Capuccino_y_La_Canela-Bilbao_Province_of_Vizcaya_Basque_Country.html ("Alguien de este negocio gestiona el perfil"). Not linked from the site.

### Conflicts between sources (summary)
1. **Website:** Google Maps, Wanderlog, El Correo and pos.do list **cafecapuccinoylacanela.com** (dead, no DNS record). The lead row and the only working site is the **SITE123** subdomain.
2. **Hours:** own site vs Google (Monday/Sunday, closing times). See table.
3. **Phone:** 722 64 05 99 (current, own site + Google) vs 688 63 35 05 (older directories).
4. **Name:** Café Capuccino / Café Capuccino Bilbao / Capuccino y La Canela / Bar Capuccino Coffee & Tea / "El Egipcio de Bilbao".
5. **Email:** elegipciodebilbao@ (own site) vs CafCapuccinoBilbao@ (tucofre).

---
