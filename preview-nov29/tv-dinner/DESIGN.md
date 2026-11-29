# DESIGN.md — TV Dinner Coffee & Grocery

A GunaFix outreach preview. Built 29 Nov 2026. Not the official site.

## Mood
Exceptional coffee, cafe food, and a carefully chosen shop — Kitsilano. Palette taken from the venue’s own photographs (and, where it exists, the current site). Photographic and real, never illustrated.

## Colours
- canvas: #1A120E
- ink: #F6E7C8
- muted: #C9B089
- primary / accent: #F0A000
- secondary: #E24B2A
- line: #3A2A20

## Typography
- Display: Bungee
- Body: Space Grotesk
- Laptop display is oversized and tight-leading. Tablet reduces the viewport-based size. Phone keeps a strong display size but never lets a word overflow the viewport.

## Layouts (required three classes)
Laptop: TV-frame photograph beside huge orange/red shadowed display type on a dark ground, checkerboard rule, 4-column gallery with a large first frame. Tablet: two columns, 3-column gallery. Phone: type, then the TV frame at 4:3, sticky email bar.

Navigation is inline on tablet and laptop, and a full-screen typographic menu on the phone. The primary call-to-action is sticky only on the phone.

## Motion
Lenis smooth scroll. GSAP ScrollTrigger fade-and-rise on sections and reviews. A slight image scale on gallery hover (laptop only). Respects prefers-reduced-motion. No generated video or AI motion.

## Content rules
First-party or clearly sourced public facts only. No invented menu prices. Google reviews quoted verbatim. Only the business’s own real Google Maps photographs.
