import { useEffect, useState } from 'react';
import type { Film } from '../data/films';

interface PosterProps {
  film: Film;
  thumb?: boolean;
  className?: string;
  decorative?: boolean;
}

export function Poster({ film, thumb = false, className = '', decorative = false }: PosterProps) {
  const [failed, setFailed] = useState(false);
  const baseUrl = import.meta.env.BASE_URL;
  const posterUrl = `${baseUrl}${film.posterPath.replace(/^\//, '')}`;
  const imageUrl = thumb ? posterUrl.replace(/\.webp$/, '-thumb.webp') : posterUrl;

  useEffect(() => setFailed(false), [imageUrl]);

  return (
    <div
      className={`poster-image ${failed ? 'poster-image--missing' : ''} ${className}`}
      data-animate="poster"
    >
      {failed ? (
        <div className="poster-fallback" role="img" aria-label={`Poster unavailable for ${film.title}`}>
          <span>POSTER UNAVAILABLE</span>
          <strong>{film.title}</strong>
          <small>{film.year}</small>
        </div>
      ) : (
        <img
          data-src={imageUrl}
          alt={decorative ? '' : `Official poster for ${film.title} (${film.year}), directed by ${film.director}`}
          aria-hidden={decorative || undefined}
          width="1000"
          height="1500"
          draggable="false"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
