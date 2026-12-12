# OIS Centralized Hub — v1.0

Split build of the hub. Generated from the single-file `ois-centralized-hub.html`.

## Layout

Keep the folder structure intact when hosting — all asset paths are relative:

```
ois_centralized_hub/
├── index.html
├── css/   (6 files)
└── js/    (7 files)
```

> **Trailing slash matters.** Linking to `.../index.html` or to the folder with a
> trailing slash (`.../`) both work. Linking to the folder without a trailing
> slash or filename will break the asset paths, because the browser treats the
> last segment as a file and looks for `css/` one level too high.

To rename `index.html`, just rename the file — nothing references it by name.

## V2 preview (work in progress)

The live hub at the site root is **V1**. Version 2 is being built separately at
`/v2/` (`v2/index.html`) and is not linked from V1.

- `v2/index.html` — the V2 page. It reuses V1's shared `../css/01–06` and
  `../js/01–05` files.
- `v2/wcag-banner.js` — V2's own copy of `js/06-wcag-banner.js` (WCAG banner
  code templates), with fixes from the latest banner generator.
- `v2/app.js` — V2's own copy of `js/07-app.js` (tool registry, router and the
  email templates). V2-only tool changes go here so the live V1 hub is unaffected.
  A fix to a tool in `js/07-app.js` must be copied here too until V2 replaces V1.
- `v2/mockup-builder.html` + `v2/mockup-builder-core.js` — the native **Mockup
  builder** (CCM EasyView). The hub tool (`#tool=mockup-builder`) builds the
  links and "Load consent manager" opens `mockup-builder.html`, the full-page,
  shareable EasyView that
  loads the client's CCM notice script. Link parameters match the original
  OIS tool (`domain`, `country`, `language`, `behavior`, `banner`,
  `additional_params`, `execute=1`, `hidesettings=1`).
- `v2/v2-theme.css` — the V2 design: TrustArc brand palette only (Navy `#000579`,
  Blue `#3699F1`, White, Deep Blue `#000239`, Medium Gray `#DEE6E9`, Light Gray
  `#EEF2F4`, Light Blue `#C3E0FB`, Purple `#3D1B9F`, Pink `#E11A77`), with Pink
  reserved for the main action button.
- `v2-design/` — the original clickable mockup and screenshots.

Because V2 shares V1's other JS and CSS files, a change to those shared files
shows up in both versions. To launch V2, move its markup and stylesheet into the root page.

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

### JS — plain `<script src>`, no modules

| File | Contents |
|---|---|
| `js/01-boot.js` | Boot sequence animation (loaded right after the boot markup) |
| `js/02-tips-pages.js` | `TNT_PAGES` data + `window.toggleVisibility` |
| `js/03-backfill-tool.js` | `mountBackfillTool()` |
| `js/04-mockup-generator.js` | `mountMockupTool()` |
| `js/05-legacy-banner.js` | Legacy banner template functions |
| `js/06-wcag-banner.js` | WCAG banner template functions |
| `js/07-app.js` | Icon set, tool registry, router, all `TOOL_MODULES`, start-up |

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

The numeric filename prefixes exist to make the required order obvious.

## External dependencies

Loaded from CDN in `index.html` — the page needs network access for these:

- Google Fonts — Plus Jakarta Sans, Geist Mono, Instrument Serif (V2 preview also loads Nunito Sans)
- SortableJS 1.15.2 (drag-to-reorder on the home cards)

## Editing

This folder is now the thing you deploy. The original single-file
`ois-centralized-hub.html` in the parent directory is a snapshot from before the
split — if you edit it, changes will **not** appear here, and vice versa. Pick
one as canonical (recommended: this folder) to avoid drift.
