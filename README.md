# A Year in Frames — 2026

A local-first, full-screen cinematic presentation for a university Special Occasion Speech: **A Year in Frames — Ten Films, One Personal History**. The finished deck contains 12 slides, all ten supplied personal impressions, both completed reflection cards, 11 official promotional film stills, local background music and subtle transition sound effects, and a complete 648-word spoken script (`speech.md`).

The ranking is preserved exactly: **01 Chinas · 02 Burning · 03 Disclosure Day · 04 Possible Love · 05 The Animal Kingdom · 06 Dreams · 07 Dancer in the Dark · 08 The Big Blue · 09 Ben-Hur · 10 Buddy**. The presentation is a personal retrospective, not an objective verdict on cinematic greatness.

The web deck is the deliverable. No PPTX or PDF export was produced.

---

## Quick start

Requirements: Node.js 22+ (built and tested on v22.15.0) and npm.

```bash
npm install
npm run dev        # Vite dev server
npm run build      # tsc -b && vite build → dist/
npm run preview    # production preview at http://localhost:4173
npm test           # 6 Vitest checks
```

On the machine used for production, `npm` was not on `PATH`; equivalent commands were:

```powershell
node 'D:\node_modules\npm\bin\npm-cli.js' run build
node 'D:\node_modules\npm\bin\npm-cli.js' run preview -- --port 4173 --strictPort
node 'D:\node_modules\npm\bin\npm-cli.js' test
```

Serve `dist/` over local HTTP (for example `npm run preview`). The build uses relative asset paths (`base: './'`), but browsers generally block ES modules on `file://`, so do not double-click `dist/index.html`.

All presentation assets are local. After dependencies are installed and the build is made, the deck can be presented offline.

---

## Presenting

1. Open the production preview at `http://localhost:4173/`.
2. Read `speech.md` and rehearse with the slide sequence.
3. Select **START PRESENTATION**. This starts the optional music and requests fullscreen. If fullscreen is refused by the browser or classroom display policy, the deck continues normally.
4. Use the keyboard or the discreet bottom controls. Refresh always returns to slide 01.

The opening note states **FULLSCREEN · 4–5 MIN · OPTIONAL MUSIC + SFX**. Music starts only after a user gesture; nothing is forced to autoplay on page load.

### Slide map

| # | Slide | Content |
|---:|---|---|
| 01 | Opening | Title and Start Presentation |
| 02 | A small year-end ritual | The private Douban year-end ritual becomes a shared celebration |
| 03 | The ten-film index | All ten posters; click a poster to jump to its chapter |
| 04 | Frames 10 + 09 | *Buddy* and *Ben-Hur* |
| 05 | Frames 08 + 07 | *The Big Blue* and *Dancer in the Dark* |
| 06 | Frames 06 + 05 | *Dreams* and *The Animal Kingdom* |
| 07 | Frames 04 + 03 | *Possible Love* and *Disclosure Day* |
| 08 | Frames 02 + 01 | *Burning* and *Chinas* |
| 09 | The list as a whole | The personal constellation and poster ribbon |
| 10 | What stayed with me | Listen / Empathy anchors, **The Empty Well**, **The Quiet Surprise** |
| 11 | A New Year toast | Closing message and 5-second music fade-out |
| 12 | Film credits | Film metadata, source links, artwork/audio credits |

Chapters remain a countdown: `[10, 9] [8, 7] [6, 5] [4, 3] [2, 1]`. Each film entry combines a large official promotional still, a small uncropped poster, rank/title/metadata and the supplied personal response. Short statements have deliberate negative space; *Burning*, *Dreams* and *Ben-Hur* reveal progressively for reading time.

### Controls

| Input | Action |
|---|---|
| `→` / `Space` / `PageDown` | Next slide (when overview is closed) |
| `←` / `PageUp` | Previous slide |
| `Home` / `End` | First / last slide |
| `Esc` | Open or close the overview |
| `F` | Toggle fullscreen |
| `M` | Toggle background music |
| `S` | Toggle transition sound effects |
| `Tab` / `Shift+Tab` in overview | Move between slide tiles and buttons |
| `Enter` / `Space` on a focused tile | Jump to that slide |

The bottom chrome shows an animated progress bar, slide number and label, previous/next, overview, music, shared volume, SFX and fullscreen. Navigation keys and previous/next buttons do not change slides behind the overview. No presentation state is stored in the URL, and the document does not scroll.

### Overview

The custom overview contains all 12 slides as clickable tiles with miniature previews and numbered captions. At 1920×1080 it is a 4×3 grid with every tile visible; below 1050 px it becomes three columns, and below 680 px two columns with panel scrolling.

- Current slide: oxblood outline. Keyboard focus: brass ring.
- Opening moves focus to the current tile; selecting a tile jumps there and restores deck focus.
- `Esc` closes and restores focus to the previous control.
- While open, the Reveal container is `inert` and `aria-hidden`; audio and fullscreen remain available.

---

## Music and sound effects

All three audio files are bundled locally in `public/audio/`.

| File | Asset | Usage |
|---|---|---|
| `background.mp3` | **Staring at the Night Sky** — Alejandro Magaña (A. M.), Mixkit | One looping instrumental track; starts from Start Presentation or an explicit audio-control gesture |
| `film-advance.mp3` | **Explainer video foley projector hybrid film antique fade pitch bend**, Mixkit | Quiet projector texture only when entering chapters 1–5 |
| `chapter-swell.mp3` | **Cinematic whoosh fast transition**, Mixkit | One restrained cue on the closing toast slide |

### Controls and levels

- **MUSIC OFF / MUSIC ON:** independent music toggle (`M` or the music button). Initial state is MUSIC OFF.
- **SFX OFF / SFX ON:** independent transition-effects toggle (`S` or the SFX button). Initial preference is SFX ON, but no cue plays before audio is started.
- **Shared volume:** the slider controls music and scales SFX. Default is **0.2**. At that level, chapter advance is 0.09 and the closing whoosh is 0.13. In the audio QA, setting the slider to 0.4 produced an advance level of 0.18 as intended.
- **Fades:** music fades in over **2.5 seconds**, fades to zero over **5 seconds** on slide 11, and returns to the selected level over 1.2 seconds when navigating away from that slide.
- If files are removed, the controls degrade gracefully to **NO MUSIC** and/or **NO SFX**. No remote audio is ever requested.

### License and replacement

`public/audio/LICENSE.txt` records track title, artist, original asset URL, source library, exact license, attribution status, download date and restrictions. Mixkit’s official **Stock Music Free License** and **Sound Effects Free License** both explicitly permit educational use. Attribution is included for transparency even though the license text does not state an attribution requirement. Do not redistribute the audio files as standalone stock.

To replace or restore the files, review the sources in `public/audio/LICENSE.txt`, then run:

```bash
node scripts/fetch-audio.mjs
```

The script validates that the responses are actual MP3 files before writing them.

---

## Film data, personal impressions and speech

All film facts and personal writing live in **`src/data/films.ts`**. The supplied ranking, titles, years, directors, countries and runtimes have not been changed. Every film now has its definitive `personalImpression`; there are no empty impression fields and no visible placeholders.

Additional details:

- `personalContext` preserves the full *Disclosure Day* experience separately from its main quotation: the instant two-and-a-half-hour experience, laughing, crying, covering ears, astonishment and silence, followed by listening and understanding without necessarily agreeing.
- `src/data/impressions.ts` only segments the supplied text for presentation. It adds no wording. *Chinas* emphasizes “I am my own gift.”; *The Animal Kingdom* emphasizes “alienation”; *Ben-Hur* keeps its six repeated “a Ben-Hur” passages; *Burning* keeps the greenhouse, empty well and end-of-the-world images.
- Reflection card **The Empty Well** is explicitly a metaphor from the presenter’s response to *Burning*, not a verified literal scene. It pairs the official *Burning* still with an abstract editorial well graphic labelled **METAPHOR · NOT A FILM STILL**.
- Reflection card **The Quiet Surprise** is the editorial synthesis of the supplied *Dreams* response, using the second M-Appeal still.

**`speech.md` is complete and contains no unresolved placeholders.** It begins “Hello everyone,” covers every film in the deck’s countdown order, includes both reflections, and ends with the New Year toast. It is **648 spoken words**, approximately **4:30–4:50** at 135–145 wpm, plus pauses. Delivery notes and the reference clarification are included.

---

## Images and provenance

### Authentic promotional stills

The final deck includes **11 authentic promotional stills across all ten films**:

| Film | Production file | Official source |
|---|---|---|
| Chinas | `public/images/films/chinas/01-cinema-usera.webp` | Latido Films |
| Burning | `public/images/films/burning/01-haemi.webp` | Well Go USA Entertainment |
| Disclosure Day | `public/images/films/disclosure-day/01-daniel-house.webp` | Universal Pictures official movie site |
| Possible Love | `public/images/films/possible-love/01-courtyard.webp` | Korean Film Council (KOFIC) |
| The Animal Kingdom | `public/images/films/animal-kingdom/01-emile-forest.webp` | Torino Film Festival |
| Dreams (chapter) | `public/images/films/dreams/01-conversation.webp` | M-Appeal / Motlys |
| Dreams (reflection) | `public/images/films/dreams/02-three-generations.webp` | M-Appeal / Motlys |
| Dancer in the Dark | `public/images/films/dancer-in-the-dark/01-selma.webp` | Isabella Films |
| The Big Blue | `public/images/films/the-big-blue/01-jacques-joanna.webp` | Gaumont |
| Ben-Hur | `public/images/films/ben-hur/01-chariot.webp` | BFI image archive |
| Buddy | `public/images/films/buddy/01-buddy-and-child.webp` | Mongrel Media / Roadside Attractions |

Originals are preserved in `assets/stills/original/`. Optimized WebPs are resized inside 1920×1080 without enlargement or cropping. `FilmStill` provides descriptive alt text and falls back to the official poster if an asset fails, so an empty image container is never shown.

Full per-image source URLs, publisher/rightsholder notes, dimensions, permission status, download date and restrictions are in **`ASSET_SOURCES.md`** and **`assets/stills/sources.json`**. These are copyrighted promotional images used for a private educational presentation; no open license is claimed. Do not redistribute the original collection.

To reacquire or regenerate:

```bash
node scripts/fetch-stills.mjs
```

The resumable script validates originals, downloads only missing files, optimizes images, and regenerates the register and `ASSET_SOURCES.md`.

### Posters and fonts

- All ten official posters remain in `assets/posters/original/`, with production WebPs and 360px thumbnails in `public/images/posters/`. Their provenance is in `assets/posters/sources.json`; acquisition is reproducible with `node scripts/fetch-posters.mjs`.
- Fonts are self-hosted via Fontsource: **Cormorant Garamond 500**, **Inter 400**, **Inter 600**. No other families or weights are used. SIL Open Font License texts are in `assets/fonts/`.
- No stills are generated by AI, no streaming screenshots, fan art, watermarked previews or unattributed reposts are used, and no image is presented as an authentic still when it is only poster art.

---

## Visual design, motion and accessibility

- Near-black `#101010`, charcoal `#1B1B1B`, ivory `#F0EDE6`, muted grey `#A6A29B`, restrained oxblood `#6F2632`, brass `#B39A6A`.
- Cormorant Garamond for titles and personal passages; Inter for metadata and interface.
- Static 35mm grain, cinematic vignette, contact-sheet index, frame counters, film-strip perforations, editorial rules and chapter labels.
- Reveal crossfades plus GSAP masked still reveals, a one-time slow image settle, staggered title reveals and longer progressive passages for *Burning*, *Dreams* and *Ben-Hur*.
- Posters are never stretched or cropped; stills use intentional cinematic crops with `object-fit: cover`.
- `prefers-reduced-motion` disables Reveal transitions and clears GSAP reveals. Keyboard navigation remains responsive while animations run.
- Posters and stills use Reveal’s `data-src` lazy loading with `viewDistance: 1`; a fresh opening-slide load requests no film images. Overview thumbnails load only when the overview opens.
- Chapter and reflection stills have meaningful alt text. Repeated index/closing thumbnails are decorative because their accessible names come from the surrounding button or container.

---

## Project structure

```text
2026-film-year-review/
├── README.md
├── film-data.md                 # film facts, impressions, still/poster/audio registers
├── speech.md                    # complete 648-word spoken script and delivery notes
├── ASSET_SOURCES.md             # full image and audio source/permission register
├── index.html / package.json / vite.config.ts / tsconfig.json
├── assets/
│   ├── fonts/                   # OFL licence texts and notes
│   ├── posters/
│   │   ├── original/            # 10 untouched poster originals
│   │   └── sources.json
│   └── stills/
│       ├── original/            # 11 reviewed production-still originals
│       ├── sources.json
│       └── README.md
├── public/
│   ├── audio/                   # background music + two SFX + LICENSE.txt
│   └── images/
│       ├── posters/             # poster WebPs and thumbnails
│       └── films/               # optimized film stills, one folder per film
├── scripts/
│   ├── fetch-posters.mjs
│   ├── fetch-stills.mjs
│   └── fetch-audio.mjs
└── src/
    ├── App.tsx                  # Reveal, keyboard, motion, overview orchestration
    ├── main.tsx                 # Reveal CSS, three font weights, global styles
    ├── styles.css               # visual system, chapters, reflection, overview, chrome
    ├── components/
    │   ├── Slides.tsx           # all 12 slides and both completed reflection cards
    │   ├── FilmStill.tsx        # official still with poster fallback
    │   ├── Poster.tsx           # lazy poster with decorative mode/fallback
    │   ├── Overview.tsx         # 12-tile overview
    │   └── Controls.tsx         # progress, navigation, music, SFX, fullscreen
    ├── data/
    │   ├── films.ts             # film metadata and definitive personal writing
    │   ├── impressions.ts       # presentation-only passage segmentation
    │   └── films.test.ts        # 6 tests
    └── hooks/
        └── useBackgroundAudio.ts # gesture-only music/SFX, fades, shared volume
```

---

## Verification performed

- `npm test`: **6/6 tests pass** — ranking/titles, complete local poster and still records, all ten impressions, progressive passage integrity, chapter order and index mapping.
- `npm run build`: TypeScript project build and Vite production build pass.
- **1920×1080 headless Chrome QA (cache disabled):**
  - All 12 slides and overview inspected. No text overflow, clipped text, broken images, empty image containers, console errors or uncaught exceptions.
  - All chapter and reflection images load locally. All 40 overview thumbnails load. The overview shows all 12 tiles without panel scrolling.
  - Verified arrow/Space navigation, Home/End, index poster jump for rank 3 → slide 07, overview tile jump, keyboard blocking while overview is open, Escape focus restoration, and refresh reset to slide 01 with no hash/query.
  - Fresh-load network contains only local document/JS/CSS, three local WOFF2 subsets, inline grain and local audio. **Zero external hosts and zero poster/still requests before navigating.**
- **Audio QA:** all three files reach `readyState = 4`; no playback occurs before Start. Start plays only `background.mp3` and fades it in. Chapter slides play `film-advance.mp3`; closing slide 11 plays `chapter-swell.mp3` and fades music to zero after five seconds. Returning home restores 0.2. Music mute and SFX off work independently. No new cue plays while SFX is off. Shared volume scaling is verified at 0.4 → SFX 0.18.
- **Content audit:** no unresolved brackets, empty impressions, empty reflection cards, TODO/Lorem text, missing image paths or missing audio files in the presentation source. The speech is complete.

### Known notes

- Headless Chrome denied fullscreen during automation, so fullscreen success was not verified on a physical projector; the code handles refusal without interrupting the deck. Test it once on the classroom laptop.
- Actual speaker loudness was not auditioned in the classroom. Default levels are deliberately low; use the shared volume control during rehearsal.
- The *Dreams* NFI page returned HTTP 403 to automated checks when documented. The credits-slide link is retained as supplied; verify it in a normal browser if it will be opened during questions.
- `npm audit` previously reported three dependency advisories (1 moderate, 2 critical). Dependencies were left pinned rather than auto-fixed. The built presentation has no runtime external network dependency.
- No PPTX/PDF was generated. No physical projector, Safari or Firefox test was performed.

---

## Final presentation commands

```bash
npm install
npm run build
npm run preview -- --port 4173 --strictPort
```

Open **http://localhost:4173/**, select **START PRESENTATION**, and present using `speech.md`.
