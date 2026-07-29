# Helix — Compound Pipeline Dashboard

A single-page internal dashboard concept for a pharmaceutical R&D team:
tracking drug compounds, clinical trial phases, and researcher assignments.
Built as a frontend/UI portfolio piece — no framework, no build step, no
backend. Open `index.html` in a browser and it works.

## What it demonstrates

- Semantic, accessible HTML5 (`nav`, `main`, `aside`, `section`, `article`,
  proper table markup with `scope`/`caption`)
- Tailwind CSS (via CDN) for layout, with a custom `style.css` on top for
  the design system, animations, and print styles
- Vanilla JS: live search filter, phase filter tabs (combinable), a modal
  detail view with focus trap + Escape/backdrop/button close, a
  persisted dark mode toggle, and a pure-CSS donut chart (no chart
  library) built from `conic-gradient`
- Responsive down to 320px, with the sidebar collapsing to a hamburger
  menu on mobile
- Accessibility basics: visible focus rings, `aria-*` attributes on the
  modal and tabs, keyboard-operable table rows, reduced-motion support

## Files

```
index.html      Page structure
style.css       Design tokens, layout, animations, print styles
main.js         Data (placeholder), filtering, modal, theme toggle, donut chart
wireframe.svg   Rough layout sketch made before writing code
```

## Run it

No install, no server. Just open `index.html` in a browser. (Or serve it
with any static file server / GitHub Pages if you want a live link to
share.)

## Design decisions

- **Palette**: deep navy, muted green, and a gold accent — evokes a
  clinical/lab register without leaning on generic "medical blue."
- **Type**: Space Grotesk for display headings (a little technical,
  distinct from default sans stacks), Inter for body text, IBM Plex Mono
  for compound IDs and data-like labels — mono is doing real work here,
  not just decoration.
- **Donut chart is hand-rolled CSS**, not a canvas/SVG library, to keep
  the "no dependencies beyond Tailwind" constraint honest.
- **Dark mode uses `localStorage`** to persist the choice across visits,
  falling back to the OS-level `prefers-color-scheme` on first load.

## Known limitations

- All data (compounds, KPIs, phase counts) is hardcoded placeholder data
  — there's no backend or persistence beyond the theme preference.
- The donut chart's segment math assumes exactly four phase categories;
  it isn't a general-purpose charting component.
- Not tested against screen readers beyond following ARIA/semantic best
  practices — a real audit would use NVDA/VoiceOver directly.
