import { describe, expect, it } from 'vitest';
import { chapterRankPairs, chapters, films, SLIDE_COUNT, slideIndexForRank } from './films';
import { impressionBlocks } from './impressions';

const expectedTitles = [
  'Chinas',
  'Burning',
  'Disclosure Day',
  'Possible Love',
  'The Animal Kingdom',
  'Dreams',
  'Dancer in the Dark',
  'The Big Blue',
  'Ben-Hur',
  'Buddy',
];

describe('film catalogue', () => {
  it('preserves the supplied ranking and titles', () => {
    expect(films.map((film) => film.rank)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(films.map((film) => film.title)).toEqual(expectedTitles);
  });

  it('has ten complete, locally referenced poster records', () => {
    expect(films).toHaveLength(10);
    for (const film of films) {
      expect(film.posterPath).toMatch(/^images\/posters\/\d{2}-.+\.webp$/);
      expect(film.stillPaths.length).toBeGreaterThan(0);
      for (const still of film.stillPaths) expect(still).toMatch(/^images\/films\/.+\.webp$/);
      expect(film.director.length).toBeGreaterThan(0);
      expect(film.country.length).toBeGreaterThan(0);
      expect(film.neutralDescription.length).toBeGreaterThan(0);
      expect(film.sourceUrls.length).toBeGreaterThan(0);
      expect(film.posterSourceUrl).toMatch(/^https:\/\//);
    }
  });

  it('keeps every supplied personal impression complete', () => {
    for (const film of films) expect(film.personalImpression.length).toBeGreaterThan(0);
    expect(films.find((film) => film.rank === 1)?.personalImpression).toContain('I am my own gift.');
    expect(films.find((film) => film.rank === 2)?.personalImpression).toContain('greenhouse');
    expect(films.find((film) => film.rank === 3)?.personalImpression).toContain('frame by frame');
    expect(films.find((film) => film.rank === 3)?.personalContext).toContain('Two and a half hours');
    expect(films.find((film) => film.rank === 9)?.personalImpression).toContain('a dying Ben-Hur denied redemption');
  });

  it('segments progressive passages without altering their meaning', () => {
    expect(impressionBlocks(films.find((film) => film.rank === 1)!).at(-1)).toBe('I am my own gift.');
    expect(impressionBlocks(films.find((film) => film.rank === 2)!).some((block) => block.includes('well'))).toBe(true);
    const benHur = impressionBlocks(films.find((film) => film.rank === 9)!);
    expect(benHur.length).toBe(6);
    expect(benHur[0]).toContain('Messala was simply a Ben-Hur without Jesus');
    expect(benHur.at(-1)).toContain('could neither win the love');
  });

  it('uses the supplied chapter order from rank 10 to rank 1', () => {
    expect(chapterRankPairs).toEqual([[10, 9], [8, 7], [6, 5], [4, 3], [2, 1]]);
    expect(chapters.flat().map((film) => film.rank)).toEqual([10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
  });

  it('maps every index poster to its chapter', () => {
    expect(films.map((film) => slideIndexForRank(film.rank))).toEqual([7, 7, 6, 6, 5, 5, 4, 4, 3, 3]);
    expect(SLIDE_COUNT).toBe(12);
  });
});
