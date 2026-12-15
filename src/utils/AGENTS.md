> Inherits rules from [../AGENTS.md](../AGENTS.md).

# AGENTS.md — `src/utils/`

Pure, side-effect-free TypeScript utilities shared across Astro layouts, pages, and components.

## `paths.ts`

Exports `withBase(path: string): string`:
- Returns falsy `path` values unchanged.
- Leaves external/special URLs unchanged (`/^(https?:\/\/|mailto:|tel:|#|\/\/)/i`).
- Reads `import.meta.env.BASE_URL`, strips trailing slashes, normalizes a leading `/`, and is **idempotent** (will not double-prefix paths already equal to or starting with `base`).
- Maps `'/'` to `${base}/` (or `'/'` when deployed at domain root).

## Coupling & Guidelines

- **Sync with `astro.config.mjs`**: `rehypePrefixBase()` in `astro.config.mjs` duplicates this prefixing logic for rendered Markdown `href`/`src`/`poster` attributes (since `astro.config.mjs` cannot read `import.meta.env.BASE_URL`). Keep both implementations aligned if base-path rules change.
- Keep utilities here pure and SSR-safe (no `window`/`document` access unless explicitly browser-only and documented).
