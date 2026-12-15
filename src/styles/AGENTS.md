> Inherits rules from [../AGENTS.md](../AGENTS.md).

# AGENTS.md — `src/styles/`

Global design system and CSS primitives imported once in `src/layouts/BaseLayout.astro`.

## `global.css` Architecture

- **Cascade Layers**: `@layer base, theme, layout, components, utilities;` (line 1). Keep global rules inside these layers so Astro's unlayered scoped `<style>` blocks in pages/components can override them cleanly without `!important`.
- **Tokens (`@layer theme` `:root`)**:
  - Light-only scheme (`color-scheme: light`), palette derived from the Breadth of View logo: primary blue (`--color-primary: #1d5296`, `--color-primary-dark: #102a49`, `--color-primary-tint: #e6f2fa`), sky (`--color-sky: #82cff1`, `--color-sky-soft: #cbeafb`), green accent (`--color-accent: #1e6b24`, `--color-accent-bright: #4f9223`, `--color-accent-ink: #134918`), warm secondary tint (`--color-secondary-tint: #efede7`), neutral surfaces/ink, and semantic error/success tokens.
  - Typography: `--font-display` (`Fraunces`), `--font-body` (`Plus Jakarta Sans`), fluid `clamp()` headings, `max-inline-size: 68ch` on `p, li`.
  - Layout bounds: `--container-max: 72rem`, `--gutter: clamp(1rem, 3vw, 2rem)`.
- **Reusable Primitives**:
  - `@layer layout`: `.container`, `.section`, `.section--alt`, `.section--teal` (legacy class name; renders a dark navy-blue gradient), `.stack` (`--sm`, `--lg`), `.grid-2`, `.grid-3`, `.grid-4`, `.page-hero`.
  - `@layer components`: `.skip-link`, `.eyebrow`, `.lead`, `.card` (`--tinted`), `.badge` (`--accent`, `--sage`), `.btn-group`, `.btn` (`--primary`, `--secondary`, `--outline`, `--outline-light`), `.prose`, shared form classes (`.field`, `.field-hint`, `.field-error[data-visible='true']`, `.input`, `.select`, `.textarea`, `.status-banner[data-tone='success'|'error']`).
  - `@layer utilities`: `.visually-hidden`, `.muted`.

## Invariants & Gotchas

- **Dark-surface contrast**: `:where(.page-hero, .section--teal, .site-footer)` automatically switches focus outlines to `--color-sky` and `.btn--primary` to sky-on-ink. Reuse these container classes rather than inventing ad-hoc dark backgrounds.
- **Accessibility & layout**: Controls enforce `min-block-size: 48px` touch targets and `font-size: max(1rem, 1em)` (prevents iOS auto-zoom). Supports `prefers-reduced-motion: reduce`, `forced-colors: active`, and uses CSS logical properties (`inline-size`, `block-size`, `padding-block`, etc.) throughout.
- **Info banner note**: Widgets set `data-tone="info"` on `.status-banner` for unconfigured-endpoint fallbacks; there is no `[data-tone='info']` selector, so it intentionally uses the base `.status-banner` neutral styling.
