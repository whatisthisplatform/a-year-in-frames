# Film Data & Source Register — A Year in Frames (2026)

This file records the verified film data, definitive personal writing, poster/still provenance, audio licensing and source links behind the deck. The machine-readable source of truth is **`src/data/films.ts`**. Poster acquisition is generated into **`assets/posters/sources.json`** by `scripts/fetch-posters.mjs`; still and full asset registers are generated into **`assets/stills/sources.json`** and **`ASSET_SOURCES.md`** by `scripts/fetch-stills.mjs`.

All factual values follow the supplied production bible (`D:\2026-film-year-review-production-bible.md`) and the later definitive personal impressions supplied for production. No ratings, awards, review quotes, box-office figures, invented plot details or invented personal impressions were added.

---

## 1. Ranked film records (ranking unchanged)

| Rank | Display title | Original / alternate title | Year | Director | Country | Runtime |
|---:|---|---|---:|---|---|---|
| 01 | **Chinas** | — | 2023 | Arantxa Echevarría | Spain | 118 min |
| 02 | **Burning** | 버닝 | 2018 | Lee Chang-dong | South Korea | 148 min |
| 03 | **Disclosure Day** | — | 2026 | Steven Spielberg | United States | 146 min |
| 04 | **Possible Love** | 가능한 사랑 | 2026 | Lee Chang-dong | South Korea | 164 min |
| 05 | **The Animal Kingdom** | Le Règne animal | 2023 | Thomas Cailley | France / Belgium | 130 min |
| 06 | **Dreams** | Drømmer | 2024 | Dag Johan Haugerud | Norway | 110 min |
| 07 | **Dancer in the Dark** | — | 2000 | Lars von Trier | Denmark | 139 min |
| 08 | **The Big Blue** | Le Grand Bleu | 1988 | Luc Besson | France | 138 min (version-dependent) |
| 09 | **Ben-Hur** | — | 1959 | William Wyler | United States | 212 min (catalogue runtime; versions vary) |
| 10 | **Buddy** | — | 2026 | Casper Kelly | United States | 96 min |

“—” means no original or alternate title was supplied; those films have no `originalTitle` property in `src/data/films.ts` (nothing was invented).

### Field notes

- **Rank 1 title.** The official international title is **Chinas**. The bible's table shows “China Girl*” as a display label with a footnote stating that the main English title must be **CHINAS**, not “China Girl”, to avoid misidentification. The deck therefore uses **Chinas** everywhere and leaves `originalTitle` unset.
- **Runtime notes.** Only *The Big Blue* and *Ben-Hur* carry notes; both keep their version wording in `runtime` and on the credits slide. The bible also notes Universal lists *Disclosure Day* at 2 hr 26 min (= 146 min); the data stores `146 min`.
- **Years** are the production/release years supplied in the ranking table. The earliest is 1959, the latest 2026; the whole-list eyebrow displays “1959—2026” as fixed copy in `Slides.tsx`.
- **Production countries.** Splitting the `country` field on `/` gives **7 distinct production countries**: Spain, South Korea, United States, France, Belgium, Norway, Denmark. United States is credited on 3 films (#03, #09, #10); South Korea on 2 (#02, #04); France on 2 (#05 as co-production, #08); Spain, Belgium, Norway and Denmark on 1 each. `Slides.tsx` computes `07 PRODUCTION COUNTRIES` for slide 09 directly from `films.ts` (not hard-coded).
- **Display order.** Index slide 03 and the whole-list ribbon run rank 01 → 10. The five two-film chapters run **#10 + #09, #08 + #07, #06 + #05, #04 + #03, #02 + #01** (chapter slides 04–08). `chapterRankPairs` and `slideIndexForRank` in `films.ts` hold this mapping; tests assert it.

---

## 2. Record fields and status at a glance

Every film now has a complete `personalImpression` and at least one local promotional still. There are no empty impression fields and no visible placeholders.

| Rank | `id` | `posterPath` | `stillPaths` | Personal content | Chapter slide |
|---:|---|---|---|---|---|
| 01 | `chinas` | `images/posters/01-chinas.webp` | `images/films/chinas/01-cinema-usera.webp` | Filled; final sentence emphasized | 08 (Frames 02 + 01) |
| 02 | `burning` | `images/posters/02-burning.webp` | `images/films/burning/01-haemi.webp` | Filled; progressive literary passage | 08 (Frames 02 + 01) |
| 03 | `disclosure-day` | `images/posters/03-disclosure-day.webp` | `images/films/disclosure-day/01-daniel-house.webp` | Filled + `personalContext` | 07 (Frames 04 + 03) |
| 04 | `possible-love` | `images/posters/04-possible-love.webp` | `images/films/possible-love/01-courtyard.webp` | Filled; quote-dominant minimalism | 07 (Frames 04 + 03) |
| 05 | `animal-kingdom` | `images/posters/05-animal-kingdom.webp` | `images/films/animal-kingdom/01-emile-forest.webp` | Filled; “alienation” emphasized | 06 (Frames 06 + 05) |
| 06 | `dreams` | `images/posters/06-dreams.webp` | `images/films/dreams/01-conversation.webp`, `images/films/dreams/02-three-generations.webp` | Filled; progressive, composed treatment | 06 (Frames 06 + 05) |
| 07 | `dancer-in-the-dark` | `images/posters/07-dancer-in-the-dark.webp` | `images/films/dancer-in-the-dark/01-selma.webp` | Filled; short statement and negative space | 05 (Frames 08 + 07) |
| 08 | `the-big-blue` | `images/posters/08-the-big-blue.webp` | `images/films/the-big-blue/01-jacques-joanna.webp` | Filled; dolphin/sea/call metaphor retained | 05 (Frames 08 + 07) |
| 09 | `ben-hur` | `images/posters/09-ben-hur.webp` | `images/films/ben-hur/01-chariot.webp` | Filled; six repeated “a Ben-Hur” passages | 04 (Frames 10 + 09) |
| 10 | `buddy` | `images/posters/10-buddy.webp` | `images/films/buddy/01-buddy-and-child.webp` | Filled; adulthood/childhood-fear contrast | 04 (Frames 10 + 09) |

Every film also has `title`, `year`, `director`, `country`, `runtime`, `neutralDescription`, `sourceUrls`, `posterSourceUrl` and `artworkCredit` as listed in this file.

### Neutral one-sentence descriptions

| Rank | Film | `neutralDescription` |
|---:|---|---|
| 01 | Chinas | Three girls of Chinese origin in Madrid navigate family, belonging, identity, and social integration in distinctly different ways. |
| 02 | Burning | A young man’s encounter with an old acquaintance and an enigmatic newcomer develops into an unsettling mystery. |
| 03 | Disclosure Day | A science-fiction thriller about the public discovery of extraterrestrial life and the human consequences of confronting the unknown. |
| 04 | Possible Love | Two married couples from contrasting circumstances become connected through a documentary project, exposing hidden desires and tensions. |
| 05 | The Animal Kingdom | In a world where some people transform into animal-like beings, a father and son confront change, fear, and belonging. |
| 06 | Dreams | A teenager’s intense infatuation and her writing reverberate through the perspectives of her mother and grandmother. |
| 07 | Dancer in the Dark | Selma, a Czech immigrant and factory worker, finds refuge in her love of musicals while facing a devastating personal struggle. |
| 08 | The Big Blue | Two lifelong friends and free divers inhabit a world shaped by the sea, rivalry, friendship, and the limits of belonging on land. |
| 09 | Ben-Hur | A Jewish prince’s story of betrayal, enslavement, revenge, and spiritual change unfolds on an epic historical scale. |
| 10 | Buddy | Children trapped inside a seemingly cheerful television programme discover the sinister side of its beloved host. |

These are intentionally short and neutral; they are not ratings or recommendations. They are shown only where they support rather than compete with the personal passage (ranks 05, 08 and 10).

---

## 3. Definitive personal writing

### Supplied impressions now in `films.ts`

| Rank | Film | `personalImpression` (verbatim) |
|---:|---|---|
| 01 | Chinas | “I don't need your apologies. I just can't forgive you. You are so pitiable and so hateful. I am my own gift.” |
| 02 | Burning | “Jong-su, when you said I looked like a prostitute when I smiled, I felt like a useless little greenhouse, with one corner gently set on fire by you. I thought you would be the well water that could save me, but there was nothing in the well. And suddenly, I found myself crying alone, as if I had walked all the way to the end of the world.” |
| 03 | Disclosure Day | “I was moved by the private and singular experiences of each person. When confronted with fear and the unknown, whatever our position, it is the moments that accumulate, frame by frame, that ultimately shape our instincts and judgments.” |
| 04 | Possible Love | “One who knows how to appreciate poetry, but not people.” |
| 05 | The Animal Kingdom | “Having lost everything, Émile is forced into freedom—but this is hardly freedom. Everything around him appears unchanged, yet begins to feel strange and frightening. The film captures alienation with extraordinary vividness.” |
| 06 | Dreams | “I think it is an exceptional film. Only someone with cultural depth and an alert, intelligent mind could make something like this. The dialogue is excellent. Each segment feels precisely composed, with a satisfying length and narrative rhythm. I love this unpretentious kind of expression: everything is simply laid on the table, and we are left to consider it calmly, on its own terms.” |
| 07 | Dancer in the Dark | “Selma, I hate you. But I hate everyone else even more.” |
| 08 | The Big Blue | “So Joanna was the dolphin, and Jacques was the sea. The dolphin longed to follow the sea; Enzo, meanwhile, was a call—a signal that had echoed in Jacques's heart since he was young.” |
| 09 | Ben-Hur | “Messala was simply a Ben-Hur without Jesus: a Ben-Hur not even granted a family history; a dying Ben-Hur denied redemption; a Ben-Hur who tried to remain loyal both to friendship and to the Empire, only to be reduced to a general consumed by ambition; a Ben-Hur who lost everything; a Ben-Hur who was simply unlucky; a Ben-Hur who could neither win the love of the person he loved nor even be acknowledged by them.” |
| 10 | Buddy | “Buddy is a man, a husband, and a father; but also a figure shaped by childhood fear, loneliness, and an unsettled consciousness.” |

### Preserved Disclosure Day context

`personalContext` retains the additional supplied experience without flattening it into the main quotation:

> “Two and a half hours passed in an instant. I laughed, I cried, I covered my ears, I felt astonished, and then I sat in silence. What stayed with me was the call to listen—and the possibility of understanding another person without necessarily agreeing with them.”

“Listen” is treated as a thematic anchor on the chapter and reflection slides, not as a decorative quote.

### Completed reflection cards

- **01 / FROM DISCLOSURE DAY — Listen.** “To understand someone without necessarily agreeing with them.”
- **02 / A SHARED HUMAN HISTORY — Empathy.** “The private, accumulated moments behind each person’s response to uncertainty.”
- **03 / THE IMAGE THAT STAYED WITH ME — THE EMPTY WELL.** Subtitle: “A metaphor I carried away from Burning.” Text: “I thought the well would save me. But there was nothing in it. Sometimes the most lasting image is not a particular scene, but the feeling of reaching toward something that might save you, only to discover its absence.” The empty well is explicitly a metaphor, not a verified literal scene. The card pairs the official *Burning* still with an abstract graphic labelled “METAPHOR · NOT A FILM STILL”.
- **04 / THE QUIET SURPRISE OF THE YEAR — THE QUIET SURPRISE.** Film: *Dreams* (2024). Text: “Perhaps the greatest surprise was how satisfying restraint could be. Through precise structure, thoughtful dialogue, measured pacing, and an unforced willingness to lay everything on the table, the film made its simplicity feel complete.” This is an editorial synthesis of the supplied *Dreams* response, not a fabricated before-and-after expectation.

`src/data/impressions.ts` only splits the supplied writing for progressive presentation; it does not add wording. Tests verify the complete impressions, *Chinas*’ final sentence, *Burning*’s well image, and all six *Ben-Hur* passages.

### Speech status

`speech.md` is complete, begins “Hello everyone,” covers all ten films in the deck’s countdown order, includes both reflections and ends with the New Year toast. It is **648 spoken words**, approximately **4:30–4:50** at 135–145 wpm, plus pauses. It contains no unresolved placeholders and no source citations inside spoken sentences.

---

## 4. Poster provenance register

All ten posters are official promotional artwork. Usage status for every entry, quoted from `assets/posters/sources.json`:

> “Official promotional artwork archived for this private classroom deck; rights remain with the respective rightsholders. Redistribution/permission has not been independently cleared.”

Downloaded **2026-12-23**. One poster version per film is used throughout. Original JPEGs are kept untouched in `assets/posters/original/`; production WebPs (`1000 × 1500` containment, no cropping) and 360 px-wide thumbnails (`-thumb.webp`) are in `public/images/posters/`.

| Rank | Film | Original JPEG (`assets/posters/original/`) | Original px (W × H) | Production WebP (`public/images/posters/`) | Credit |
|---:|---|---|---|---|---|
| 01 | Chinas | `01-chinas.jpg` | 2067 × 2953 | `01-chinas.webp` + `01-chinas-thumb.webp` | A Contracorriente Films official Spanish key art |
| 02 | Burning | `02-burning.jpg` | 2102 × 3000 | `02-burning.webp` + `02-burning-thumb.webp` | Official South Korean theatrical poster via IMP Awards |
| 03 | Disclosure Day | `03-disclosure-day.jpg` | 2000 × 3000 | `03-disclosure-day.webp` + `03-disclosure-day-thumb.webp` | Universal Pictures official key art |
| 04 | Possible Love | `04-possible-love.jpg` | 2025 × 3000 | `04-possible-love.webp` + `04-possible-love-thumb.webp` | Official South Korean main poster via IMP Awards |
| 05 | The Animal Kingdom | `05-animal-kingdom.jpg` | 1701 × 2268 | `05-animal-kingdom.webp` + `05-animal-kingdom-thumb.webp` | Official French theatrical poster, design RYSK, via IMP Awards |
| 06 | Dreams | `06-dreams.jpg` | 2025 × 3000 | `06-dreams.webp` + `06-dreams-thumb.webp` | Official theatrical poster, design Bobo Creative, via IMP Awards |
| 07 | Dancer in the Dark | `07-dancer-in-the-dark.jpg` | 2000 × 3000 | `07-dancer-in-the-dark.webp` + `07-dancer-in-the-dark-thumb.webp` | Official US key art via TMDB poster archive |
| 08 | The Big Blue | `08-the-big-blue.jpg` | 1673 × 2477 | `08-the-big-blue.webp` + `08-the-big-blue-thumb.webp` | Official theatrical key art via IMP Awards |
| 09 | Ben-Hur | `09-ben-hur.jpg` | 989 × 1500 | `09-ben-hur.webp` + `09-ben-hur-thumb.webp` | Original theatrical poster, illustration Joseph Smith, via IMP Awards |
| 10 | Buddy | `10-buddy.jpg` | 1013 × 1500 | `10-buddy.webp` + `10-buddy-thumb.webp` | Official theatrical poster, design LEROY & ROSE, via IMP Awards |

Notes:

- Every original is at least 1500 px tall. **Ben-Hur** (989 × 1500) and **Buddy** (1013 × 1500) are the 1500 px-tall IMP `_xlg` versions. All others are 1673–2102 px wide and 2268–3000 px tall.
- Three entries record an explicit `directUrl` in `sources.json`: Chinas (A Contracorriente CDN), Disclosure Day (Universal/Contentstack key art), Dancer in the Dark (TMDB original). The remaining seven are the IMP Awards `_xlg.jpg` files on the listed poster pages.
- Optimized WebP dimensions follow from containment in 1000 × 1500; thumbnails are 360 px wide with heights from 480 to 540 px (Ben-Hur 356 × 540). No poster is cropped, stretched, recoloured or regenerated.
- The full per-entry register (slug, page URL, direct URL where given, credit, download date, file paths, dimensions, usage status) is `assets/posters/sources.json`. Re-running `node scripts/fetch-posters.mjs` validates existing originals and rewrites this register.

### Film-record and poster source URLs

| Rank | Film | `sourceUrls` (verified film records) | `posterSourceUrl` |
|---:|---|---|---|
| 01 | Chinas | https://www.acontracorrientefilms.com/movie/chinas · https://latidofilms.com/films/chinas/ · https://www.sansebastianfestival.com/2023/sections_and_films/7/710381/in | https://www.acontracorrientefilms.com/movie/chinas |
| 02 | Burning | https://www.festival-cannes.com/en/f/burning/ · https://assets.ctfassets.net/22n7d68fswlw/5aj4WuKmkguck0ocOuSei6/98186863c074fbd0e9e9ca0256d00ca4/burning_presskit.pdf | https://www.impawards.com/intl/south_korea/2018/beoning.html |
| 03 | Disclosure Day | https://amblin.com/movie/disclosure-day/ · https://www.universalpicturesathome.com/movies/disclosure-day | https://www.universalpicturesathome.com/movies/disclosure-day |
| 04 | Possible Love | https://www.possiblelovefilm.com/synopsis/ · https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20254904 · https://about.netflix.com/en/news/possible-love-premieres-november-6 | https://www.impawards.com/intl/south_korea/2026/ganeunghan_sarang_ver2.html |
| 05 | The Animal Kingdom | https://www.metropolefilms.com/index.php?lang=EN · https://www.torinofilmfest.org/en/41-torino-film-festival/film/le-r%C3%88gne-animal/52438/ | https://www.impawards.com/intl/france/2023/le_regne_animal.html |
| 06 | Dreams | https://www.nfi.no/en/films/drommer | https://www.impawards.com/intl/norway/2024/drommer_ver3.html |
| 07 | Dancer in the Dark | https://www.festival-cannes.com/en/f/dancer-in-the-dark/ · https://www.isabellafilms.com/dancer-in-the-dark | https://www.themoviedb.org/movie/16-dancer-in-the-dark/images/posters |
| 08 | The Big Blue | https://www.gaumont.com/en/movie/the-big-blue · https://www.affrenchfilmfestival.org/film/the-big-blue | https://www.impawards.com/1988/big_blue_ver4.html |
| 09 | Ben-Hur | https://catalog.afi.com/Film/52827-BEN-HUR · https://www.bfi.org.uk/film/d34d2de9-2e5a-5a32-8c5f-bdf202eb3cbf/ben-hur | https://www.impawards.com/1959/ben_hur.html |
| 10 | Buddy | https://www.metropolefilms.com/index.php?lang=EN · https://tv.apple.com/us/movie/buddy/umc.cmc.73vxart76v0s9i3ghtmf6m3f4 · https://www.impawards.com/2026/buddy.html | https://www.impawards.com/2026/buddy.html |

The credits slide (12) links each film's first `sourceUrls` entry as **FILM RECORD ↗** and `posterSourceUrl` as **ARTWORK ↗**; these links open external sites in a new tab only when clicked. Nothing external is loaded automatically at runtime.

For *Dreams*, the bible's source register wrote `https://www.nfi.no/en/films-and-series/drommer`; the film record in `films.ts` uses `https://www.nfi.no/en/films/drommer`. Both paths returned HTTP 403 to automated requests while this register was documented, so check the link in a normal browser if the credits-slide link needs to open cleanly in the classroom. The poster register itself is unaffected.

---

## 5. Authentic promotional stills

The final deck includes **11 authentic promotional stills across all ten films**, downloaded on **2026-12-24**. Originals are preserved in `assets/stills/original/`; optimized WebPs are in `public/images/films/`, resized inside 1920 × 1080 without enlargement or cropping.

Usage status for every still, quoted from `assets/stills/sources.json`:

> “Copyrighted official promotional imagery. Archived for this private educational classroom presentation; no open license is claimed. Rights remain with the respective rightsholders. Do not redistribute the original image collection or present it as unrestricted stock.”

| Film | Production file | Original px | Official source page | Publisher / copyright source |
|---|---|---:|---|---|
| Chinas | `public/images/films/chinas/01-cinema-usera.webp` | 1248 × 832 | https://latidofilms.com/films/chinas/ | Latido Films |
| Burning | `public/images/films/burning/01-haemi.webp` | 1340 × 754 | https://wellgousa.com/films/burning | Well Go USA Entertainment |
| Disclosure Day | `public/images/films/disclosure-day/01-daniel-house.webp` | 1920 × 800 | https://www.disclosuredaymovie.com/ | Universal Pictures / Amblin Entertainment |
| Possible Love | `public/images/films/possible-love/01-courtyard.webp` | 1065 × 576 | https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20254904 | KOFIC; underlying production rightsholders |
| The Animal Kingdom | `public/images/films/animal-kingdom/01-emile-forest.webp` | 2000 × 838 | https://www.torinofilmfest.org/en/41-torino-film-festival/film/le-r%C3%88gne-animal/52438/ | Torino Film Festival; underlying production/distribution rightsholders |
| Dreams (chapter) | `public/images/films/dreams/01-conversation.webp` | 2000 × 1010 | https://m-appeal.com/catalogue/dreams | Motlys / M-Appeal |
| Dreams (reflection) | `public/images/films/dreams/02-three-generations.webp` | 2000 × 1010 | https://m-appeal.com/catalogue/dreams | Motlys / M-Appeal |
| Dancer in the Dark | `public/images/films/dancer-in-the-dark/01-selma.webp` | 1570 × 1000 | https://www.isabellafilms.com/dancer-in-the-dark | Isabella Films |
| The Big Blue | `public/images/films/the-big-blue/01-jacques-joanna.webp` | 3373 × 2120 | https://www.gaumont.com/en/movie/the-big-blue | Gaumont |
| Ben-Hur | `public/images/films/ben-hur/01-chariot.webp` | 1920 × 1080 | https://www.bfi.org.uk/film/d34d2de9-2e5a-5a32-8c5f-bdf202eb3cbf/ben-hur | BFI image archive; underlying film rightsholders |
| Buddy | `public/images/films/buddy/01-buddy-and-child.webp` | 4344 × 1923 | https://mongrelmedia.com/index.php/filmlink?id=328f246d-cb7b-f111-ba61-0efdbb9167fd&type=cs | Roadside Attractions / Mongrel Media |

Every image was visually reviewed before placement. Poster art, interview thumbnails, behind-the-scenes portraits and unattributed reposts were not substituted for authentic film stills. Direct original image URLs, dimensions and per-file restrictions are in `ASSET_SOURCES.md` and `assets/stills/sources.json`. `FilmStill` uses meaningful alt text and falls back to the official poster if a file is missing or fails to decode, so no empty image container appears.

`The Big Blue` uses Gaumont’s verified Jacques/Joanna production still; no unverified ocean frame was substituted. `Chinas` uses Latido’s Cinema Usera production still. `Disclosure Day` uses a studio-hosted frame from Universal’s official movie site, not an interview thumbnail.

To regenerate: `node scripts/fetch-stills.mjs` (resumable; downloads only missing originals).

---

## 6. Other asset and licence status

| Asset class | Status | Record |
|---|---|---|
| Poster artwork | Official promotional artwork archived for a private classroom deck; rightsholders retain all rights; redistribution/permission not independently cleared | `assets/posters/sources.json` |
| Promotional stills | Copyrighted promotional imagery for private educational use; no open license claimed | `ASSET_SOURCES.md`, `assets/stills/sources.json`, `assets/stills/README.md` |
| Display font — Cormorant Garamond 500 | Self-hosted via `@fontsource/cormorant-garamond`; SIL Open Font License | `assets/fonts/CormorantGaramond-LICENSE.txt`, `assets/fonts/README.md` |
| UI/body font — Inter 400 & 600 | Self-hosted via `@fontsource/inter`; SIL Open Font License | `assets/fonts/Inter-LICENSE.txt`, `assets/fonts/README.md` |
| Background music | **Staring at the Night Sky** — Alejandro Magaña (A. M.); Mixkit Stock Music Free License; educational use verified | `public/audio/background.mp3`, `public/audio/LICENSE.txt` |
| Chapter transition SFX | **Explainer video foley projector hybrid film antique fade pitch bend**; Mixkit Sound Effects Free License | `public/audio/film-advance.mp3`, `public/audio/LICENSE.txt` |
| Closing whoosh SFX | **Cinematic whoosh fast transition**; Mixkit Sound Effects Free License | `public/audio/chapter-swell.mp3`, `public/audio/LICENSE.txt` |
| Speech / slide copy | Complete supplied impressions and completed reflections; no unresolved placeholders | `speech.md`, `src/components/Slides.tsx`, `src/data/films.ts` |

The official Mixkit music and SFX license pages were opened and read. Both explicitly permit educational use; the music page also permits web/social playback subject to restrictions. Attribution is included for transparency, and the audio files must not be redistributed as standalone stock. Full source URLs and restrictions are in `public/audio/LICENSE.txt`.

---

## 7. Editing rules

1. Edit film facts only in `src/data/films.ts`; slide components read from it. Keep the `rank` order 1–10 and title list intact.
2. Preserve the supplied `personalImpression` wording. If the presenter revises a line, update `films.ts`, `src/data/impressions.ts` only if segmentation changes are needed, and `speech.md` together so the spoken words match the screen.
3. Do not replace supplied impressions with generic praise, invented memories, ratings, awards or review quotations. Keep the *Disclosure Day* `personalContext` intact unless the presenter explicitly changes it.
4. Keep runtime qualifiers for *The Big Blue* and *Ben-Hur*, and keep the *Chinas* title spelling.
5. If any artwork is replaced, update the preserved original and source register, regenerate WebPs with `scripts/fetch-posters.mjs` or `scripts/fetch-stills.mjs`, and verify image provenance and permission status in `ASSET_SOURCES.md`.
6. If music or SFX changes, update `public/audio/LICENSE.txt` with the exact asset URL, artist, library, license, attribution status, download date and restrictions. Never insert an unverified track.
7. Re-run `npm test`, `npm run build`, the 1920×1080 visual pass, audio controls, and a search for unresolved placeholders after any data or asset edit.
