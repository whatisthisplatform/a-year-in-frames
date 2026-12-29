import { useEffect, useRef } from 'react';
import { chapters, films, slideLabels } from '../data/films';
import type { Film } from '../data/films';

type TileVariant = 'title' | 'ritual' | 'index' | 'chapter' | 'whole' | 'reflection' | 'closing' | 'credits';

interface OverviewTile {
  index: number;
  label: string;
  variant: TileVariant;
  films?: Film[];
}

const overviewTiles: OverviewTile[] = [
  { index: 0, label: slideLabels[0], variant: 'title' },
  { index: 1, label: slideLabels[1], variant: 'ritual' },
  { index: 2, label: slideLabels[2], variant: 'index', films },
  ...chapters.map((chapter, chapterIndex) => ({
    index: 3 + chapterIndex,
    label: slideLabels[3 + chapterIndex],
    variant: 'chapter' as const,
    films: chapter,
  })),
  { index: 8, label: slideLabels[8], variant: 'whole', films },
  { index: 9, label: slideLabels[9], variant: 'reflection' },
  { index: 10, label: slideLabels[10], variant: 'closing', films },
  { index: 11, label: slideLabels[11], variant: 'credits', films },
];

const padRank = (rank: number) => String(rank).padStart(2, '0');

function thumbUrl(film: Film) {
  const baseUrl = import.meta.env.BASE_URL;
  return `${baseUrl}${film.posterPath.replace(/\.webp$/, '-thumb.webp').replace(/^\//, '')}`;
}

function Thumb({ film, className }: { film: Film; className?: string }) {
  return (
    <img
      className={className}
      src={thumbUrl(film)}
      alt=""
      loading="lazy"
      draggable="false"
    />
  );
}

function TilePreview({ tile }: { tile: OverviewTile }) {
  switch (tile.variant) {
    case 'title':
      return (
        <div className="ov ov-title">
          <span className="ov-kicker">2026 / YEAR-END FILM SELECTION</span>
          <strong><span>A Year</span><span>in Frames</span></strong>
          <small>TEN FILMS. ONE PERSONAL HISTORY.</small>
        </div>
      );
    case 'ritual':
      return (
        <div className="ov ov-ritual">
          <span className="ov-kicker">BEFORE THE LIST</span>
          <strong className="ov-serif">A small<br /><em>year-end ritual.</em></strong>
          <div className="ov-ritual__cards">
            <span>Books</span>
            <span className="is-accent">Films</span>
            <span>Music</span>
          </div>
        </div>
      );
    case 'index':
      return (
        <div className="ov ov-wall">
          <div className="ov-wall__head">
            <span className="ov-kicker">THE 2026 INDEX</span>
            <em>Ten films. One personal history.</em>
          </div>
          <div className="ov-wall__grid">
            {(tile.films ?? []).map((film) => <Thumb key={film.id} film={film} />)}
          </div>
        </div>
      );
    case 'whole':
      return (
        <div className="ov ov-wall">
          <div className="ov-wall__head">
            <span className="ov-kicker">THE LIST AS A WHOLE</span>
            <em>Not a timeline. A personal constellation.</em>
          </div>
          <div className="ov-wall__grid">
            {(tile.films ?? []).map((film) => <Thumb key={film.id} film={film} />)}
          </div>
        </div>
      );
    case 'chapter':
      return (
        <div className="ov ov-chapter">
          {(tile.films ?? []).map((film) => (
            <div className="ov-chapter__film" key={film.id}>
              <Thumb film={film} />
              <span><b>{padRank(film.rank)}</b>{film.title}</span>
            </div>
          ))}
        </div>
      );
    case 'reflection':
      return (
        <div className="ov ov-reflection">
          <span className="ov-kicker">AFTER THE CREDITS</span>
          <strong className="ov-serif">A year is remembered in <em>fragments.</em></strong>
          <div className="ov-reflection__words">
            <span>Listen.</span>
            <span>The empty well.</span>
            <span>The quiet surprise.</span>
          </div>
        </div>
      );
    case 'closing':
      return (
        <div className="ov ov-closing">
          <span className="ov-kicker">THE END OF 2026</span>
          <strong className="ov-serif">Here’s to another year of <em>great stories.</em></strong>
          <small>2027</small>
          <div className="ov-closing__strip">
            {(tile.films ?? []).map((film) => <Thumb key={film.id} film={film} />)}
          </div>
        </div>
      );
    case 'credits':
      return (
        <div className="ov ov-credits">
          <span className="ov-kicker">REFERENCE / FOR QUESTIONS</span>
          <strong className="ov-serif">The ten films.</strong>
          <div className="ov-credits__list">
            {(tile.films ?? []).map((film) => (
              <span key={film.id}><b>{padRank(film.rank)}</b>{film.title}<em>{film.year}</em></span>
            ))}
          </div>
        </div>
      );
    default:
      return null;
  }
}

interface OverviewProps {
  currentIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export function Overview({ currentIndex, onSelect, onClose }: OverviewProps) {
  const activeTileRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeTileRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section className="overview-panel" role="dialog" aria-label="Slide overview">
      <header className="overview-panel__header">
        <div>
          <p className="eyebrow">ALL SLIDES / SELECT TO JUMP</p>
          <h2>Twelve frames.</h2>
        </div>
        <div className="overview-panel__meta">
          <span>Tab to browse · Enter to jump</span>
          <button type="button" className="overview-close" onClick={onClose}>
            CLOSE <kbd>ESC</kbd>
          </button>
        </div>
      </header>
      <div className="overview-grid">
        {overviewTiles.map((tile) => {
          const isCurrent = tile.index === currentIndex;
          return (
            <button
              key={tile.index}
              ref={isCurrent ? activeTileRef : undefined}
              type="button"
              className={`overview-tile overview-tile--${tile.variant} ${isCurrent ? 'is-current' : ''}`}
              onClick={() => onSelect(tile.index)}
              aria-label={`Go to slide ${tile.index + 1} of ${overviewTiles.length}: ${tile.label}${isCurrent ? ' (current)' : ''}`}
              aria-current={isCurrent ? 'true' : undefined}
              title={`${padRank(tile.index + 1)} · ${tile.label}`}
            >
              <div className="overview-tile__preview" aria-hidden="true">
                <TilePreview tile={tile} />
              </div>
              <div className="overview-tile__caption">
                <span className="overview-tile__num">{padRank(tile.index + 1)}</span>
                <span className="overview-tile__label">{tile.label}</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
