# SOURCES: Café Capuccino, "El Egipcio de Bilbao", demo
Research pack: /workspace/gunafix-leads/research/cafe-capuccino-bilbao.md
Photo folder: /workspace/gunafix-leads/research/cafe-capuccino-bilbao-photos/
Spec: ./DESIGN.md (not modified)

All images are the business's own real photos (no AI, no stock, no illustrations). Processed locally (crop/resize/WebP) with Python PIL. 3D/visual effects are built in code (CSS 3D / WebGL), with no generated imagery.
Third-party code is vendored in assets/vendor (licences in file headers); fonts are self-hosted from Google Fonts (OFL).
Map tiles: © OpenStreetMap contributors (loaded live on laptop/iPad only).

## Images (11 real source images)
| Site file | Source file | Origin |
|---|---|---|
| assets/img/hummus.webp | site_menu_hummus.jpg | own SITE123 site, https://images.cdn-files-a.com/uploads/4431213/800_5f9924cdac66e.jpg |
| assets/img/baba-ganoush.webp | site_menu_baba_ganoush_mutabal.jpg | own site, https://images.cdn-files-a.com/uploads/4431213/800_5f997fd278f99.jpg |
| assets/img/lebna.webp | site_menu_lebna.jpg | own site, https://images.cdn-files-a.com/uploads/4431213/800_5f997fe1a66a9.jpg |
| assets/img/griega.webp | site_menu_ensalada_griega.jpg | own site, https://images.cdn-files-a.com/uploads/4431213/800_5f9aceb82f480.jpg |
| assets/img/ramses.webp | site_menu_pita_ramses.jpg | own site, https://images.cdn-files-a.com/uploads/4431213/800_5f9d3a50cc54a.jpg |
| assets/img/falafel.webp | site_menu_falafel.jpg | own site, https://images.cdn-files-a.com/uploads/4431213/800_5f9ca723aa83f.jpg |
| assets/img/kafta.webp | site_menu_kafta.jpg | own site, https://images.cdn-files-a.com/uploads/4431213/800_5f9ca73d8fdc4.jpg |
| assets/img/tarta.webp | site_menu_racion_de_tarta.jpg | own site, https://images.cdn-files-a.com/uploads/4431213/800_5f9ad01a67524.jpg |
| assets/img/nakanek.webp, og.jpg | google_via_gastroranking_sausages_salad.jpg | Google Maps photo via GastroRanking (lh3.googleusercontent.com/p/AF1QipPaQ-iDoMmjmSYJRzRQzmUS2y7Mcamtn5Qitvck) |
| assets/img/fachada.webp | google_via_gastroranking_storefront.jpg | Google photo via GastroRanking (lh3.googleusercontent.com/p/AF1QipMjMNMJdlR-fRaueujWBIEEWNwGEqModYjCQ93x) |
| assets/img/logo.jpg, favicon.png | instagram_profile_pic_elegipciodebilbao.jpg | Instagram @elegipciodebilbao profile picture (og:image) |

Excluded: site_hero_tutankhamun_mask.jpg (not the business's own photo, per the spec) and all screenshots.
The 3D "mesa" (WebGL table) uses these dish photos as textures on code-built geometry. The table pattern is drawn procedurally on a canvas.

## Text and data
- Menu (assets/menu.json): every item, description and price from the old SITE123 menu page, wording kept. The old "POSTRES" tab is split into "Cafés, tés e infusiones" and "Postres". Baklava has no price online, so it shows "Consultar".
- Reviews (14, verbatim): GastroRanking (Google), Restaurant Guru and Google Maps, per the research pack. D Abshire's English original is available behind a toggle.
- Hours: Google (Dec 2026), labelled "Horario orientativo". The old-site kitchen hours appear as a note.
- Phone/WhatsApp 722 64 05 99, email elegipciodebilbao@gmail.com, Instagram, TripAdvisor: old site and Instagram bio.
- Quotes in "Orígenes": Instagram bio; El Correo 16/06/2024; Bilbao Turismo; Google description. Each is attributed on the page.
- Coordinates 43.2601492, -2.9380967: Google Maps place URL in the research pack.
