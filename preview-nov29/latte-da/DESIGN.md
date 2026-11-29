# DESIGN.md — Latte' Da

A GunaFix outreach preview. Built 29 Nov 2026. Not the official site.

## Mood
A coffee shop and tea room on Tarporley’s High Street. Palette taken from the venue’s own photographs (and, where it exists, the current site). Photographic and real, never illustrated.

## Colours
- canvas: #F7F3EC
- ink: #2A3336
- muted: #667074
- primary / accent: #3E6E73
- secondary: #C46A6A
- line: #E2DCD3

## Typography
- Display: Cormorant Garamond
- Body: Nunito
- Laptop display is oversized and tight-leading. Tablet reduces the viewport-based size. Phone keeps a strong display size but never lets a word overflow the viewport.

## Layouts (required three classes)
Laptop: italic teal display type left, softly rounded interior/cup photograph right; 4-column gallery and a two-column story. Tablet: two equal columns, 3-column gallery. Phone: stacked, large rounded photo, no hover.

Navigation is inline on tablet and laptop, and a full-screen typographic menu on the phone. The primary call-to-action is sticky only on the phone.

## Motion
Lenis smooth scroll. GSAP ScrollTrigger fade-and-rise on sections and reviews. A slight image scale on gallery hover (laptop only). Respects prefers-reduced-motion. No generated video or AI motion.

## Content rules
First-party or clearly sourced public facts only. No invented menu prices. Google reviews quoted verbatim. Only the business’s own real Google Maps photographs.
