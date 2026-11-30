---
# gstack: design-md-format=spec
name: Miracle Mathew — portfolio
description: An engineer's working notebook, set like a well-kept index. Warm paper, black ink, one signal-orange pen.
colors:
  paper: "#F2EEE4"
  ink: "#1B1A17"
  ink-muted: "#5E584D"
  rule: "#CFC8B8"
  accent: "#B83A00"
  on-accent: "#F2EEE4"
  paper-dark: "#171613"
  ink-dark: "#ECE7DB"
  ink-muted-dark: "#A39C8E"
  rule-dark: "#3A3731"
  accent-dark: "#FF7A33"
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontWeight: 700
    fontSize: clamp(2.75rem, 7vw + 1rem, 6rem)
    letterSpacing: -0.03em
  heading:
    fontFamily: Bricolage Grotesque
    fontWeight: 650
    fontSize: clamp(1.5rem, 2vw + 1rem, 2.25rem)
    letterSpacing: -0.015em
  body:
    fontFamily: Bricolage Grotesque
    fontWeight: 400
    fontSize: 1.0625rem
    lineHeight: 1.6
  mono:
    fontFamily: JetBrains Mono
    fontWeight: 400
    fontSize: 0.8125rem
    letterSpacing: 0
rounded:
  none: 0px
  sm: 2px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 112px
components:
  link:
    textColor: "{colors.ink}"
    underlineColor: "{colors.accent}"
  button-filter:
    borderColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  button-filter-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  entry-rule:
    borderColor: "{colors.rule}"
---

# Miracle Mathew — portfolio

## Overview

**Creative North Star:** A page from an engineer's working notebook, typeset with care. It looks like someone keeps a log of what they shipped. It does not look like a template sold on a marketplace.
**Product context:** A personal portfolio for a 200-level software engineering student who is heading toward forward deployed engineering. Readers are recruiters, founders and a lecturer grading it for SEN 181. It is one static page.
**Mode per surface:** Read (the whole page). It is a document, not an app.
**Reference sites:** None opened. Research was skipped on purpose (see DECISIONS.md); the brief already fixed the direction.
**Key characteristics:**
- Large, left-aligned name and a plain one-line claim. No greeting, no emoji.
- Work set as a numbered index, like a changelog: a mono metadata column on the left, the write-up on the right, separated by hairline rules. No cards.
- A single orange pen colour, used only for links, the active filter and the index numbers.
- Generous vertical space between sections. Content width stays at a readable measure.

## Colors

**Strategy:** Restrained. Neutrals plus one accent. Orange marks only what you can click or what is currently selected, so the colour always means something.
**Light or dark:** Light by default, because it is read in daytime on laptops and phones and the paper metaphor depends on it. Dark is offered through the toggle and `prefers-color-scheme`. In dark mode the paper becomes a warm near-black (not a cold #000), and the accent brightens to `#FF7A33` to hold contrast.

Contrast (WCAG): ink on paper 15.0:1, muted on paper 6.1:1, accent on paper 5.0:1, dark ink 14.7:1, dark muted 6.6:1, dark accent 7.0:1. Every text pair passes AA. `rule` is decorative only and never carries text.

## Typography

- **Bricolage Grotesque** (variable, 200–800, OFL, self-hosted as `fonts/bricolage-grotesque-var.woff2`) for display, headings and body. It is a grotesque with ink-trap quirks, so it reads as hand-chosen without being a novelty face. It is not on the overused list. Using one family for display and body keeps the page to two font files.
- **JetBrains Mono** 400 (OFL, `fonts/jetbrains-mono-400.woff2`) for metadata only: stack, dates, repo links, index numbers. It is the "notebook margin" voice.
- Scale: display 6rem max, h2 2.25rem max, h3 1.5rem, body 1.0625rem, mono 0.8125rem. Neighbouring levels differ by size, not just weight.
- Loading: `@font-face` with `font-display: swap`. No CDN at runtime.
- Display stays upright. There are no italic display headlines.

## Layout

- Mobile first. One column at 360px. From 760px up, project entries become a two-column grid (`9rem` mono meta column + text). From 1100px up, the page gets an asymmetric left gutter: section headings sit in a narrow left column, and content starts further right.
- Max content width: 72rem. Text measure is capped at about 62ch.
- Rhythm: 112px between sections on desktop and 64px on mobile. 24–40px inside entries.
- Intentional break: the name in the intro runs wider than the content column.

## Elevation & Depth

None. Paper is flat. Hierarchy comes from size, weight and hairline rules. No shadows, blur or glass.

## Shapes

Square. Radius 0 everywhere except 2px on the filter buttons, so they don't look like pixels. No pills.

## Components

- **Link:** ink-coloured text with a 1px orange underline offset by 0.2em. On hover the underline thickens to 2px. On `:focus-visible` there is a 2px orange outline offset by 3px.
- **Filter button:** mono, 1px ink border. When active it is ink-filled with paper text and `aria-pressed="true"`. Focus uses the same outline as links.
- **Project entry (`article`):** a top hairline rule, a mono meta column (index number in accent, language, links) and a heading plus 2–3 sentences of text. A hidden state (when filtered out) uses the `hidden` attribute.
- **Theme toggle:** a text button ("Dark" / "Light") in the header. It is not an icon.
- **Copy button:** small mono text button next to the GitHub handle. After copying, its label reads "Copied" for 2s, announced through `aria-live`.

## Do's and Don'ts

- Do keep every heading left-aligned.
- Do use the accent only on interactive or selected things.
- Do put facts (language, stack, status) in the mono column, not inside the prose.
- Do keep copy first person, specific, and free of claims that aren't in the repos.
- Don't use purple, indigo, violet, gradients, gradient text, or neon on dark.
- Don't use glass/frosted panels, blobs, aurora backgrounds, or drop shadows.
- Don't use Inter, Roboto, Arial or system-ui as the display face.
- Don't use a centred hero, "Hi, I'm X 👋", three icon cards, or "Let's build something amazing together".
- Don't use large rounded corners, emoji icons, skill bars or percentages, typing animations, buzzwords, or em-dash-heavy copy.
- Don't put kicker labels above headings, or pills above the hero.

## Motion

- **Approach:** minimal-functional.
- **Easing:** ease-out. **Duration:** 150–200ms.
- **The one authored moment:** when you filter projects, matching entries fade in (opacity 0 → 1, 180ms), so you can see what changed. Everything else is instant.
- `prefers-reduced-motion: reduce` turns transitions off and sets `scroll-behavior: auto`.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-11-30 | Initial design system created | /design-consultation run non-interactively from the brief in PROMPT.md section 4 |
| 2026-11-30 | Signal orange `#B83A00` as the only accent | Not purple or blue. 5.0:1 on paper. Reads as a marking pen, not a brand gradient |
| 2026-11-30 | Bricolage Grotesque + JetBrains Mono | A distinctive grotesque that is not on the overused list, and a mono for metadata. Two files total |
