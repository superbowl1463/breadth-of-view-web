> Inherits rules from [../AGENTS.md](../AGENTS.md).

# AGENTS.md — `src/content/`

Markdown content collections defined in `src/content.config.ts` and editable via `.pages.yml` (Pages CMS).

> **CRITICAL EXCLUSION**: Do **NOT** create `AGENTS.md` (or any non-entry `.md` file) inside `events/`, `legal/`, `news/`, `programs/`, or `values/`. `src/content.config.ts` loads `pattern: '*.md'` in every subfolder with strict Zod schemas, and `.pages.yml` maps those folders as CMS collections.

## Collections Reference

| Folder | Required Frontmatter | Optional Frontmatter | Ordering / Lookup | Pages CMS Pattern |
| --- | --- | --- | --- | --- |
| `programs/` | `title`, `order` (num), `tagline`, `audience`, `howItWorks`, `outcomes` (`string[]`), `howToParticipate` | `schedule`, `featured` (`true`), `video*`, `image`, `imageAlt` | Sorted `order` asc on `/` and `/programs` | `{primary}.md` |
| `events/` | `title`, `date` (`YYYY-MM-DD`), `displayDate`, `status` (`upcoming` \| `past`), `location` | `featured` (`false`), `partner`, `impactSummary`, `volunteerInfo`, `video*`, `image`, `imageAlt` | Flagship by ID; upcoming `date` asc; past `date` desc | `{primary}.md` |
| `values/` | `title`, `order` (num), `statement` | `video*`, `image`, `imageAlt` | Sorted `order` asc on `/` and `/values` | `{primary}.md` |
| `news/` | `title`, `date` (`YYYY-MM-DD`), `author`, `category`, `summary` | `youtubeUrl`, `youtubeTitle`, `youtubeAuthor`, `image`, `imageAlt`, `featured` (`false`) | Sorted `date` desc on `/news`; `newsPosts[0]` on `/` | `{year}-{month}-{day}-{primary}.md` |
| `legal/` | `title`, `lastUpdated` (`YYYY-MM-DD`), `summary` | — | `getEntry('legal', 'privacy')` on `/privacy` | Fixed file `privacy.md` |

*`video*` optional fields on `programs`, `events`, and `values`: `video`, `videoPoster`, `videoWidth`, `videoHeight`, `videoOrientation` (`'portrait' | 'landscape'`), `videoCredit`, `videoTranscriptSummary`.*

## Code-Coupled Invariants & Gotchas

- **Hardcoded entry IDs**:
  - `legal/privacy.md` (`id: 'privacy'`) is required by `src/pages/privacy.astro` (throws if missing).
  - `events/annual-thanksgiving-event.md` (`id: 'annual-thanksgiving-event'`) is explicitly selected as the flagship hero event in `src/pages/events.astro` and excluded from `pastEvents`.
- **Filenames are public URLs / anchors**:
  - `programs/*.md` and `values/*.md` filenames become `entry.id` used in `/programs#<id>` and `/values#<id>` links from `src/pages/index.astro`.
  - `news/*.md` filenames become `/news/<id>` slugs (`breadth-of-view-youtube.md` predates the `{year}-{month}-{day}-{primary}.md` CMS pattern).
- **Currently unused schema fields**:
  - `featured` on `programs`, `events`, and `news` is validated by Zod and editable in Pages CMS, but is **not** used to filter lists in `index.astro` or `events.astro`.
  - `image` and `imageAlt` on `programs`, `events`, `values`, and `news` are validated and CMS-editable, but not currently rendered by page templates.
- **Paths in Markdown**: Store frontmatter media paths root-relative without base prefix (e.g., `/media/videos/value-love.mp4`). Root-relative links in Markdown bodies (e.g., `[Contact page](/contact)` in `privacy.md`) are automatically prefixed at build time by `rehypePrefixBase` in `astro.config.mjs`.
- **Dual-sync rule**: Any schema change in `src/content.config.ts` MUST be mirrored in `.pages.yml`, then verified with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.
