# How this site works

A plain-English walkthrough, so I can explain any line of it.

## The files

**`index.html`** holds all the content. It's one page, built from semantic tags:
- `<header>` has my name as a plain text link back to the top, a `<nav>` with in-page links to each section, and the theme button.
- `<main id="main">` holds five `<section>`s: intro, selected work, how I work, stack, contact. Each section has `aria-labelledby` pointing at its heading, so screen readers announce "Selected work, region".
- Each project is an `<article>`, because each one makes sense on its own. Inside it, a `<ul>` holds the metadata (number, language, stack) and a `<div>` holds the heading and text.
- The stack uses a `<dl>` (description list): `<dt>` is the group ("Languages") and `<dd>` is the list of tools.
- `<footer>` closes the page.
- Heading order is strict: one `<h1>` (my name), an `<h2>` per section, an `<h3>` per project. No levels are skipped.
- The first link on the page is "Skip to content". It's invisible until you press Tab, and it lets keyboard users jump past the nav.
- The `<head>` has the title, a meta description (what Google shows), Open Graph tags (what WhatsApp, X and LinkedIn show when the link is shared), the favicon, and a tiny inline script that applies a saved dark theme before the page paints, so there's no white flash.

**`css/style.css`** holds all the styling, in this order:
1. `@font-face` rules load the two self-hosted fonts from `fonts/`. `font-display: swap` shows text in a fallback font straight away and swaps it once the real font arrives.
2. `:root` holds the **custom properties** (CSS variables): colours, font sizes, spacing, max widths. Everything else uses `var(--name)`, so changing one value changes it everywhere.
3. The dark theme simply redefines the colour variables. It applies if the OS prefers dark (`prefers-color-scheme`) and I haven't chosen light, or if I clicked the toggle (`data-theme="dark"` on `<html>`).
4. Base styles, the header, the intro, sections, filters, entries, stack, contact and footer.
5. Two `min-width` media queries add layout as the screen gets wider, plus a `prefers-reduced-motion` block at the end.

**`js/main.js`** is about 100 lines and adds three features. It's wrapped in an IIFE (`(function () { ... })()`) so its variables don't leak into the global scope. It loads with `defer`, so it runs after the HTML is parsed.

**`fonts/`** holds the `.woff2` files and their OFL licence files (the licence allows self-hosting).

**`favicon.svg`** is the tab icon. SVG stays sharp at any size.

`DESIGN.md`, `CONTENT.md` and this file are documentation. The browser never loads them.

## Layout and responsiveness

- **Mobile first.** The base CSS is for a 360px phone: everything sits in one column. Media queries only *add* layout for bigger screens (`min-width`), so small phones never download desktop rules they then have to undo.
- **760px and up (tablet):** each project becomes a two-column **CSS Grid** (`grid-template-columns: 11rem 1fr`), with the mono metadata on the left and the write-up on the right. The header becomes one row and sticks to the top.
- **1100px and up (desktop):** every section becomes a grid with a 16rem left column for the section title and the content to its right. That gives the asymmetric, left-heavy layout. The section title is `position: sticky`, so it stays visible while you scroll a long section. My name spans both columns (`grid-column: 1 / -1`) on purpose, so it breaks out of the grid.
- **Flexbox** handles one-dimensional rows: the nav links, the filter buttons, the link rows. `flex-wrap: wrap` lets them drop to a new line on small screens instead of overflowing.
- **Fluid type:** `clamp(min, preferred, max)` lets headings scale smoothly with the window width, with no breakpoint jumps. For example, the name is `clamp(2.75rem, 1rem + 7vw, 6rem)`.
- **Readable lines:** paragraphs are capped at `62ch` (about 62 characters), because very long lines are hard to read.
- I tested at 360px, 768px and 1440px. There is no horizontal scrolling at any of them.

## The JavaScript features

1. **Theme toggle.** Clicking it sets `data-theme="dark"` (or `"light"`) on `<html>` and saves the choice in `localStorage`. The CSS reacts to that attribute by swapping the colour variables. The inline script in `<head>` reads the saved value on the next visit before the page paints. `localStorage` calls sit in `try/catch` because some browsers throw in private mode.
2. **Project filter.** The buttons carry `data-filter="go"` and so on, and each `<article>` carries `data-lang="go"`. One click listener sits on the button group (**event delegation**: one listener instead of six). It sets the `hidden` attribute on articles that don't match, updates `aria-pressed` on the buttons so screen readers know which filter is on, and writes "3 entries shown" into an `aria-live` region so that change gets announced too. Matching entries get a short fade-in class so you can see what changed.
3. **Copy link.** It uses `navigator.clipboard.writeText()` to copy the site's URL, then shows "Copied" in an `aria-live` span. If the browser blocks the clipboard, it prints the URL instead so you can copy it by hand.

**No JS needed to read the content.** The three controls start with the `hidden` attribute in the HTML, and the script removes it once it has wired them up. With JavaScript off, you still get every project; you just don't see buttons that wouldn't work.

## Accessibility

- Keyboard: everything clickable is a real `<a>` or `<button>`, so Tab, Enter and Space work for free. `:focus-visible` draws a 2px orange outline only for keyboard focus, not mouse clicks.
- Contrast (WCAG AA needs 4.5:1 for body text): ink on paper is 15:1, grey text 6.1:1, orange links 5.0:1. In dark mode they are 14.7:1, 6.6:1 and 7.0:1.
- Touch targets are at least 44px tall.
- `prefers-reduced-motion: reduce` turns off the fade and smooth scrolling.
- `lang="en"` is set on `<html>` so screen readers use the right pronunciation.

## Likely questions from my lecturer

**1. Why no framework like React or Bootstrap?**
The brief required plain HTML, CSS and JS. It's also the right size of tool: one static page doesn't need a virtual DOM or a build step. Plain files load faster and open by double-clicking.

**2. What's the difference between Grid and Flexbox, and where did you use each?**
Flexbox lays things out in one direction (a row or a column), so I used it for the nav, the button rows and the link rows. Grid handles two dimensions (rows and columns together), so I used it for the project entries (metadata column plus text column) and the desktop section layout (title column plus content column).

**3. What does "mobile first" mean in your CSS?**
The default styles are for small screens, and `@media (min-width: ...)` blocks add layout for wider screens. The opposite approach (desktop first, with `max-width` overrides) makes phones load and then undo desktop styles.

**4. What are CSS custom properties and why use them?**
They're variables, like `--accent: #B83A00`, used as `color: var(--accent)`. All colours, spacing and type sizes are defined once in `:root`. Dark mode works by redefining just the colour variables, with no duplicated rules.

**5. How does the dark mode remember my choice?**
The click handler saves `"dark"` or `"light"` in `localStorage`. A small script in the `<head>` reads it before the page renders and sets `data-theme` on `<html>`. If nothing is saved, the CSS follows the OS setting through `prefers-color-scheme`.

**6. Why is the theme script inline in the head but `main.js` is at the bottom with `defer`?**
The theme has to be set before the first paint, or a dark-mode user sees a white flash. Everything else can wait until the HTML is parsed, which is what `defer` does, so it doesn't block rendering.

**7. How did you make it accessible?**
Semantic tags (header, nav, main, section, article, footer), one h1 and no skipped heading levels, a skip link, visible focus outlines, `aria-pressed` on filter buttons, `aria-live` regions for the filter count and the copy message, AA contrast in both themes, 44px touch targets, and reduced-motion support.

**8. Why self-host the fonts instead of using Google Fonts?**
No third-party request means faster loading, no tracking, and the site still works offline when opened from disk. The fonts are licensed under OFL, which allows bundling them. `font-display: swap` keeps text visible while they load.

**Bonus: what's `event.target.closest('.filter')` doing?**
The click might land on the button itself or on text inside it. `closest()` walks up from whatever was clicked to the nearest element matching `.filter`, or returns `null` if the click wasn't on a button.
