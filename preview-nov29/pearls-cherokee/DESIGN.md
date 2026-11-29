# DESIGN.md — Pearl's Cherokee Lounge

A GunaFix outreach preview. Built 29 Nov 2026. Not the official site.

## Mood
A true Arlington dive bar, with live music in the room. Palette taken from the venue’s own photographs (and, where it exists, the current site). Photographic and real, never illustrated.

## Colours
- canvas: #12080A
- ink: #F6EDE3
- muted: #C9B4A6
- primary / accent: #FF3B6B
- secondary: #F2C14E
- line: #3A1C24

## Typography
- Display: Anton
- Body: IBM Plex Sans
- Laptop display is oversized and tight-leading. Tablet reduces the viewport-based size. Phone keeps a strong display size but never lets a word overflow the viewport.

## Layouts (required three classes)
Laptop: full-bleed photographic hero with giant stacked condensed type over a darkened live-music photo; gallery becomes a 6-column cinematic grid with a two-row feature. Tablet: two-column hero, 4-column gallery. Phone: stacked 100vh hero, 2-column gallery, sticky call bar. Hover zoom on photos becomes a simple static crop on touch.

Navigation is inline on tablet and laptop, and a full-screen typographic menu on the phone. The primary call-to-action is sticky only on the phone.

## Motion
Lenis smooth scroll. GSAP ScrollTrigger fade-and-rise on sections and reviews. A slight image scale on gallery hover (laptop only). Respects prefers-reduced-motion. No generated video or AI motion.

## Content rules
First-party or clearly sourced public facts only. No invented menu prices. Google reviews quoted verbatim. Only the business’s own real Google Maps photographs.
