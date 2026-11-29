# DESIGN.md — The Village Store

A GunaFix outreach preview. Built 29 Nov 2026. Not the official site.

## Mood
A farm-style cafe, deli and village shop in Bishop's Itchington. Palette taken from the venue’s own photographs (and, where it exists, the current site). Photographic and real, never illustrated.

## Colours
- canvas: #F4F0E6
- ink: #2A241C
- muted: #6A6156
- primary / accent: #4E6B43
- secondary: #A15C32
- line: #D8D1C3

## Typography
- Display: Lora
- Body: Figtree
- Laptop display is oversized and tight-leading. Tablet reduces the viewport-based size. Phone keeps a strong display size but never lets a word overflow the viewport.

## Layouts (required three classes)
Laptop: “Open from 5 am” badge, two-column hero (type + shopfront), two-column priced menu. Tablet: same split, menu in two columns. Phone: badge and type, then shopfront, single-column menu, sticky call + pre-order.

Navigation is inline on tablet and laptop, and a full-screen typographic menu on the phone. The primary call-to-action is sticky only on the phone.

## Motion
Lenis smooth scroll. GSAP ScrollTrigger fade-and-rise on sections and reviews. A slight image scale on gallery hover (laptop only). Respects prefers-reduced-motion. No generated video or AI motion.

## Content rules
First-party or clearly sourced public facts only. No invented menu prices. Google reviews quoted verbatim. Only the business’s own real Google Maps photographs.
