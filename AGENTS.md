# AGENTS.md — Breadth of View Web (`breadth-of-view-web`)

Static marketing, community, and fundraising website for **Breadth of View Inc.**, an Indianapolis, IN 501(c)(3) nonprofit dedicated to youth arts, mentorship, wellness, and professional development. Built with **Astro 5** (`astro@^5.16.0`), strict TypeScript (`astro/tsconfigs/strict`), vanilla CSS with Cascade Layers, zero JS UI frameworks, and **Pages CMS** (`.pages.yml`) for non-technical content editing.

---

## Commands & Verification

| Command | Purpose | Notes |
| --- | --- | --- |
| `npm run dev` | Local Astro dev server | Serves under configured `base` (`/breadth-of-view-web`) |
| `npm run preview` | Preview built `dist/` locally | Run after `npm run build` |
| `ASTRO_TELEMETRY_DISABLED=1 npm run check` | Sync content collections + `astro check` | Primary type/schema gate (`0 errors/warnings/hints`) |
| `ASTRO_TELEMETRY_DISABLED=1 npm run build` | Production static build into `dist/` | Outputs static HTML, assets, and `public/` |

- **Telemetry env var**: In sandboxed or restricted environments where `~/.config/astro` is not writable, `astro check` / `astro build` fail unless `ASTRO_TELEMETRY_DISABLED=1` is set.
- **No test runner or linter** is configured; `check` + `build` are the verification gates.

---

## Hierarchy Map & Deliberate Exclusions

```text
.
├── AGENTS.md                        # You are here (repo overview, invariants, public/ docs)
├── .github/AGENTS.md                # GitHub repo config
│   └── workflows/AGENTS.md          # GitHub Pages CI/CD pipeline (deploy.yml)
└── src/AGENTS.md                    # Source architecture, content.config.ts, & all src/pages/** routes
    ├── components/AGENTS.md         # Reusable Astro UI components & client scripts
    ├── content/AGENTS.md            # Markdown content collections (programs, events, values, news, legal)
    ├── data/AGENTS.md               # Pages CMS-backed JSON files (site, home, pages)
    ├── layouts/AGENTS.md            # BaseLayout.astro HTML shell & SEO/OG tags
    ├── styles/AGENTS.md             # global.css Cascade Layers, tokens, & utilities
    └── utils/AGENTS.md              # paths.ts (withBase helper)
```

**Excluded directories (DO NOT create `AGENTS.md` inside these):**
- `public/**`: Astro copies every file in `public/` verbatim into `dist/` and deploys it publicly. Documented below instead.
- `src/pages/**`: Astro's file-based router compiles any `.md` file inside `src/pages/` into a live HTML route (`/AGENTS/index.html`). Documented in [src/AGENTS.md](src/AGENTS.md).
- `src/content/*/` (`events/`, `legal/`, `news/`, `programs/`, `values/`): `src/content.config.ts` globs `*.md` with strict Zod schemas and `.pages.yml` exposes those folders in Pages CMS. Adding `AGENTS.md` breaks `astro check`/`build` and pollutes the CMS. Documented in [src/content/AGENTS.md](src/content/AGENTS.md).
- Generated/VCS folders: `.git/`, `.astro/`, `dist/`, `node_modules/`.

---

## Key Root Files

- `package.json`: ESM project (`"type": "module"`). Runtime deps: `astro`, `@fontsource/fraunces`, `@fontsource/plus-jakarta-sans`, `@oddbird/popover-polyfill`. Dev deps: `@astrojs/check`, `typescript`.
- `astro.config.mjs`: Configures `site`, `base`, and the custom `rehypePrefixBase` Markdown plugin.
- `tsconfig.json`: Extends `astro/tsconfigs/strict`, includes `.astro/types.d.ts` and `**/*`, excludes `dist`.
- `.pages.yml`: Pages CMS configuration mapping 5 Markdown collections, 3 JSON single-file editors, `privacy.md`, and 2 media roots (`images`, `videos`).
- `.gitignore`: Ignores `dist/`, `.astro/`, `node_modules/`, `.DS_Store`, `.env`, `.env.*` (except `.env.example`).

---

## Cross-Cutting Architectural Invariants

1. **Two-Layer Base-Path Prefixing**
   - `astro.config.mjs` sets `base = '/breadth-of-view-web'`.
   - All internal links and asset paths in `.astro` templates and `.json` consumers MUST pass through `withBase()` from `src/utils/paths.ts`.
   - All root-relative `href`, `src`, and `poster` attributes in rendered Markdown bodies are automatically prefixed at build time by `rehypePrefixBase()` in `astro.config.mjs`.
   - **Rule**: Store paths in `src/content/**/*.md` and `src/data/*.json` as root-relative *without* the base prefix (e.g., `/programs`, `/media/videos/story-time-program.mp4`).

2. **Staging URL vs. Custom Domain Mismatch**
   - `astro.config.mjs` currently targets GitHub Pages subpath staging: `site: 'https://superbowl1463.github.io'` and `base: '/breadth-of-view-web'`.
   - `public/CNAME` (`breadthofview.net`), `src/data/site.json` (`domain: "breadthofview.net"`), and `public/robots.txt` (`Sitemap: https://breadthofview.net/sitemap-index.xml`) already reference the custom domain. Note: `@astrojs/sitemap` is not installed, so no `sitemap-index.xml` is generated yet.
   - When switching to the custom domain, update `site` to `'https://breadthofview.net'` and `base` to `'/'` in `astro.config.mjs`.

3. **Dual Schema Sync (`src/content.config.ts` ↔ `.pages.yml`)**
   - Every content collection schema and `src/data/*.json` shape is mirrored in `.pages.yml` (`settings.content.merge: true` preserves unknown keys on CMS save). Any schema or JSON key change MUST update both files.

4. **Zero-Backend Static Site**
   - External integrations (PayPal, Venmo, Mailchimp, Formspree) are configured in `src/data/site.json` and degrade gracefully to `mailto:`/contact fallbacks when empty.

5. **Conventions**
   - Git history uses Conventional Commits (`feat(...)`, `fix(...)`, `refactor(...)`).
   - Accessibility is first-class: semantic landmarks, self-hosted fonts, WCAG contrast across light/dark sections, `prefers-reduced-motion`, and `forced-colors` support.

---

## `public/` & `public/media/**` (Static Pass-Through Assets)

Everything in `public/` is copied directly to `dist/` at build time without hashing or optimization.

- `public/CNAME`: Custom domain (`breadthofview.net`) for GitHub Pages.
- `public/robots.txt`: Allows all crawlers; references `https://breadthofview.net/sitemap-index.xml`.
- `public/favicon.svg`: Inline SVG emblem matching the Breadth of View logo palette.
- `public/media/images/breadth-of-view-logo.png`: Primary organization logo (used in header, footer, home hero, contact page, OG tags, and Apple touch icon).
- `public/media/images/.gitkeep`: Preserves empty directory tracking.
- `public/media/images/posters/*.jpg`: 5 video poster images (`story-time-program.jpg`, `thanksgiving-event.jpg`, `value-justice.jpg`, `value-love.jpg`, `value-peace.jpg`).
- `public/media/videos/*.mp4`: 5 self-hosted MP4 videos matching the poster basenames (~26 MB total, committed directly in Git without Git LFS).
- **Pages CMS media roots**: `images` maps `public/media/images` → `/media/images`; `videos` maps `public/media/videos` → `/media/videos`. Keep filenames lowercase, hyphenated, and matching between video and poster basenames.
