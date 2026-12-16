# OIS Centralized Hub — V2

Split build of the hub. Generated from the single-file `ois-centralized-hub.html`.

## Layout

Keep the folder structure intact when hosting — all asset paths are relative:

```
ois_centralized_hub/
├── index.html
├── mockup-builder.html
├── css/   (7 files)
└── js/    (11 files)
```

> **Trailing slash matters.** Linking to `.../index.html` or to the folder with a
> trailing slash (`.../`) both work. Linking to the folder without a trailing
> slash or filename will break the asset paths, because the browser treats the
> last segment as a file and looks for `css/` one level too high.

To rename `index.html`, just rename the file — nothing references it by name.

## Versions

- **V2 (live)** — the site root (`index.html`). TrustArc brand design, the
  updated email templates and banner generator, and the native Mockup builder.
- **V1 (backup)** — `/v1/` is a self-contained copy of V1 (its own `v1/css/`
  and `v1/js/`), kept as a backup and not linked from the hub. The last V1
  commit on `main` is `95d4be5`.
- `/v2/` — redirects only. Old `/v2/` links (including `#tool=…`) and shared
  `/v2/mockup-builder.html?…` EasyView links forward to the root.
- `v2-design/` — the original clickable V2 mockup and screenshots.
- `trustarc-customer/` — customer-facing TrustArc pages hosted on this site
  (not linked from the hub), e.g. `industrybenchmark.html` (Ads Compliance
  Manager Industry Benchmark). Migrated as-is; only `http://` links were
  switched to `https://`.

V2-specific files:

- `css/07-v2-theme.css` — the V2 design: TrustArc brand palette only (Navy
  `#000579`, Blue `#3699F1`, White, Deep Blue `#000239`, Medium Gray `#DEE6E9`,
  Light Gray `#EEF2F4`, Light Blue `#C3E0FB`, Purple `#3D1B9F`, Pink `#E11A77`),
  with Pink reserved for the main action button.
- `mockup-builder.html` + `js/08-mockup-builder-core.js` — the native **Mockup
  builder** (CCM EasyView). The hub tool (`#tool=mockup-builder`) builds the
  links, and "Load consent manager" opens `mockup-builder.html`, the full-page,
  shareable EasyView that loads the client's CCM notice script. Link
  parameters match the original OIS tool (`domain`, `country`, `language`,
  `behavior`, `banner`, `additional_params`, `execute=1`, `hidesettings=1`).

## Structure

### CSS — loaded in `<head>`, in this order

| File | Contents |
|---|---|
| `css/01-tokens.css` | Design tokens: `:root`, light + dark themes, type/radius/motion scales |
| `css/02-app.css` | Reset, layout, shell, sidebar, topbar, cards, forms, unified button tiers |
| `css/03-boot.css` | Boot / splash screen |
| `css/04-banner-generator.css` | Banner Generator host styles (was `<style id="bf-styles">`) |
| `css/05-tips-tricks.css` | Tips & Tricks host styles (was `<style id="tnt-styles">`) |
| `css/06-tips-overrides.css` | Tips & Tricks font/theme overrides |
| `css/07-v2-theme.css` | V2 design (TrustArc brand palette); overrides 01–06 |

### JS — plain `<script src>`, no modules

| File | Contents |
|---|---|
| `js/01-boot.js` | Boot sequence animation (loaded right after the boot markup) |
| `js/03-backfill-tool.js` | `mountBackfillTool()` |
| `js/04-mockup-generator.js` | `mountMockupTool()` |
| `js/05-legacy-banner.js` | Legacy banner code + verbiage (`legacyDefaultBannerCon`, `legacyStateBannerCon`) |
| `js/06-wcag-banner.js` | WCAG banner code + **verbiage** (`defaultBannerCon`, `stateBannerCon`) |
| `js/08-mockup-builder-core.js` | Mockup builder languages, link builder, CCM script URL (`window.MockupBuilder`) |
| `js/07-app.js` | Icon set, tool registry (hub cards and sidebar), router, web-tool `TOOL_MODULES` |
| `js/09-email-templates.js` | **Email templates** (IT Helpdesk, Platform Support, For Quality Check) and the team/QA lists — edit templates here |
| `js/10-banner-generator.js` | **Banner Generator forms** (WCAG + Legacy fields, preview, switcher page). Banner code/verbiage is in `05`/`06` |
| `js/11-tips-pages.js` | **Tips and Tricks**: the page (tabs, overlay) and the six sections' content (`TNT_PAGES`) |
| `js/99-start.js` | Start-up: renders the hub (must load last; new files go before it) |

## ⚠️ Load order is significant

**Do not reorder the `<link>` or `<script>` tags in `index.html`, and do not add
`type="module"`.**

- **CSS** — several rules rely on *source order* rather than specificity
  (notably the unified button tiers in `02-app.css`). Reordering the stylesheets
  will change which rules win.
- **JS** — these files share globals (`TNT_PAGES`, `mountMockupTool`,
  `defaultBannerCon`, …) and are **not** ES modules. They rely on classic
  scripts executing top-to-bottom in document order. Adding `type="module"`
  would scope every global and defer execution, breaking `07-app.js`.
- `09-email-templates.js` must load **after** `07-app.js` (it registers into
  `TOOL_MODULES`), as must `10-banner-generator.js` and `11-tips-pages.js`, and
  `99-start.js` must load **last** (it renders the hub).

The numeric filename prefixes exist to make the required order obvious.

## External dependencies

Loaded from CDN in `index.html` — the page needs network access for these:

- Google Fonts — Nunito Sans, Plus Jakarta Sans, Geist Mono (the V1 backup uses Instrument Serif)
- SortableJS 1.15.2 (drag-to-reorder on the home cards)

## Editing

This folder is now the thing you deploy. The original single-file
`ois-centralized-hub.html` in the parent directory is a snapshot from before the
split — if you edit it, changes will **not** appear here, and vice versa. Pick
one as canonical (recommended: this folder) to avoid drift.
