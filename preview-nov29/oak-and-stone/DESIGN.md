# DESIGN.md — Oak & Stone Cafe

A GunaFix outreach preview. Built 29 Nov 2026. Not the official site.

## Mood
Good coffee, great food and a genuine welcome in the heart of Woodend. Palette taken from the venue’s own photographs (and, where it exists, the current site). Photographic and real, never illustrated.

## Colours
- canvas: #F3EFE6
- ink: #1E2A22
- muted: #5C6B60
- primary / accent: #3F6B4A
- secondary: #C47A3A
- line: #D5CFC2

## Typography
- Display: Instrument Serif
- Body: Outfit
- Laptop display is oversized and tight-leading. Tablet reduces the viewport-based size. Phone keeps a strong display size but never lets a word overflow the viewport.

## Layouts (required three classes)
Laptop: photograph left, type right, large rounded corners, chip list of facts. Tablet: two equal columns. Phone: type and photo in a single stack, chips wrap.

Navigation is inline on tablet and laptop, and a full-screen typographic menu on the phone. The primary call-to-action is sticky only on the phone.

## Motion
Lenis smooth scroll. GSAP ScrollTrigger fade-and-rise on sections and reviews. A slight image scale on gallery hover (laptop only). Respects prefers-reduced-motion. No generated video or AI motion.

## Content rules
First-party or clearly sourced public facts only. No invented menu prices. Google reviews quoted verbatim. Only the business’s own real Google Maps photographs.
