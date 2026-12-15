> Inherits rules from [../AGENTS.md](../AGENTS.md).

# AGENTS.md — `src/data/`

Structured JSON configuration and page copy imported statically by Astro pages and components, and exposed as fixed single-file editors (`operations: false`) in `.pages.yml`.

## Files

- **`site.json`** (Pages CMS: `site_settings`)
  - Organization identity (`organizationName`, `shortName`, `domain`, `nonprofitStatus`, `location`, `president`, `tagline`, `ein`, `contactEmail`, `phone`, `mailingAddress`).
  - `social` (`instagramHandle`, `instagramUrl`, `facebookUrl`, `xUrl`, `youtubeUrl`), `donations` (`headline`, `subheadline`, `paypalUrl`, `venmoUrl`, `taxDeductibleNote`, `presetAmounts`, `defaultCustomPlaceholder`), `newsletter` (`heading`, `description`, `buttonLabel`, `mailchimpActionUrl`), and `contactForm` (`endpointUrl`, `responseTimeNote`).
  - Consumed by `BaseLayout`, `SiteHeader`, `SiteFooter`, `ContactForm`, `DonationWidget`, `NewsletterForm`, `index.astro`, `contact.astro`, and `privacy.astro`.

- **`home.json`** (Pages CMS: `home_page`)
  - Copy and CTA routes for every section of `src/pages/index.astro`: `hero`, `introduction`, `mission`, `vision`, `impact.stats`, `featuredPrograms`, `eventsHighlight`, `valuesPreview`, and `recentNews`.

- **`pages.json`** (Pages CMS: `page_headers`)
  - `seoTitle`, `seoDescription`, `eyebrow`, `heading`, and `intro` for `programs`, `events`, `fundraising` (plus `impactHeading`, `impactTiers`, `sponsorshipHeading`, `sponsorshipBody`), `values`, `contact` (plus `volunteerHeading`, `volunteerItems`), and `news`.

## Current Placeholders & Unconfigured Integrations (`site.json`)

- **Placeholder strings**: `ein` (`[UPDATE: IRS EIN XX-XXXXXXX]`), `phone` (`[UPDATE: (317) 000-0000]`), `mailingAddress` (`[UPDATE: Mailing Address, Indianapolis, IN 462XX]`).
- **Empty integration URLs**:
  - `social.facebookUrl`, `social.xUrl` — automatically omitted by `SiteFooter.astro`.
  - `donations.paypalUrl`, `donations.venmoUrl`, `newsletter.mailchimpActionUrl`, `contactForm.endpointUrl` — trigger graceful email/contact fallback banners in their respective components.

## Invariants

- Store internal routes in JSON (e.g., `home.json` `primaryCtaHref`, `secondaryCtaHref`) as root-relative paths (`/programs`, `/fundraising`); consumers apply `withBase()`.
- TypeScript infers types directly from JSON imports. Adding, renaming, or removing keys requires updating all consumers, mirroring the schema in `.pages.yml`, and running `ASTRO_TELEMETRY_DISABLED=1 npm run check`.
