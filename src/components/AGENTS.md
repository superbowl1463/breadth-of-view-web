> Inherits rules from [../AGENTS.md](../AGENTS.md).

# AGENTS.md — `src/components/`

7 pure `.astro` components with scoped `<style>` blocks and lightweight vanilla TypeScript `<script>` blocks (no React/Vue/Svelte islands).

## Component Inventory

- **`SiteHeader.astro`** — Props: `{ currentPath: string }`.
  - Sticky header with org logo and 6 primary nav links (`Home`, `Programs`, `Events`, `Values`, `Fundraising`, `Contact`; `News` and `Privacy` are intentionally only in `SiteFooter`).
  - Uses CSS Anchor Positioning (`anchor-name: --menu-button`) + native `popover="auto"` (lazy-loads `@oddbird/popover-polyfill` if unsupported) + `ResizeObserver` toggling `.is-wide` whenever `inner.scrollWidth <= inner.clientWidth`.
  - `isCurrent()` strips trailing slashes and highlights nested paths (e.g., `/news/...`).

- **`SiteFooter.astro`** — No props.
  - Reads `site.json`; computes copyright `year` at build time (`new Date().getFullYear()`).
  - Filters `socialLinks` to entries with non-empty URLs; renders full route navigation (including `/news` and `/privacy`) and a `/fundraising` CTA.

- **`ContactForm.astro`** — No props.
  - Reads `site.contactForm.endpointUrl`, `responseTimeNote`, and `contactEmail`.
  - Custom `novalidate` validation on `blur`, `input`, and `submit` (`aria-invalid`, `aria-describedby`, `[data-visible]`), `_gotcha` honeypot (Formspree convention), and async `fetch` POST (`FormData` + `Accept: application/json`).
  - If `endpointUrl` is empty or the request fails, shows an accessible `status-banner` with a `mailto:` fallback.

- **`DonationWidget.astro`** — No props.
  - Reads `site.donations.*`, `contactEmail`, and `withBase('/contact')`.
  - ARIA `tablist` (`One-Time`, `Monthly`, `Yearly`) with roving `tabindex` and `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation, preset amount buttons (`site.donations.presetAmounts`, default hardcoded `50`), and synced custom decimal input.
  - Provider buttons (`PayPal`, `Venmo`) open `paypalUrl`/`venmoUrl` in a new tab with `?amount=XX.XX` only when the configured URL starts with `https://`; otherwise they display a `status-banner` fallback.
  - **Gotcha**: `selectedFrequency` is displayed in the UI and fallback banner, but is **not** appended to checkout URL query parameters yet.

- **`NewsletterForm.astro`** — No props.
  - Reads `site.newsletter.*` and `contactEmail`. Uses Mailchimp-compatible `EMAIL` input and `b_honeypot`.
  - If `mailchimpActionUrl` is empty, prevents submission and shows an email fallback banner; if configured, validates and allows native HTML `POST` submission.

- **`VideoPlayer.astro`** — Props: `{ src, poster?, width=1280, height=720, orientation='landscape', title, credit?, transcriptSummary? }`.
  - Applies `withBase()` to `src` and `poster`. Renders `<video controls playsinline preload="metadata">`, clamps portrait videos (`data-orientation="portrait"` → `max-inline-size: 22rem`), provides an MP4 download fallback, and renders an optional collapsible `<details>` video description.

- **`YouTubeEmbed.astro`** — Props: `{ url, title, author? }`.
  - Extracts video ID from `youtu.be/<id>`, `?v=<id>`, or `/embed/<id>` and embeds via privacy-enhanced `https://www.youtube-nocookie.com/embed/<id>` (`loading="lazy"`, 16:9 container) with an external YouTube link. Does not parse `/shorts/` URLs.

## Pitfalls & Invariants

- **Singleton assumption**: `SiteHeader`, `ContactForm`, `DonationWidget`, and `NewsletterForm` query `document.querySelector('[data-...]')` and use hardcoded HTML `id` attributes. Never render two instances of any of these on the same page.
- **Status banner `innerHTML`**: `ContactForm`, `DonationWidget`, and `NewsletterForm` write `statusBanner.innerHTML` using `site.json` config and formatted numbers. Never interpolate raw user-supplied strings into `innerHTML`.
