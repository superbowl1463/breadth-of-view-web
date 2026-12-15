<p align="center">
  <img src="public/media/images/breadth-of-view-logo.png" alt="Breadth of View Inc. logo" width="96" />
</p>

# Breadth of View Web

Welcome to the website repository for **Breadth of View Inc.**, an Indianapolis, IN 501(c)(3) nonprofit dedicated to empowering youth through arts, mentorship, wellness, and professional development.

- **Staging Preview:** <https://superbowl1463.github.io/breadth-of-view-web/>
- **Target Domain:** `breadthofview.net`
- **Contact:** [info@breadthofview.net](mailto:info@breadthofview.net)
- **Instagram:** [@breadthofview_](https://www.instagram.com/breadthofview_/)

---

## Highlights & Tech Stack

This site is designed to be fast for visitors, accessible to everyone, and easy for nonprofit staff and volunteers to maintain:

- **Astro 5 & Strict TypeScript:** Built with [Astro](https://astro.build/) (`astro@^5.16.0`) and `astro/tsconfigs/strict`, generating a fast static site with zero heavy client-side JS frameworks.
- **No-Code Editing with Pages CMS:** Configured via [`.pages.yml`](.pages.yml) so team members can update programs, events, news, site copy, and media right in the browser.
- **Zero-Backend Architecture:** Donations (PayPal/Venmo), newsletter signups (Mailchimp), and the contact form (Formspree) are configured in [`src/data/site.json`](src/data/site.json) and fall back gracefully to email and contact guidance when unconfigured.
- **Accessibility & Performance First:** Semantic HTML landmarks, WCAG-compliant contrast across light and dark sections, 48px touch targets, keyboard-navigable widgets, `prefers-reduced-motion` and `forced-colors` support, self-hosted fonts (`Fraunces` and `Plus Jakarta Sans` via Fontsource), and vanilla CSS organized with Cascade Layers.

---

## Site Pages

| Route | Description |
| --- | --- |
| `/` | **Home** — Hero, mission & vision, impact stats, featured programs, flagship event highlight, core values preview, latest news, and newsletter signup |
| `/programs` | **Programs** — Youth & community programs (e.g., Story Time, Mentor Program & Cardio Games, Community Garden & Wellness) |
| `/events` | **Events** — Flagship Annual Thanksgiving Event, upcoming events, and past events archive |
| `/values` | **Values** — Core values (*Love*, *Peace*, *Justice*, *Truth*, *Freedom*) with statements and videos |
| `/fundraising` | **Fundraising** — Interactive donation widget (One-Time / Monthly / Yearly), impact tiers, and sponsorship information |
| `/news` & `/news/<slug>` | **News** — Community updates, announcements, and embedded videos |
| `/contact` | **Contact** — Contact form, organization details, and volunteer opportunities |
| `/privacy` | **Privacy Policy** — Legal privacy policy sourced from [`src/content/legal/privacy.md`](src/content/legal/privacy.md) |

---

## Editing Content Without Code (Pages CMS)

You don't need to know HTML, Markdown, or Git to keep the site up to date. Connect this repository in [Pages CMS](https://pagescms.org/) (already configured via [`.pages.yml`](.pages.yml)) to edit text, upload media, and publish updates directly from your browser. Saving changes in Pages CMS commits to `main`, which automatically triggers a fresh build and deploy.

| Pages CMS Section | Source in Repo |
| --- | --- |
| **Programs** | [`src/content/programs/`](src/content/programs/) |
| **Events** | [`src/content/events/`](src/content/events/) |
| **Values** | [`src/content/values/`](src/content/values/) |
| **Recent News** | [`src/content/news/`](src/content/news/) |
| **Site Settings & Contact Info** | [`src/data/site.json`](src/data/site.json) |
| **Home Page Copy** | [`src/data/home.json`](src/data/home.json) |
| **Page Headers & Copy** | [`src/data/pages.json`](src/data/pages.json) |
| **Privacy Policy** | [`src/content/legal/privacy.md`](src/content/legal/privacy.md) |
| **Images & Videos** | [`public/media/images/`](public/media/images/) & [`public/media/videos/`](public/media/videos/) |

### Good to Know for Editors

- **Keep key filenames intact:** [`src/content/legal/privacy.md`](src/content/legal/privacy.md) and [`src/content/events/annual-thanksgiving-event.md`](src/content/events/annual-thanksgiving-event.md) are referenced directly by page templates, so don't rename or delete them.
- **Media naming:** Use lowercase, hyphenated filenames for uploaded images and videos, and match poster image names to their video (for example, `story-time-program.mp4` and `story-time-program.jpg`).
- **Internal links & media paths:** Write root-relative paths starting with `/` (such as `/programs` or `/media/videos/story-time-program.mp4`). Do **not** include `/breadth-of-view-web`—the build adds the base path automatically when needed.

---

## Getting Started (Local Development)

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended, e.g., Node 20+) and `npm`

### Quickstart

```bash
git clone https://github.com/superbowl1463/breadth-of-view-web.git
cd breadth-of-view-web
npm install
npm run dev
```

During GitHub Pages staging, the local dev server serves the site under the configured base path (`/breadth-of-view-web/`).

### Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Astro development server |
| `npm run check` | Sync content collections and run `astro check` (TypeScript + Zod schema validation) |
| `npm run build` | Build the production static site into `dist/` |
| `npm run preview` | Preview the built `dist/` site locally |

> **Tip:** In restricted or sandboxed environments where `~/.config/astro` is not writable, prefix check or build commands with `ASTRO_TELEMETRY_DISABLED=1`:
> ```bash
> ASTRO_TELEMETRY_DISABLED=1 npm run check
> ```

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD workflow
├── .pages.yml                     # Pages CMS configuration
├── astro.config.mjs               # Astro config (site, base, rehypePrefixBase)
├── public/                        # Static pass-through assets
│   ├── CNAME                      # Custom domain (breadthofview.net)
│   ├── robots.txt                 # Crawler rules
│   ├── favicon.svg                # Site emblem
│   └── media/
│       ├── images/                # Logo & video posters
│       └── videos/                # Self-hosted MP4 videos
└── src/
    ├── components/                # 7 pure Astro UI components
    ├── content/                   # Markdown collections (programs, events, values, news, legal)
    ├── content.config.ts          # Zod content collection schemas
    ├── data/                      # CMS-managed JSON (site.json, home.json, pages.json)
    ├── layouts/                   # BaseLayout.astro HTML shell & SEO/OG tags
    ├── pages/                     # File-based Astro routes
    ├── styles/                    # global.css (Cascade Layers & design tokens)
    └── utils/                     # paths.ts (withBase helper)
```

For deeper architectural notes, component details, and project invariants (for developers and AI coding assistants alike), see [`AGENTS.md`](AGENTS.md) and the nested `AGENTS.md` files throughout the repo.

---

## Configuration & Go-Live Checklist

### 1. Organization Details & Integrations ([`src/data/site.json`](src/data/site.json))

- Fill in the `[UPDATE: ...]` placeholders for `ein`, `phone`, and `mailingAddress`.
- Add external service URLs as they become ready:
  - `donations.paypalUrl` and `donations.venmoUrl`
  - `newsletter.mailchimpActionUrl`
  - `contactForm.endpointUrl`
  - `social.facebookUrl` and `social.xUrl`
- Leaving any integration URL empty is completely safe: forms and donation buttons display friendly fallback messages with contact info, and empty social links are automatically hidden from the footer.

### 2. Switching from GitHub Pages Staging to `breadthofview.net`

[`public/CNAME`](public/CNAME), [`src/data/site.json`](src/data/site.json), and [`public/robots.txt`](public/robots.txt) already reference `breadthofview.net`. When DNS and GitHub Pages custom domain settings are ready:

1. Update [`astro.config.mjs`](astro.config.mjs) to set `site: 'https://breadthofview.net'` and `base = '/'`.
2. Note that `public/robots.txt` references `https://breadthofview.net/sitemap-index.xml`, so install and configure `@astrojs/sitemap` if you want a generated sitemap at go-live.

---

## Development Conventions

- **Base-path links:** In `.astro` components and pages, always wrap internal links and asset paths with `withBase()` from [`src/utils/paths.ts`](src/utils/paths.ts). Links and media inside Markdown bodies are prefixed automatically at build time by `rehypePrefixBase()` in [`astro.config.mjs`](astro.config.mjs).
- **Keep schemas in sync:** Whenever you change a content collection schema in [`src/content.config.ts`](src/content.config.ts) or keys in [`src/data/*.json`](src/data/), mirror the change in [`.pages.yml`](.pages.yml) so Pages CMS stays aligned.
- **Run `npm run check` before pushing:** The GitHub Actions workflow runs `astro build` (via `withastro/action@v6`), which does not run `astro check`. Running `npm run check` locally catches TypeScript and content-schema issues before they reach `main`.
- **Commit messages:** Follow [Conventional Commits](https://www.conventionalcommits.org/) (e.g., `feat(...)`, `fix(...)`, `refactor(...)`, `docs(...)`).

---

## Deployment

Deployment is automated with GitHub Actions in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Every push to `main` (or a manual trigger via **Actions → Deploy to GitHub Pages**) installs dependencies, builds the Astro site, and publishes `dist/` to GitHub Pages.

---

## Contributing & Contact

Bug reports, accessibility improvements, content updates, and pull requests are warmly welcome!

If you'd like to get in touch with **Breadth of View Inc.** about youth programs, volunteering, sponsorships, or community partnerships:

- **Email:** [info@breadthofview.net](mailto:info@breadthofview.net)
- **Instagram:** [@breadthofview_](https://www.instagram.com/breadthofview_/)
