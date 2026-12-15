> Inherits rules from [../AGENTS.md](../AGENTS.md).

# AGENTS.md — `src/layouts/`

Shared HTML document layout for all pages.

## `BaseLayout.astro`

- **Props**: `{ title: string; description?: string }` (`description` defaults to `site.tagline`).
- **Title formatting**: Uses `title` alone when `title === site.organizationName` (home page); otherwise `${title} | ${site.organizationName}`.
- **Fonts & styles**: Imports `@fontsource/fraunces` (`600`, `700`) and `@fontsource/plus-jakarta-sans` (`400`, `600`, `700`) before `../styles/global.css`. Adding new font weights requires importing their CSS here.
- **Canonical & OpenGraph URLs**:
  - `canonicalUrl = new URL(Astro.url.pathname, Astro.site).toString()`
  - `logoUrl = new URL(withBase('/media/images/breadth-of-view-logo.png'), Astro.site).toString()`
  - **Invariant**: `site` MUST be defined in `astro.config.mjs` or `new URL(..., Astro.site)` will throw at build time.
- **Metadata & icons**: Sets `theme-color` (`#102a49`), SVG favicon (`withBase('/favicon.svg')`), `apple-touch-icon`, and `og:*` tags.
- **Accessible landmarks**: Renders `.skip-link` → `<SiteHeader currentPath={Astro.url.pathname} />` → `<main id="main-content" tabindex="-1"><slot /></main>` → `<SiteFooter />`.
