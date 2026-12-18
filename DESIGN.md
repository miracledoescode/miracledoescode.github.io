---
# gstack: design-md-format=spec
name: Miracle Mathew, portfolio v3
description: A quiet developer's notebook with one playful pixel-art moment. Warm cream paper, near-black ink, one signal-orange pen, one monospace face.
colors:
  paper: "#F5F0E4"
  ink: "#1B1A17"
  muted: "#5E584D"
  rule: "#D6CFBF"
  accent: "#B83A00"
  screen: "#22201C"
  screen-text: "#EDE6D6"
  screen-dim: "#8A8274"
  paper-dark: "#171613"
  ink-dark: "#ECE7DB"
  muted-dark: "#A39C8E"
  rule-dark: "#3A3731"
  accent-dark: "#FF7A33"
  screen-dark: "#0D0C0A"
  screen-text-dark: "#ECE7DB"
  screen-dim-dark: "#7D776B"
typography:
  family: JetBrains Mono (400, 700), self-hosted
  body: { fontSize: 0.9375rem, lineHeight: 1.6 }
  small: { fontSize: 0.8125rem }
  section-heading: { fontSize: 1.125rem, fontWeight: 400 }
  hero-line: { fontSize: "clamp(0.9375rem, 0.85rem + 0.4vw, 1.0625rem)" }
rounded: { none: 0px }
spacing: { xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 40px, 2xl: 64px }
layout: { column: 44rem, header: 64rem }
---

# Miracle Mathew, portfolio v3

## Overview

**North star:** a quiet developer's notebook with one playful pixel-art moment. It is light, warm and dense, and everything in the nav, headings and list labels is lowercase.
**Context:** one static page, built by Astro and rebuilt every day from public GitHub data. Readers are people hiring and people Miracle builds with.
**Reference:** the style and structure of a friend's site (devdamilare.tech). Only the feel was taken. No text, name, image, illustration, SVG or code came from it. The accent stays Miracle's orange, and the hero scene is his own drawing (a phone with an agent chat).

## Colors

The page is restrained: neutrals plus **one** accent. Orange marks only what is live or interactive: links on hover, the active nav underline, the cursor, the scene's chat bubble and lights.

The `screen*` tokens only colour the dark screens inside pixel drawings. They stay dark in both themes so a screen still reads as a screen.

### Contrast (WCAG 2.x, computed 2026-12-18)

| Pair | Light | Dark | Use |
|---|---|---|---|
| ink on paper | 15.30:1 | 14.66:1 | body text, names, headings |
| muted on paper | 6.20:1 | 6.64:1 | descriptions, labels, clock |
| accent on paper | 5.07:1 | 6.97:1 | link hover, find hint |
| paper on ink | 15.30:1 | 14.66:1 | selected item in the find palette |
| paper on accent | 5.07:1 | 6.97:1 | none at present (allowed) |

Every text pair passes AA for normal text. `rule` and `screen-dim` are decorative only and never carry text.

## Typography

- **One family: JetBrains Mono** (OFL), at 400 and 700, self-hosted from `public/fonts/`. 700 is only for row names. Bricolage Grotesque is dropped.
- Sizes stay small and dense: body 0.9375rem, labels 0.8125rem, section headings 1.125rem at 400. Hierarchy comes from the rules and weight, not size.
- Lowercase in the nav, section headings, row labels and buttons. Project names keep their real casing only where the repo name does (deck, loopz).

## Layout

- One narrow centred column, 44rem. The header spans up to 64rem.
- Header, left to right: the pixel monitor mark, then pushed right: the nav, the Lagos clock, the theme toggle and the find button. Under 520px the nav moves to its own row.
- Hero: the centred pixel scene (max 34rem wide), the typing line, then a pixel arrow down.
- Sections stack in this order: work, recently, open source, also on github, about. The footer follows.
- No horizontal scroll from 360px up.

## Components

- **Pixel art:** inline SVG on a unit grid, with `shape-rendering: crispEdges`, filled only with token classes (`.k .m .r .p .a .s .st .sd`) so it follows the theme. Clickable parts are `<a>` groups with an `aria-label`. On hover or focus a dashed accent box outlines the hit area.
- **Nav link:** lowercase. On hover or focus a hand-drawn wavy underline appears, drawn with an SVG mask in the accent colour. The active link (`aria-current`) also gets a 1.5px ink box.
- **Button (theme, find):** mono, 1.5px ink border, no radius, at least 32px tall. The find button shows a muted `ctrl k` hint.
- **Section:** a lowercase `h2` on the left and `all →` on the right, then a 2px ink rule and rows split by 1px `rule` hairlines. It shows 4 rows; the rest sit in a `<details>` that works without JS.
- **Row:** a grid of 14px pixel icon, bold name (with ↗ when it leaves the site), a muted one-line description cut off with an ellipsis, and a right-aligned muted label (language, category or date). Under 520px the description wraps to a second line.
- **Find palette:** a native `<dialog>` with a text input and a list of results. Arrow keys move, Enter jumps, Escape closes. Ctrl+K or the find button opens it.
- **Footer:** github, linkedin and x links, the find button, © year, and a tiny pixel figure.

## Motion

- Approach: small and functional, plus the scene's ambient life (typing dots, a bobbing bot, the cursor blink, the typing line).
- The typing line types at about 28ms per character, once.
- `prefers-reduced-motion: reduce` turns every animation off and shows the full line at once.

## Do's and Don'ts

- Do keep one accent and use it only for live or interactive things.
- Do keep everything readable with JS off. Clock, theme, find and typing are extras.
- Do draw every pixel asset by hand in code, and keep it original.
- Don't copy anything from the reference site: no text, no images, no SVGs, no code.
- Don't use purple, blue, gradients, glass, shadows, rounded cards, emoji icons, skill bars or buzzwords.
- Don't use the words banned by copy rules 1 and 2, and don't name the AI tools used to build the site.
- Don't use `set:html` on any text that came from the GitHub API.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-11-30 | Initial system: Bricolage Grotesque + JetBrains Mono, editorial index | **Superseded 2026-12-18** by v3 |
| 2026-12-18 | v3: one mono family, cream paper, notebook rows, pixel hero | Redesign handoff v3 |
| 2026-12-18 | Paper warmed from #F2EEE4 to #F5F0E4 | Handoff asks for warm cream; contrast is unchanged (ink 15.3:1, muted 6.2:1, accent 5.07:1) |
| 2026-12-18 | Hero scene: phone with an agent chat, a laptop and a small bot | Miracle picked V2 on the design board (hero-scene-ef75) |
