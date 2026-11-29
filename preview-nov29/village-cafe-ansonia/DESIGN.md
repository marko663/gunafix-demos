# DESIGN.md — The Village Cafe

A GunaFix outreach preview. Built 29 Nov 2026. Not the official site.

## Mood
Breakfast and lunch, cooked by Chef Angel Alvarez, on Platt Street. Palette taken from the venue’s own photographs (and, where it exists, the current site). Photographic and real, never illustrated.

## Colours
- canvas: #FFFDF7
- ink: #1A1714
- muted: #6A6258
- primary / accent: #E2A100
- secondary: #2F6A4A
- line: #E6DFD2

## Typography
- Display: Bevan
- Body: DM Sans
- Laptop display is oversized and tight-leading. Tablet reduces the viewport-based size. Phone keeps a strong display size but never lets a word overflow the viewport.

## Layouts (required three classes)
Laptop: yellow-accented type left and a three-image band right (one wide, two stacked). Tablet: full-width type then a 3-column image band; menu in two columns with heavy rules. Phone: type, then stacked photos, single-column menu, sticky call bar.

Navigation is inline on tablet and laptop, and a full-screen typographic menu on the phone. The primary call-to-action is sticky only on the phone.

## Motion
Lenis smooth scroll. GSAP ScrollTrigger fade-and-rise on sections and reviews. A slight image scale on gallery hover (laptop only). Respects prefers-reduced-motion. No generated video or AI motion.

## Content rules
First-party or clearly sourced public facts only. No invented menu prices. Google reviews quoted verbatim. Only the business’s own real Google Maps photographs.
