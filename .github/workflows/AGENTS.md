> Inherits rules from [../AGENTS.md](../AGENTS.md).

# AGENTS.md — `.github/workflows/`

GitHub Actions workflow definitions. GitHub Actions only parses `.yml`/`.yaml` files in this directory; this `AGENTS.md` is ignored by Actions.

## `deploy.yml` ("Deploy to GitHub Pages")

- **Triggers**: `push` to `main` and manual `workflow_dispatch`.
- **Permissions**: `contents: read`, `pages: write`, `id-token: write`.
- **Concurrency**: `group: pages`, `cancel-in-progress: false` (never cancels an active deployment mid-flight).
- **Jobs** (`ubuntu-latest`):
  1. `build`: `actions/checkout@v7` → `withastro/action@v6` (installs npm deps, runs `astro build`, uploads Pages artifact).
  2. `deploy` (needs `build`): `actions/deploy-pages@v5` targeting environment `github-pages`.

## Pitfalls & Notes

- **CI does not run `astro check`**: `withastro/action@v6` runs `astro build` without `npm run check`. Always run `ASTRO_TELEMETRY_DISABLED=1 npm run check` locally before pushing to `main` to catch TypeScript or Zod content-schema errors.
- **Custom domain vs. subpath**: `public/CNAME` is deployed into `dist/CNAME`. Coordinate DNS/GitHub Pages custom domain activation with `site` and `base` in `astro.config.mjs` before going live.
