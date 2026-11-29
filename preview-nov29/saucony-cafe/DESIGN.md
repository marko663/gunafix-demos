# DESIGN.md — Saucony Cafe

A GunaFix outreach preview. Built 29 Nov 2026. Not the official site.

## Mood
Fresh breakfast, lunch and catering in Kutztown, since 2014. Palette taken from the venue’s own photographs (and, where it exists, the current site). Photographic and real, never illustrated.

## Colours
- canvas: #F7F1E6
- ink: #1B2430
- muted: #5B6570
- primary / accent: #1E4D8C
- secondary: #B23B2A
- line: #D8D0C2

## Typography
- Display: Newsreader
- Body: Karla
- Laptop display is oversized and tight-leading. Tablet reduces the viewport-based size. Phone keeps a strong display size but never lets a word overflow the viewport.

## Layouts (required three classes)
Laptop: newspaper masthead rule, italic display type, a featured sandwich cut beside the headline, 4-column photo grid with a 2x2 feature. Tablet: two-column hero. Phone: masthead, stacked headline, then the sandwich, then a 2-column grid.

Navigation is inline on tablet and laptop, and a full-screen typographic menu on the phone. The primary call-to-action is sticky only on the phone.

## Motion
Lenis smooth scroll. GSAP ScrollTrigger fade-and-rise on sections and reviews. A slight image scale on gallery hover (laptop only). Respects prefers-reduced-motion. No generated video or AI motion.

## Content rules
First-party or clearly sourced public facts only. No invented menu prices. Google reviews quoted verbatim. Only the business’s own real Google Maps photographs.
