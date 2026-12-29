# Stills

This folder contains the preserved original promotional film stills used by the presentation, plus `sources.json` (the machine-readable provenance register) and this note.

## Contents

- **11 authentic promotional stills across all ten films.** Two stills are included for *Dreams*: one for its chapter and one for “The Quiet Surprise” reflection card.
- Originals are grouped by film in `assets/stills/original/<film-slug>/`.
- Optimized local production images are in `public/images/films/<film-slug>/`, resized inside 1920 × 1080 without enlargement or cropping.
- Full source URLs, publisher/rightsholder notes, dimensions, download date and permission status are in **`ASSET_SOURCES.md`** and **`assets/stills/sources.json`**.

All of these are copyrighted promotional images archived for a private educational classroom presentation. No open license is claimed. Rights remain with the respective rightsholders; do not redistribute the original image collection or describe it as unrestricted stock.

## Acquisition and verification

Run:

```bash
node scripts/fetch-stills.mjs
```

The script is resumable. It reuses existing originals, downloads only missing files with a 60-second timeout, validates dimensions, writes the optimized WebPs, and regenerates `sources.json` and `ASSET_SOURCES.md`.

The selected images were also visually reviewed before being placed. Poster art, interview thumbnails, behind-the-scenes portraits and unattributed reposts were not substituted for film stills. The deck’s `FilmStill` component uses meaningful alt text and falls back to the film’s official poster if a still path is missing or fails to decode, so no empty image container is shown.
