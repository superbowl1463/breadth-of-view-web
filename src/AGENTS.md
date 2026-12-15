> Inherits rules from [../AGENTS.md](../AGENTS.md).

# AGENTS.md — `src/`

Application source code, content collections, structured JSON copy, layouts, styles, and pages.

## Directory & Module Map

- `content.config.ts` — Defines the 5 Astro 5 Content Layer collections (`programs`, `events`, `values`, `news`, `legal`) using `glob()` loaders (`pattern: '*.md'`) and Zod schemas. Generates types into `.astro/types.d.ts` via `astro check` / `astro sync`.
- `components/` — Reusable UI components & client-side interactive widgets; see [components/AGENTS.md](components/AGENTS.md).
- `content/` — Markdown content collections; see [content/AGENTS.md](content/AGENTS.md).
- `data/` — Pages CMS-managed JSON config & copy (`site.json`, `home.json`, `pages.json`); see [data/AGENTS.md](data/AGENTS.md).
- `layouts/` — Shared HTML shell (`BaseLayout.astro`); see [layouts/AGENTS.md](layouts/AGENTS.md).
- `styles/` — Global design tokens, Cascade Layers, and shared utility classes; see [styles/AGENTS.md](styles/AGENTS.md).
- `utils/` — Pure TypeScript helpers (`paths.ts`); see [utils/AGENTS.md](utils/AGENTS.md).
- `pages/` (and `pages/news/`) — File-based Astro routes (documented below).

---

## `src/pages/` & `src/pages/news/` (File-Based Routing)

> **Exclusion**: Do **NOT** create `AGENTS.md` inside `src/pages/` or `src/pages/news/`. Astro compiles any `.md` file in `src/pages/**` (not prefixed with `_`) into a live public HTML page (`/AGENTS/index.html`, `/news/AGENTS/index.html`).

### Route Inventory

| File | Route | Data Sources & Key Behavior |
| --- | --- | --- |
| `pages/index.astro` | `/` | `home.json`, `site.json`, `programs` (sorted `order` asc, links `/programs#${program.id}`), `values` (sorted `order` asc, links `/values#${val.id}`), `newsPosts[0]` (latest by `date` desc, renders `YouTubeEmbed`), `NewsletterForm`. |
| `pages/programs.astro` | `/programs` | `pages.json` (`programs`), all `programs` sorted `order` asc. Renders `<article id={entry.id}>` (`scroll-margin-block-start: 5.5rem`), `<Content />`, structured `<dl>` details, optional `VideoPlayer`. |
| `pages/events.astro` | `/events` | `pages.json` (`events`). Flagship `featuredEvent` matches `e.id === 'annual-thanksgiving-event'` (fallback `allEvents[0]`) with `<Content />` + optional `VideoPlayer`. `upcomingEvents` (`status === 'upcoming'`, `date` asc); `pastEvents` (`status === 'past'` excluding `featuredEvent.id`, `date` desc). |
| `pages/values.astro` | `/values` | `pages.json` (`values`), all `values` sorted `order` asc. Renders `<article id={entry.id}>`, blockquote `statement`, `<Content />`, optional `VideoPlayer`. |
| `pages/fundraising.astro` | `/fundraising` | `pages.json` (`fundraising` impact tiers + sponsorship copy), `DonationWidget`, hardcoded sponsorship bullet list, `NewsletterForm`. |
| `pages/contact.astro` | `/contact` | `pages.json` (`contact`), `site.json`, `ContactForm`, organization details `<dl>`, volunteer list. |
| `pages/privacy.astro` | `/privacy` | `site.json`, `getEntry('legal', 'privacy')` (**throws build error if missing**), renders `<Content />`. |
| `pages/404.astro` | `/404.html` | Static 404 page with navigation links via `withBase()`. |
| `pages/news/index.astro` | `/news` | `pages.json` (`news`), all `news` sorted `date` desc with optional `YouTubeEmbed`. |
| `pages/news/[slug].astro` | `/news/<id>` | Static `getStaticPaths()` mapping `params: { slug: post.id }`, renders `<Content />` + optional `YouTubeEmbed`. |

### Page Authoring Conventions

- Wrap every page in `<BaseLayout title={...} description={...}>`.
- Wrap every internal `href` and asset `src` in `withBase(...)` from `../utils/paths`.
- Keep page-specific CSS in scoped `<style>` blocks; reuse `.container`, `.section`, `.page-hero`, `.card`, `.btn`, `.badge`, `.grid-*`, and `.stack` from `src/styles/global.css`.
