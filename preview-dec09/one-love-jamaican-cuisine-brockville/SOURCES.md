# SOURCES · One Love Jamaican Cuisine (Brockville) demo

All images are the business's own real photos, taken from the research pack `/workspace/gunafix-leads/research/one-love-jamaican-cuisine-brockville.md` (section 2). No AI generation, no stock, no illustrations. Processing: crop (below any burned-in caption), resize, WebP export. The WebGL bunting uses these same photos as textures. Three.js r160 (MIT) is vendored in `vendor/`.

- Own-site images come from the GoDaddy site, base URL `https://img1.wsimg.com/isteam/ip/5f31e9be-770f-409d-a296-eabc0c21f4a1/`, read from the Wayback snapshot of 31 Jan 2025.
- Restaurantji images come from https://www.restaurantji.com/on/brockville/one-love-jamaican-cuisine-/photos/. The originals are on cdn*.localdatacdn.com; the list is in `work-onelove/rji_urls.txt`. Some of these may be customer photos (spec flag 6), so get the owner's OK before launch.

**21 source photos are used.**

| File in `img/` | Pack photo | Origin | Crop / use |
|---|---|---|---|
| logo-one-love.jpg, logo-one-love-320.webp, favicon.png, apple-touch-icon.png, og-one-love.jpg | logo_full_we-do-catering_stewart-village.jpg (1110×806) | Restaurantji | the flag texture is full frame and untouched; nav and footer logo |
| p1-chicken-oxtail-festival.webp | food_three-takeout-plates_chicken_oxtail_festival.jpg | Restaurantji | centre square x 250–1750; pennant 1 |
| p2-oxtail.webp, p2-oxtail-wide.webp | ownsite_menu_oxtail-currygoat_oxtail-plate.jpeg | own site | y 22–100 %, below the "Oxtail" caption; pennant 2 and menu card |
| p3-curry-shrimp.webp | food_curry-shrimp_fried-patties_takeout.jpg | Restaurantji | y 8–83 %; pennant 3 |
| p4-jerk-poutine.webp, p4-jerk-poutine-wide.webp | ownsite_menu_jerkpoutine_loaded-poutine.jpeg | own site | y 5–88 %; pennant 4 and menu card |
| p5-chicken.webp, p5-chicken-wide.webp | ownsite_menu_chicken_curry-chicken-plate.jpeg | own site | y 15–90 %; pennant 5 and menu card |
| p6-chicken-soup.webp, p6-chicken-soup-wide.webp | ownsite_menu_extras_jamaican-chicken-soup.jpeg | own site | pennant 6 and menu card |
| p7-rasta-pasta.webp, p7-rasta-pasta-wide.webp | food_rasta-pasta_closeup.jpg | Restaurantji | y 10–84 %; pennant 7 and menu card (spec flag 4) |
| p8-ackee-saltfish.webp, p8-ackee-saltfish-wide.webp | ownsite_menu_seafood_ackee-saltfish_with-printed-menu.jpeg | own site | y 42–100 %, below the printed menu and caption; pennant 8 and Seafood card |
| p9-escovitch.webp | food_escovitch-king-fish_festival.jpg | Restaurantji | y 46–100 %, below the label; pennant 9 |
| p10-stewed-pork-wide.webp | ownsite_menu_beefpork_stewed-pork-vegetables.jpeg | own site | y 22–78 %, below the caption; Beef & Pork card |
| menu-poutine.webp | ownsite_menu_poutine_jerk-poutine.jpeg | own site | native frame; Poutine card |
| catering-buffet.webp | catering_buffet_chafing-dishes_station.jpg | Restaurantji | catering lead |
| catering-outdoor.webp | catering_outdoor_buffet_chafing-dishes_fruit.jpg | Restaurantji | tile |
| catering-logo-table.webp | catering_table_festival-patties_logo-banner.jpg | Restaurantji | tile |
| catering-sandwiches.webp | catering_table_sandwiches-fruit-platter.jpg | Restaurantji | tile |
| catering-tent.webp | catering_tent_chafing-dish_fried-items.jpg | Restaurantji | tile |
| chalkboard-todays-menu.webp | instore_chalkboard_todays-menu.jpg | Restaurantji | Today's menu |
| exterior-stingers.webp | exterior_stingers-rec-centre_building.jpg | Restaurantji | Find us. The big signs belong to other tenants, and the caption says so. |
| exterior-stewart-village.webp, exterior-sign-zoom.webp | exterior_stewart-village_core_sign_directional-sign.jpg | Restaurantji | full frame, plus a zoom crop x 150–700, y 600–924 with CSS callouts |

Not used, as the spec says: ownsite_menu_extras_rasta-pasta.jpeg (probably the wrong dish), food_poutine_brown-gravy-white-drizzle_blurry.jpg, chalkboard_student-menu_tintedwisdom.jpg (a different business), the 273 px own-site logo, instore_digital-menu-board_screen.jpg (content source only), and all screenshots.

Text sources: the own-site menu and lines (Wayback, 31 Jan 2025, plus the Restaurantji screenshots of the menu), hours from Restaurantji (10 Nov 2026), and quotes from YouTube ("Kate's Kitchen Party with Clint Wright", 3 Dec 2024), the Brockville mayor's Instagram (9 Nov 2024) and 401411.ca (4 Jan 2025). Reviews are quoted verbatim from Google via Restaurantji, Yelp and goto-where.com. Fonts: Bowlby One, Kaushan Script and Mulish (SIL OFL), self-hosted from @fontsource.
