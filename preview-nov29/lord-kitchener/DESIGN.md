# DESIGN.md — The Lord Kitchener Inn

A GunaFix outreach preview. Built 29 Nov 2026. Not the official site.

## Mood
Food, fire and friendship in Curbridge. Palette taken from the venue’s own photographs (and, where it exists, the current site). Photographic and real, never illustrated.

## Colours
- canvas: #F6EFE4
- ink: #2A1A12
- muted: #6B5346
- primary / accent: #8C2F1B
- secondary: #C4A574
- line: #D9CDBB

## Typography
- Display: Fraunces
- Body: Source Sans 3
- Laptop display is oversized and tight-leading. Tablet reduces the viewport-based size. Phone keeps a strong display size but never lets a word overflow the viewport.

## Layouts (required three classes)
Laptop: magazine split — italic editorial headline left, portrait food photograph right, plenty of cream margin; story becomes two columns. Tablet: same split, slightly tighter type. Phone: stacked, headline first, then the plate, no side-by-side.

Navigation is inline on tablet and laptop, and a full-screen typographic menu on the phone. The primary call-to-action is sticky only on the phone.

## Motion
Lenis smooth scroll. GSAP ScrollTrigger fade-and-rise on sections and reviews. A slight image scale on gallery hover (laptop only). Respects prefers-reduced-motion. No generated video or AI motion.

## Content rules
First-party or clearly sourced public facts only. No invented menu prices. Google reviews quoted verbatim. Only the business’s own real Google Maps photographs.
