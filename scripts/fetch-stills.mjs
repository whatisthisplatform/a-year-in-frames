import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const originalRoot = path.join(root, 'assets', 'stills', 'original');
const publicRoot = path.join(root, 'public', 'images', 'films');
const DATE = '2026-12-24';
const STATUS = 'Copyrighted official promotional imagery. Archived for this private educational classroom presentation; no open license is claimed. Rights remain with the respective rightsholders. Do not redistribute the original image collection or present it as unrestricted stock.';

const stills = [
  {
    rank: 1, title: 'Chinas', slug: 'chinas', name: '01-cinema-usera',
    ext: 'jpg', publisher: 'Latido Films',
    sourcePage: 'https://latidofilms.com/films/chinas/',
    imageUrl: 'https://latidofilms.com/wp-content/uploads/2023/04/07-20-CHINAS_Fotofija-Alta-7-LOW.jpg',
  },
  {
    rank: 2, title: 'Burning', slug: 'burning', name: '01-haemi',
    ext: 'jpg', publisher: 'Well Go USA Entertainment',
    sourcePage: 'https://wellgousa.com/films/burning',
    imageUrl: 'https://wellgousa.com/sites/default/files/2023-03/Burning-MysteriousKoreanDramaThriller-WellGoUSA-1340x754-3.jpg',
  },
  {
    rank: 3, title: 'Disclosure Day', slug: 'disclosure-day', name: '01-daniel-house',
    ext: 'webp', publisher: 'Universal Pictures / Amblin Entertainment',
    sourcePage: 'https://www.disclosuredaymovie.com/',
    imageUrl: 'https://www.universalpictures.com/assets/f98b7f1b-9770-4f49-9cd1-09dac2bdc092.webp',
  },
  {
    rank: 4, title: 'Possible Love', slug: 'possible-love', name: '01-courtyard',
    ext: 'jpg', publisher: 'Korean Film Council (KOFIC); underlying production rightsholders',
    sourcePage: 'https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20254904',
    imageUrl: 'https://kobis.or.kr/common/mast/movie/2026/09/7e11ee312cef40c7afc974c1ce00166a.jpg',
  },
  {
    rank: 5, title: 'The Animal Kingdom', slug: 'animal-kingdom', name: '01-emile-forest',
    ext: 'jpg', publisher: 'Torino Film Festival; underlying production/distribution rightsholders',
    sourcePage: 'https://www.torinofilmfest.org/en/41-torino-film-festival/film/le-r%C3%88gne-animal/52438/',
    imageUrl: 'https://img.gestione.torinofilmfest.org/LeRegneAnimal_OK.jpg',
  },
  {
    rank: 6, title: 'Dreams', slug: 'dreams', name: '01-conversation',
    ext: 'jpg', publisher: 'Motlys / M-Appeal',
    sourcePage: 'https://m-appeal.com/catalogue/dreams',
    imageUrl: 'https://m-appeal.com/media/pages/catalogue/dreams/367b280b65-1721216086/16-drm-ella-overbye-selome-emnetu-c-motlys-2000x1010-crop-50-50.jpg',
  },
  {
    rank: 6, title: 'Dreams', slug: 'dreams', name: '02-three-generations',
    ext: 'jpg', publisher: 'Motlys / M-Appeal',
    sourcePage: 'https://m-appeal.com/catalogue/dreams',
    imageUrl: 'https://m-appeal.com/media/pages/catalogue/dreams/90b203bce9-1739608634/04-ane-dahl-torp-ella-overbye-anne-marit-jacobsen-c-motlys-2000x1010-crop-50-50.jpg',
  },
  {
    rank: 7, title: 'Dancer in the Dark', slug: 'dancer-in-the-dark', name: '01-selma',
    ext: 'webp', publisher: 'Isabella Films',
    sourcePage: 'https://www.isabellafilms.com/dancer-in-the-dark',
    imageUrl: 'https://images.squarespace-cdn.com/content/v1/5dde4192f708ae5ab33c0cb7/1576508806177-YH2SPJK8RSPSIJ6R8GR2/MV5BODA4MTIxNjk4OV5BMl5BanBnXkFtZTcwMzA5MjY0NA%40%40._V1_SY1000_CR0%2C0%2C1570%2C1000_AL_.jpg',
  },
  {
    rank: 8, title: 'The Big Blue', slug: 'the-big-blue', name: '01-jacques-joanna',
    ext: 'jpg', publisher: 'Gaumont',
    sourcePage: 'https://www.gaumont.com/en/movie/the-big-blue',
    imageUrl: 'https://www.gaumont.com/sites/com/files/2023-02/2016-09-22_Grand%20bleu_JE_526_11.jpg',
  },
  {
    rank: 9, title: 'Ben-Hur', slug: 'ben-hur', name: '01-chariot',
    ext: 'jpeg', publisher: 'BFI image archive; underlying film rightsholders',
    sourcePage: 'https://www.bfi.org.uk/film/d34d2de9-2e5a-5a32-8c5f-bdf202eb3cbf/ben-hur',
    imageUrl: 'https://core-cms.bfi.org.uk/sites/default/files/styles/responsive/public/2021-05/ben-hur-1959-charlton-heston-chariot-race.jpeg/1920x1080-cropped/ben-hur-1959-charlton-heston-chariot-race.jpeg',
  },
  {
    rank: 10, title: 'Buddy', slug: 'buddy', name: '01-buddy-and-child',
    ext: 'jpeg', publisher: 'Roadside Attractions / Mongrel Media',
    sourcePage: 'https://mongrelmedia.com/index.php/filmlink?id=328f246d-cb7b-f111-ba61-0efdbb9167fd&type=cs',
    imageUrl: 'https://cdn.filmtrackonline.com/mongrelmedia/starcm_vault_root/images/%7B328f246d-cb7b-f111-ba61-0efdbb9167fd%7D/Buddy_FG_01063602_e6e78478cd_%7B5ee3420b-3690-f111-ba61-0efdbb9167fd%7D.jpeg',
  },
];

async function exists(file) {
  try { await access(file); return true; } catch { return false; }
}

const register = [];
for (const still of stills) {
  const originalDir = path.join(originalRoot, still.slug);
  const publicDir = path.join(publicRoot, still.slug);
  await mkdir(originalDir, { recursive: true });
  await mkdir(publicDir, { recursive: true });
  const original = path.join(originalDir, `${still.name}.${still.ext}`);
  const optimized = path.join(publicDir, `${still.name}.webp`);

  let bytes;
  if (await exists(original)) {
    bytes = await readFile(original);
  } else {
    const response = await fetch(still.imageUrl, {
      headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36' },
      signal: AbortSignal.timeout(60000),
    });
    if (!response.ok) throw new Error(`${still.title}: HTTP ${response.status} for ${still.imageUrl}`);
    bytes = Buffer.from(await response.arrayBuffer());
    await writeFile(original, bytes);
  }

  const metadata = await sharp(bytes).metadata();
  if (!metadata.width || metadata.width < 900) {
    throw new Error(`${still.title}: image is missing or too small (${metadata.width}x${metadata.height})`);
  }
  await sharp(bytes)
    .resize({ width: 1920, height: 1080, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(optimized);

  register.push({
    rank: still.rank,
    title: still.title,
    original: path.relative(root, original).replaceAll('\\', '/'),
    optimized: path.relative(root, optimized).replaceAll('\\', '/'),
    width: metadata.width,
    height: metadata.height,
    sourcePage: still.sourcePage,
    imageUrl: still.imageUrl,
    publisher: still.publisher,
    licenseStatus: STATUS,
    downloaded: DATE,
  });
  console.log(`${still.title}: ${metadata.width}x${metadata.height} -> ${path.relative(root, optimized)}`);
}

await mkdir(path.join(root, 'assets', 'stills'), { recursive: true });
await writeFile(path.join(root, 'assets', 'stills', 'sources.json'), JSON.stringify(register, null, 2) + '\n');

let markdown = `# Asset Sources & Usage Register\n\n`;
markdown += `Project: **A Year in Frames — Ten Films, One Personal History**  \n`;
markdown += `Download and verification date: **${DATE}**  \n\n`;
markdown += `## Usage policy\n\n${STATUS}\n\n`;
markdown += `No generative images, streaming screenshots, fan art, watermarked previews or unattributed reposts are used. Every image is downloaded locally before the presentation; the deck does not hotlink remote images at runtime.\n\n`;
markdown += `## Authentic promotional film stills (${register.length})\n\n`;
for (const item of register) {
  markdown += `### Rank ${String(item.rank).padStart(2, '0')} — ${item.title}\n\n`;
  markdown += `- Production image: \`${item.optimized}\`\n`;
  markdown += `- Preserved original: \`${item.original}\` (${item.width} × ${item.height})\n`;
  markdown += `- Official source page: ${item.sourcePage}\n`;
  markdown += `- Original image URL: ${item.imageUrl}\n`;
  markdown += `- Publisher / copyright source: ${item.publisher}\n`;
  markdown += `- License / permission status: ${item.licenseStatus}\n`;
  markdown += `- Download date: ${item.downloaded}\n\n`;
}

const posterRegisterPath = path.join(root, 'assets', 'posters', 'sources.json');
if (await exists(posterRegisterPath)) {
  const posters = JSON.parse(await readFile(posterRegisterPath, 'utf8'));
  markdown += `## Official posters (${posters.length})\n\n`;
  markdown += `The complete poster register, including dimensions and per-item status, is preserved in \`assets/posters/sources.json\`. All poster originals are in \`assets/posters/original/\`; production WebPs and thumbnails are in \`public/images/posters/\`.\n\n`;
  for (const poster of posters) {
    markdown += `### Rank ${String(poster.rank).padStart(2, '0')} — ${poster.slug}\n\n`;
    markdown += `- Production image: \`${poster.optimized}\`\n`;
    markdown += `- Preserved original: \`${poster.original}\` (${poster.width} × ${poster.height})\n`;
    markdown += `- Source page: ${poster.pageUrl}\n`;
    markdown += `- Original image URL: ${poster.imageUrl}\n`;
    markdown += `- Credit: ${poster.credit}\n`;
    markdown += `- License / permission status: ${poster.usageStatus}\n`;
    markdown += `- Download date: ${poster.downloaded}\n\n`;
  }
}

markdown += `## Audio\n\n`;
markdown += `The background track and two transition effects are locally hosted in \`public/audio/\`. Their exact asset URLs, artists, Mixkit license texts, attribution status, download date and restrictions are recorded in \`public/audio/LICENSE.txt\`.\n\n`;
markdown += `- Music: **Staring at the Night Sky** — Alejandro Magaña (A. M.), Mixkit Stock Music Free License.\n`;
markdown += `- Film-advance SFX: **Explainer video foley projector hybrid film antique fade pitch bend**, Mixkit Sound Effects Free License.\n`;
markdown += `- Closing whoosh: **Cinematic whoosh fast transition**, Mixkit Sound Effects Free License.\n\n`;
markdown += `Mixkit's official music license explicitly allows educational purposes. Its SFX license explicitly allows educational presentations. Do not redistribute the audio files as standalone stock.\n`;

await writeFile(path.join(root, 'ASSET_SOURCES.md'), markdown);
console.log(`Wrote assets/stills/sources.json and ASSET_SOURCES.md (${register.length} stills)`);
