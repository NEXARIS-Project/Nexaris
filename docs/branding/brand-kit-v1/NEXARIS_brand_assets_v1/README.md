# NEXARIS — Brand assets v1

This package was prepared from the recovered source artwork **Logo minimalista NEXARIS en blanco.png** (PNG, 1254×1254). The repository and Codex working tree were not modified.

## Rules and source fidelity

- Official name: NEXARIS.
- Exact slogan: **WE ARE NEXT.**
- Strict monochrome: black, white and neutral grays only.
- The original icon, NEXARIS lettering, registered mark and slogan were extracted from source pixels. They were not redrawn, retyped or approximated.
- Transparent and horizontal lockups are raster derivatives composed from exact crops of the original art. They are not vector masters.
- Only `icons/services/*.svg` are original vector UI pictograms; they are not alternative logos.
- The editable vector master is still not supplied. Do not describe the PNG derivatives as vector artwork.

## Recommended usage

| Context | Recommended file |
|---|---|
| Website header on a light surface | `logos/lockups/nexaris-horizontal-black-1400w.png` |
| Website header/footer on a dark surface | `logos/lockups/nexaris-horizontal-white-1400w.png` |
| Formal/stacked presentation | `logos/lockups/nexaris-stacked-black-900w.png` |
| Social profile image | `logos/avatar/nexaris-avatar-1080.png` |
| Browser favicon | `icons/brand/favicon.ico` |
| PWA/app icon | `icons/brand/nexaris-app-icon-dark-512.png` |
| Standalone symbol on light background | `icons/brand/nexaris-mark-black-512.png` |
| Standalone symbol on dark background | `icons/brand/nexaris-mark-white-512.png` |
| Service/feature pictograms | `icons/services/*.svg` |

## Important integration note

The current app uses the square avatar asset in the header, hero and footer. Use the horizontal transparent lockup in the header and footer instead of applying CSS `filter: invert(1)` to the full black avatar. Reserve the full circular avatar for social profiles and square brand placements. Do not use the old provisional `mark.svg`, `wordmark.svg` or `app/icon.svg` reconstructions as official logos.

## Contents

- `source/`: unchanged source reference.
- `logos/avatar/`: profile/avatar sizes and WebP variants.
- `logos/transparent/`: exact-crop symbol and wordmark derivatives on transparency.
- `logos/lockups/`: horizontal and stacked black/white PNG lockups at multiple widths.
- `icons/brand/`: monogram raster exports, app/PWA tile exports, multi-size favicon.
- `icons/services/`: monochrome service/UI SVG pictograms.
- `social/`: reserved for additional social compositions.
- `preview/`: visual contact sheet.

All logo artwork is raster PNG/WebP. No claim of vector editability is made.
