import type { ReactNode } from 'react';
import { chapters, films } from '../data/films';
import type { Film } from '../data/films';
import {
  impressionBlocks,
  isLongImpression,
  isProgressiveImpression,
  isStatementImpression,
  showNeutralDescription,
} from '../data/impressions';
import { FilmStill } from './FilmStill';
import { Poster } from './Poster';

interface PresentationSlidesProps {
  onStart: () => void;
  onSelectFilm: (rank: number) => void;
  onNext: () => void;
}

function SlideHeader({ eyebrow, title, aside }: { eyebrow: string; title: string; aside?: ReactNode }) {
  return (
    <header className="slide-header">
      <div>
        <p className="eyebrow" data-animate="item">{eyebrow}</p>
        <h2 className="slide-title" data-animate="item">{title}</h2>
      </div>
      {aside && <div className="slide-header__aside" data-animate="item">{aside}</div>}
    </header>
  );
}

function Emphasis({ text, rank }: { text: string; rank: number }) {
  if (rank === 1 && text === 'I am my own gift.') {
    return <strong className="thought-final">{text}</strong>;
  }
  if (rank === 5 && text.includes('alienation')) {
    const [before, after] = text.split('alienation');
    return <>{before}<em className="thought-keyword">alienation</em>{after}</>;
  }
  if (rank === 3 && text.includes('listen')) {
    const [before, after] = text.split('listen');
    return <>{before}<strong className="thought-keyword">listen</strong>{after}</>;
  }
  return <>{text}</>;
}

function FilmEntry({ film, variant }: { film: Film; variant: 'primary' | 'secondary' }) {
  const blocks = impressionBlocks(film);
  const progressive = isProgressiveImpression(film.rank);
  return (
    <article
      className={`film-entry film-entry--${variant} ${isLongImpression(film.rank) ? 'film-entry--long' : ''} ${isStatementImpression(film.rank) ? 'film-entry--statement' : ''} ${film.rank === 1 ? 'film-entry--number-one' : ''}`}
    >
      <div className="film-entry__media">
        <FilmStill film={film} />
        <Poster film={film} className="film-entry__poster" />
      </div>
      <div className="film-entry__copy">
        <div className="film-entry__heading">
          <div className="rank-lockup" data-animate="item">
            <span>RANK</span>
            <strong>{String(film.rank).padStart(2, '0')}</strong>
          </div>
          <div className="film-heading" data-animate="item">
            <h3>{film.title}</h3>
            {film.originalTitle && <p className="original-title">{film.originalTitle}</p>}
            <p className="film-meta">{film.year} <span>·</span> {film.director}</p>
          </div>
        </div>
        <div className={`film-thought ${progressive ? 'film-thought--passage' : ''}`}>
          <span className="thought-mark" aria-hidden="true">“</span>
          <div className="film-thought__blocks">
            {blocks.map((block, index) => (
              <p key={`${film.id}-${index}`} data-animate={progressive ? 'passage' : 'item'}>
                <Emphasis text={block} rank={film.rank} />
              </p>
            ))}
          </div>
        </div>
        {film.personalContext && (
          <div className="film-context" data-animate="passage">
            <span>THE EXPERIENCE / TWO AND A HALF HOURS</span>
            <p><Emphasis text={film.personalContext} rank={film.rank} /></p>
          </div>
        )}
        {showNeutralDescription(film.rank) && (
          <p className="neutral-description" data-animate="item">{film.neutralDescription}</p>
        )}
      </div>
    </article>
  );
}

function WellVisual() {
  return (
    <div
      className="well-visual"
      role="img"
      aria-label="Abstract editorial visualization of the empty well metaphor from the presenter’s response to Burning; not a film still"
    >
      <span className="well-visual__light" aria-hidden="true" />
      <span className="well-visual__rim" aria-hidden="true" />
      <span className="well-visual__depth" aria-hidden="true" />
      <small>METAPHOR · NOT A FILM STILL</small>
    </div>
  );
}

export function PresentationSlides({ onStart, onSelectFilm, onNext }: PresentationSlidesProps) {
  const countryCount = new Set(
    films.flatMap((film) => film.country.split('/').map((country) => country.trim())),
  ).size;
  const burning = films.find((film) => film.rank === 2)!;
  const dreams = films.find((film) => film.rank === 6)!;

  return (
    <>
      <section className="title-slide" aria-label="A Year in Frames title slide">
        <div className="title-slide__frame" aria-hidden="true" />
        <div className="title-slide__content">
          <p className="eyebrow title-eyebrow" data-animate="item">2026 / YEAR-END FILM SELECTION</p>
          <h1 data-animate="item"><span>A YEAR</span><span>IN FRAMES</span></h1>
          <p className="title-subtitle" data-animate="item">TEN FILMS. <em>ONE PERSONAL HISTORY.</em></p>
          <button type="button" className="start-button" onClick={onStart} data-animate="item">
            <span>START PRESENTATION</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5" /></svg>
          </button>
          <p className="start-note" data-animate="item">FULLSCREEN · 4–5 MIN · OPTIONAL MUSIC + SFX</p>
        </div>
        <div className="title-slide__year" aria-hidden="true" data-animate="item">26</div>
        <div className="title-slide__footer" data-animate="item">
          <span>A SPECIAL OCCASION SPEECH</span>
          <div className="ten-marks" aria-label="Ten films">
            {films.map((film) => <i key={film.id} />)}
          </div>
          <span>DECEMBER 2026</span>
        </div>
      </section>

      <section className="ritual-slide content-slide" aria-label="A small year-end ritual">
        <div className="ritual-grid">
          <div className="ritual-copy">
            <p className="eyebrow" data-animate="item">BEFORE THE LIST / A PERSONAL RITUAL</p>
            <h2 data-animate="item">A small<br /><em>year-end ritual.</em></h2>
            <div className="editorial-rule" data-animate="item" />
            <blockquote data-animate="item">
              Every year, I look forward to the Douban Year-End Review — a chance to revisit the films, books, and music that shaped my year.
            </blockquote>
            <p className="ritual-note" data-animate="item">This year, that private ritual becomes a shared celebration.</p>
          </div>
          <div className="review-object" aria-label="Books, films and music: three parts of an annual review">
            <span className="review-object__year" aria-hidden="true" data-animate="item">2026</span>
            <div className="review-card review-card--books" data-animate="item"><span>01</span><strong>BOOKS</strong><small>PAGES THAT STAYED</small></div>
            <div className="review-card review-card--films" data-animate="item"><span>02</span><strong>FILMS</strong><small>FRAMES THAT STAYED</small></div>
            <div className="review-card review-card--music" data-animate="item"><span>03</span><strong>MUSIC</strong><small>NOTES THAT STAYED</small></div>
            <p className="review-object__caption" data-animate="item">A YEAR, REVISITED.</p>
          </div>
        </div>
      </section>

      <section className="index-slide content-slide" aria-label="The ten-film index">
        <SlideHeader
          eyebrow="THE 2026 INDEX / SELECT A POSTER"
          title="Ten films. One personal history."
          aside={<><span className="index-dot" /> RANKED 01—10 · CLICK TO VISIT</>}
        />
        <div className="poster-contact-sheet">
          {films.map((film) => (
            <button
              type="button"
              className="index-poster"
              key={film.id}
              onClick={() => onSelectFilm(film.rank)}
              aria-label={`Go to rank ${film.rank}: ${film.title}`}
              title={`#${film.rank} · ${film.title}`}
            >
              <span className="index-poster__rank" data-animate="item">{String(film.rank).padStart(2, '0')}</span>
              <Poster film={film} thumb decorative />
              <span className="index-poster__title" data-animate="item">{film.title}</span>
              <span className="index-poster__year" data-animate="item">{film.year}</span>
            </button>
          ))}
        </div>
        <p className="index-footnote" data-animate="item">A personal curatorial order, not an objective verdict.</p>
      </section>

      {chapters.map((chapter, index) => {
        const isFinale = index === chapters.length - 1;
        return (
          <section
            className={`chapter-slide content-slide ${index % 2 ? 'chapter-slide--reverse' : ''} ${isFinale ? 'chapter-slide--finale' : ''}`}
            key={chapter.map((film) => film.id).join('-')}
            aria-label={`Film chapter ${index + 1}: ranks ${chapter.map((film) => film.rank).join(' and ')}`}
          >
            <SlideHeader
              eyebrow={`THE SELECTION / CHAPTER ${String(index + 1).padStart(2, '0')} OF 05`}
              title={isFinale ? 'The final two frames.' : 'Two films. Two ways of seeing.'}
              aside={<span className="chapter-ranks">#{String(chapter[0].rank).padStart(2, '0')} <i /> #{String(chapter[1].rank).padStart(2, '0')}</span>}
            />
            <div className="chapter-films">
              {chapter.map((film) => (
                <FilmEntry key={film.id} film={film} variant={film.rank === 1 ? 'primary' : chapter[0].rank === film.rank ? 'primary' : 'secondary'} />
              ))}
            </div>
          </section>
        );
      })}

      <section className="whole-list-slide content-slide" aria-label="The list as a whole">
        <SlideHeader
          eyebrow="THE LIST AS A WHOLE / 1959—2026"
          title="Ten films, different ways of seeing."
          aside={<>10 FILMS<br />{String(countryCount).padStart(2, '0')} PRODUCTION COUNTRIES</>}
        />
        <div className="whole-list-statement">
          <p data-animate="item">Not a timeline.<br /><em>A personal constellation.</em></p>
          <span data-animate="item">01—10</span>
        </div>
        <div className="poster-ribbon">
          {films.map((film) => (
            <div className="ribbon-frame" key={film.id}>
              <Poster film={film} thumb />
              <div className="ribbon-frame__meta" data-animate="item"><span>{String(film.rank).padStart(2, '0')}</span><small>{film.year}</small></div>
            </div>
          ))}
        </div>
      </section>

      <section className="reflection-slide content-slide" aria-label="What stayed with me">
        <SlideHeader eyebrow="AFTER THE CREDITS / WHAT REMAINS" title="A year is remembered in fragments." />
        <div className="reflection-layout">
          <div className="reflection-quote" data-animate="item">
            <span aria-hidden="true">“</span>
            <p>Not whole plots.<br />Not final scores.<br /><em>Moments.</em></p>
          </div>
          <div className="reflection-fragments">
            <div className="reflection-features">
              <article className="fragment-card fragment-card--feature" data-animate="item">
                <div className="reflection-media reflection-media--well">
                  <FilmStill film={burning} />
                  <WellVisual />
                </div>
                <span>03 / THE IMAGE THAT STAYED WITH ME</span>
                <strong>THE EMPTY WELL</strong>
                <small>A metaphor I carried away from Burning.</small>
                <p>I thought the well would save me. But there was nothing in it. Sometimes the most lasting image is not a particular scene, but the feeling of reaching toward something that might save you, only to discover its absence.</p>
              </article>
              <article className="fragment-card fragment-card--feature" data-animate="item">
                <div className="reflection-media">
                  <FilmStill film={dreams} index={1} />
                </div>
                <span>04 / THE QUIET SURPRISE OF THE YEAR</span>
                <strong>THE QUIET SURPRISE</strong>
                <small>Dreams (2024)</small>
                <p>Perhaps the greatest surprise was how satisfying restraint could be. Through precise structure, thoughtful dialogue, measured pacing, and an unforced willingness to lay everything on the table, the film made its simplicity feel complete.</p>
              </article>
            </div>
            <div className="reflection-anchors">
              <div className="fragment-card fragment-card--filled" data-animate="item">
                <span>01 / FROM DISCLOSURE DAY</span>
                <strong>Listen.</strong>
                <p>To understand someone without necessarily agreeing with them.</p>
              </div>
              <div className="fragment-card fragment-card--filled" data-animate="item">
                <span>02 / A SHARED HUMAN HISTORY</span>
                <strong>Empathy.</strong>
                <p>The private, accumulated moments behind each person’s response to uncertainty.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="closing-slide" aria-label="Closing and New Year toast">
        <div className="closing-slide__inner">
          <p className="eyebrow" data-animate="item">THE END OF 2026 / THE BEGINNING OF SOMETHING ELSE</p>
          <h2 data-animate="item">Here’s to another year<br />of <em>great stories,</em></h2>
          <p className="closing-lines" data-animate="item">meaningful experiences,<br />and unforgettable moments.</p>
          <p className="closing-memory" data-animate="item">Remembering these films is another way of remembering the year.</p>
          <div className="closing-year" data-animate="item"><span />2027<span /></div>
        </div>
        <div className="closing-filmstrip" aria-label="The ten selected films">
          {films.map((film) => <Poster key={film.id} film={film} thumb decorative />)}
        </div>
        <button type="button" className="credits-link" onClick={onNext} data-animate="item">FILM CREDITS & SOURCES <span>↗</span></button>
      </section>

      <section className="credits-slide content-slide" aria-label="Film credits and sources">
        <SlideHeader
          eyebrow="REFERENCE / FOR QUESTIONS"
          title="The ten films."
          aside={<>TITLE · YEAR · DIRECTOR<br />LINKS OPEN EXTERNAL SOURCES</>}
        />
        <div className="credits-grid">
          {films.map((film) => (
            <article className="credit-entry" key={film.id} data-animate="item">
              <span className="credit-entry__rank">{String(film.rank).padStart(2, '0')}</span>
              <div className="credit-entry__body">
                <h3>{film.title} <small>{film.year}</small></h3>
                <p>{film.director} · {film.country}{film.runtime ? ` · ${film.runtime}` : ''}</p>
                <div className="credit-entry__links">
                  <a href={film.sourceUrls[0]} target="_blank" rel="noreferrer">FILM RECORD ↗</a>
                  <a href={film.posterSourceUrl} target="_blank" rel="noreferrer">ARTWORK ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <footer className="credits-footer" data-animate="item">
          <p>Official promotional artwork is used for this private classroom presentation; rights remain with the respective rightsholders. Image sources: <code>ASSET_SOURCES.md</code>. Music: “Staring at the Night Sky” — Alejandro Magaña (A. M.), Mixkit Stock Music Free License.</p>
          <span>A YEAR IN FRAMES · 2026</span>
        </footer>
      </section>
    </>
  );
}
