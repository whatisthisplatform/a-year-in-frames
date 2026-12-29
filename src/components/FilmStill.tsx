import { useEffect, useState } from 'react';
import type { Film } from '../data/films';
import { Poster } from './Poster';

interface FilmStillProps {
  film: Film;
  index?: number;
  className?: string;
}

/** A locally hosted official promotional still, with a non-empty poster fallback. */
export function FilmStill({ film, index = 0, className = '' }: FilmStillProps) {
  const source = film.stillPaths[index];
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [source]);

  if (!source || failed) {
    return (
      <div className={`film-still film-still--fallback ${className}`} data-animate="still">
        <Poster film={film} />
      </div>
    );
  }

  return (
    <figure className={`film-still ${className}`} data-animate="still">
      <img
        data-src={`${import.meta.env.BASE_URL}${source.replace(/^\//, '')}`}
        data-animate="still-image"
        alt={`Official promotional still for ${film.title} (${film.year}), directed by ${film.director}`}
        width="1600"
        height="900"
        draggable="false"
        onError={() => setFailed(true)}
      />
      <span className="film-still__perforation" aria-hidden="true" />
      <figcaption className="film-still__caption">
        <span>OFFICIAL PROMOTIONAL STILL</span>
        <span>FRAME {String(film.rank).padStart(2, '0')} / 10</span>
      </figcaption>
    </figure>
  );
}
