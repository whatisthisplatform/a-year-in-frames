import type { Film } from './films';

export const isLongImpression = (rank: number) => [2, 3, 6, 9].includes(rank);
export const isStatementImpression = (rank: number) => [1, 4, 7].includes(rank);
export const isProgressiveImpression = (rank: number) => [2, 6, 9].includes(rank);
export const showNeutralDescription = (rank: number) => [5, 8, 10].includes(rank);

const sentences = (text: string) =>
  text.match(/[^.!?]+[.!?]+/g)?.map((part) => part.trim()).filter(Boolean) ?? [text];

/**
 * Presentation-only segmentation of the supplied personal writing.
 * The source text in films.ts remains unchanged; no wording is added here.
 */
export function impressionBlocks(film: Film): string[] {
  const text = film.personalImpression.trim();
  if (film.rank === 9 || film.rank === 10) {
    return text.split(/;\s*/).map((part, index, parts) =>
      index < parts.length - 1 ? `${part};` : part,
    );
  }
  return sentences(text);
}
