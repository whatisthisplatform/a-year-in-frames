export interface Film {
  id: string;
  rank: number;
  title: string;
  originalTitle?: string;
  year: number;
  director: string;
  country: string;
  runtime?: string;
  posterPath: string;
  stillPaths: string[];
  neutralDescription: string;
  personalImpression: string;
  /** Additional supplied personal context, kept separate from the main slide quotation. */
  personalContext?: string;
  sourceUrls: string[];
  posterSourceUrl: string;
  artworkCredit: string;
}

export const films: Film[] = [
  {
    id: 'chinas',
    rank: 1,
    title: 'Chinas',
    year: 2023,
    director: 'Arantxa Echevarría',
    country: 'Spain',
    runtime: '118 min',
    posterPath: 'images/posters/01-chinas.webp',
    stillPaths: ['images/films/chinas/01-cinema-usera.webp'],
    neutralDescription:
      'Three girls of Chinese origin in Madrid navigate family, belonging, identity, and social integration in distinctly different ways.',
    personalImpression:
      "I don't need your apologies. I just can't forgive you. You are so pitiable and so hateful. I am my own gift.",
    sourceUrls: [
      'https://www.acontracorrientefilms.com/movie/chinas',
      'https://latidofilms.com/films/chinas/',
      'https://www.sansebastianfestival.com/2023/sections_and_films/7/710381/in',
    ],
    posterSourceUrl: 'https://www.acontracorrientefilms.com/movie/chinas',
    artworkCredit: 'A Contracorriente Films official key art',
  },
  {
    id: 'burning',
    rank: 2,
    title: 'Burning',
    originalTitle: '버닝',
    year: 2018,
    director: 'Lee Chang-dong',
    country: 'South Korea',
    runtime: '148 min',
    posterPath: 'images/posters/02-burning.webp',
    stillPaths: ['images/films/burning/01-haemi.webp'],
    neutralDescription:
      'A young man’s encounter with an old acquaintance and an enigmatic newcomer develops into an unsettling mystery.',
    personalImpression:
      'Jong-su, when you said I looked like a prostitute when I smiled, I felt like a useless little greenhouse, with one corner gently set on fire by you. I thought you would be the well water that could save me, but there was nothing in the well. And suddenly, I found myself crying alone, as if I had walked all the way to the end of the world.',
    sourceUrls: [
      'https://www.festival-cannes.com/en/f/burning/',
      'https://assets.ctfassets.net/22n7d68fswlw/5aj4WuKmkguck0ocOuSei6/98186863c074fbd0e9e9ca0256d00ca4/burning_presskit.pdf',
    ],
    posterSourceUrl: 'https://www.impawards.com/intl/south_korea/2018/beoning.html',
    artworkCredit: 'Official South Korean theatrical poster via IMP Awards',
  },
  {
    id: 'disclosure-day',
    rank: 3,
    title: 'Disclosure Day',
    year: 2026,
    director: 'Steven Spielberg',
    country: 'United States',
    runtime: '146 min',
    posterPath: 'images/posters/03-disclosure-day.webp',
    stillPaths: ['images/films/disclosure-day/01-daniel-house.webp'],
    neutralDescription:
      'A science-fiction thriller about the public discovery of extraterrestrial life and the human consequences of confronting the unknown.',
    personalImpression:
      'I was moved by the private and singular experiences of each person. When confronted with fear and the unknown, whatever our position, it is the moments that accumulate, frame by frame, that ultimately shape our instincts and judgments.',
    personalContext:
      'Two and a half hours passed in an instant. I laughed, I cried, I covered my ears, I felt astonished, and then I sat in silence. What stayed with me was the call to listen—and the possibility of understanding another person without necessarily agreeing with them.',
    sourceUrls: [
      'https://amblin.com/movie/disclosure-day/',
      'https://www.universalpicturesathome.com/movies/disclosure-day',
    ],
    posterSourceUrl: 'https://www.universalpicturesathome.com/movies/disclosure-day',
    artworkCredit: 'Universal Pictures official key art',
  },
  {
    id: 'possible-love',
    rank: 4,
    title: 'Possible Love',
    originalTitle: '가능한 사랑',
    year: 2026,
    director: 'Lee Chang-dong',
    country: 'South Korea',
    runtime: '164 min',
    posterPath: 'images/posters/04-possible-love.webp',
    stillPaths: ['images/films/possible-love/01-courtyard.webp'],
    neutralDescription:
      'Two married couples from contrasting circumstances become connected through a documentary project, exposing hidden desires and tensions.',
    personalImpression: 'One who knows how to appreciate poetry, but not people.',
    sourceUrls: [
      'https://www.possiblelovefilm.com/synopsis/',
      'https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20254904',
      'https://about.netflix.com/en/news/possible-love-premieres-november-6',
    ],
    posterSourceUrl: 'https://www.impawards.com/intl/south_korea/2026/ganeunghan_sarang_ver2.html',
    artworkCredit: 'Official South Korean main poster via IMP Awards',
  },
  {
    id: 'animal-kingdom',
    rank: 5,
    title: 'The Animal Kingdom',
    originalTitle: 'Le Règne animal',
    year: 2023,
    director: 'Thomas Cailley',
    country: 'France / Belgium',
    runtime: '130 min',
    posterPath: 'images/posters/05-animal-kingdom.webp',
    stillPaths: ['images/films/animal-kingdom/01-emile-forest.webp'],
    neutralDescription:
      'In a world where some people transform into animal-like beings, a father and son confront change, fear, and belonging.',
    personalImpression:
      'Having lost everything, Émile is forced into freedom—but this is hardly freedom. Everything around him appears unchanged, yet begins to feel strange and frightening. The film captures alienation with extraordinary vividness.',
    sourceUrls: [
      'https://www.metropolefilms.com/index.php?lang=EN',
      'https://www.torinofilmfest.org/en/41-torino-film-festival/film/le-r%C3%88gne-animal/52438/',
    ],
    posterSourceUrl: 'https://www.impawards.com/intl/france/2023/le_regne_animal.html',
    artworkCredit: 'Official French theatrical poster, design RYSK, via IMP Awards',
  },
  {
    id: 'dreams',
    rank: 6,
    title: 'Dreams',
    originalTitle: 'Drømmer',
    year: 2024,
    director: 'Dag Johan Haugerud',
    country: 'Norway',
    runtime: '110 min',
    posterPath: 'images/posters/06-dreams.webp',
    stillPaths: [
      'images/films/dreams/01-conversation.webp',
      'images/films/dreams/02-three-generations.webp',
    ],
    neutralDescription:
      'A teenager’s intense infatuation and her writing reverberate through the perspectives of her mother and grandmother.',
    personalImpression:
      'I think it is an exceptional film. Only someone with cultural depth and an alert, intelligent mind could make something like this. The dialogue is excellent. Each segment feels precisely composed, with a satisfying length and narrative rhythm. I love this unpretentious kind of expression: everything is simply laid on the table, and we are left to consider it calmly, on its own terms.',
    sourceUrls: ['https://www.nfi.no/en/films/drommer'],
    posterSourceUrl: 'https://www.impawards.com/intl/norway/2024/drommer_ver3.html',
    artworkCredit: 'Official theatrical poster, design Bobo Creative, via IMP Awards',
  },
  {
    id: 'dancer-in-the-dark',
    rank: 7,
    title: 'Dancer in the Dark',
    year: 2000,
    director: 'Lars von Trier',
    country: 'Denmark',
    runtime: '139 min',
    posterPath: 'images/posters/07-dancer-in-the-dark.webp',
    stillPaths: ['images/films/dancer-in-the-dark/01-selma.webp'],
    neutralDescription:
      'Selma, a Czech immigrant and factory worker, finds refuge in her love of musicals while facing a devastating personal struggle.',
    personalImpression: 'Selma, I hate you. But I hate everyone else even more.',
    sourceUrls: [
      'https://www.festival-cannes.com/en/f/dancer-in-the-dark/',
      'https://www.isabellafilms.com/dancer-in-the-dark',
    ],
    posterSourceUrl: 'https://www.themoviedb.org/movie/16-dancer-in-the-dark/images/posters',
    artworkCredit: 'Official US key art via TMDB poster archive',
  },
  {
    id: 'the-big-blue',
    rank: 8,
    title: 'The Big Blue',
    originalTitle: 'Le Grand Bleu',
    year: 1988,
    director: 'Luc Besson',
    country: 'France',
    runtime: '138 min (version-dependent)',
    posterPath: 'images/posters/08-the-big-blue.webp',
    stillPaths: ['images/films/the-big-blue/01-jacques-joanna.webp'],
    neutralDescription:
      'Two lifelong friends and free divers inhabit a world shaped by the sea, rivalry, friendship, and the limits of belonging on land.',
    personalImpression:
      "So Joanna was the dolphin, and Jacques was the sea. The dolphin longed to follow the sea; Enzo, meanwhile, was a call—a signal that had echoed in Jacques's heart since he was young.",
    sourceUrls: [
      'https://www.gaumont.com/en/movie/the-big-blue',
      'https://www.affrenchfilmfestival.org/film/the-big-blue',
    ],
    posterSourceUrl: 'https://www.impawards.com/1988/big_blue_ver4.html',
    artworkCredit: 'Official theatrical key art via IMP Awards',
  },
  {
    id: 'ben-hur',
    rank: 9,
    title: 'Ben-Hur',
    year: 1959,
    director: 'William Wyler',
    country: 'United States',
    runtime: '212 min (catalogue runtime; versions vary)',
    posterPath: 'images/posters/09-ben-hur.webp',
    stillPaths: ['images/films/ben-hur/01-chariot.webp'],
    neutralDescription:
      'A Jewish prince’s story of betrayal, enslavement, revenge, and spiritual change unfolds on an epic historical scale.',
    personalImpression:
      'Messala was simply a Ben-Hur without Jesus: a Ben-Hur not even granted a family history; a dying Ben-Hur denied redemption; a Ben-Hur who tried to remain loyal both to friendship and to the Empire, only to be reduced to a general consumed by ambition; a Ben-Hur who lost everything; a Ben-Hur who was simply unlucky; a Ben-Hur who could neither win the love of the person he loved nor even be acknowledged by them.',
    sourceUrls: [
      'https://catalog.afi.com/Film/52827-BEN-HUR',
      'https://www.bfi.org.uk/film/d34d2de9-2e5a-5a32-8c5f-bdf202eb3cbf/ben-hur',
    ],
    posterSourceUrl: 'https://www.impawards.com/1959/ben_hur.html',
    artworkCredit: 'Original theatrical poster, illustration Joseph Smith, via IMP Awards',
  },
  {
    id: 'buddy',
    rank: 10,
    title: 'Buddy',
    year: 2026,
    director: 'Casper Kelly',
    country: 'United States',
    runtime: '96 min',
    posterPath: 'images/posters/10-buddy.webp',
    stillPaths: ['images/films/buddy/01-buddy-and-child.webp'],
    neutralDescription:
      'Children trapped inside a seemingly cheerful television programme discover the sinister side of its beloved host.',
    personalImpression:
      'Buddy is a man, a husband, and a father; but also a figure shaped by childhood fear, loneliness, and an unsettled consciousness.',
    sourceUrls: [
      'https://www.metropolefilms.com/index.php?lang=EN',
      'https://tv.apple.com/us/movie/buddy/umc.cmc.73vxart76v0s9i3ghtmf6m3f4',
      'https://www.impawards.com/2026/buddy.html',
    ],
    posterSourceUrl: 'https://www.impawards.com/2026/buddy.html',
    artworkCredit: 'Official theatrical poster, design LEROY & ROSE, via IMP Awards',
  },
];

export const chapterRankPairs = [
  [10, 9],
  [8, 7],
  [6, 5],
  [4, 3],
  [2, 1],
] as const;

export const chapters = chapterRankPairs.map((pair) =>
  pair.map((rank) => {
    const film = films.find((item) => item.rank === rank);
    if (!film) throw new Error(`Missing film at rank ${rank}`);
    return film;
  }),
);

/** Zero-based Reveal.js slide index for each film's two-film chapter. */
export const slideIndexForRank = (rank: number): number => {
  const chapterIndex = chapterRankPairs.findIndex((pair) =>
    (pair as readonly number[]).includes(rank),
  );
  return chapterIndex < 0 ? 2 : chapterIndex + 3;
};

export const SLIDE_COUNT = 12;
export const CLOSING_SLIDE_INDEX = 10;

export const slideLabels = [
  'Opening',
  'A small year-end ritual',
  'The ten-film index',
  'Frames 10 + 09',
  'Frames 08 + 07',
  'Frames 06 + 05',
  'Frames 04 + 03',
  'Frames 02 + 01',
  'The list as a whole',
  'What stayed with me',
  'A New Year toast',
  'Film credits',
];
