import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import sharp from 'sharp';

const execFileAsync = promisify(execFile);

const root = path.resolve(import.meta.dirname, '..');
const originalDir = path.join(root, 'assets', 'posters', 'original');
const outputDir = path.join(root, 'public', 'images', 'posters');

const posters = [
  {
    rank: 1,
    slug: 'chinas',
    pageUrl: 'https://www.acontracorrientefilms.com/movie/chinas',
    directUrl: 'https://cdnstatic.usheru.com/img/channels/www.acontracorrientefilms.com/movie-custom/chinas_c950f5e2-0339-4a19-81a2-fa36a3ec729ajpg',
    credit: 'A Contracorriente Films official Spanish key art',
  },
  {
    rank: 2,
    slug: 'burning',
    pageUrl: 'https://www.impawards.com/intl/south_korea/2018/beoning.html',
    credit: 'Official South Korean theatrical poster via IMP Awards',
  },
  {
    rank: 3,
    slug: 'disclosure-day',
    pageUrl: 'https://www.universalpicturesathome.com/movies/disclosure-day',
    directUrl: 'https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/bltfe1120c6725356ef/6a5eb43e63b9d8629897aa4e/DisclosureDay_keyart_poster_2000x3000.jpg',
    credit: 'Universal Pictures official key art',
  },
  {
    rank: 4,
    slug: 'possible-love',
    pageUrl: 'https://www.impawards.com/intl/south_korea/2026/ganeunghan_sarang_ver2.html',
    credit: 'Official South Korean main poster via IMP Awards',
  },
  {
    rank: 5,
    slug: 'animal-kingdom',
    pageUrl: 'https://www.impawards.com/intl/france/2023/le_regne_animal.html',
    credit: 'Official French theatrical poster, design RYSK, via IMP Awards',
  },
  {
    rank: 6,
    slug: 'dreams',
    pageUrl: 'https://www.impawards.com/intl/norway/2024/drommer_ver3.html',
    credit: 'Official theatrical poster, design Bobo Creative, via IMP Awards',
  },
  {
    rank: 7,
    slug: 'dancer-in-the-dark',
    pageUrl: 'https://www.themoviedb.org/movie/16-dancer-in-the-dark/images/posters',
    directUrl: 'https://image.tmdb.org/t/p/original/pWzOfTJRZHPNO1VNrMnNFqRcJwg.jpg',
    credit: 'Official US key art via TMDB poster archive',
  },
  {
    rank: 8,
    slug: 'the-big-blue',
    pageUrl: 'https://www.impawards.com/1988/big_blue_ver4.html',
    credit: 'Official theatrical key art via IMP Awards',
  },
  {
    rank: 9,
    slug: 'ben-hur',
    pageUrl: 'https://www.impawards.com/1959/ben_hur.html',
    credit: 'Original theatrical poster, illustration Joseph Smith, via IMP Awards',
  },
  {
    rank: 10,
    slug: 'buddy',
    pageUrl: 'https://www.impawards.com/2026/buddy.html',
    credit: 'Official theatrical poster, design LEROY & ROSE, via IMP Awards',
  },
];

async function fetchChecked(url) {
  const response = await fetch(url, {
    headers: { 'user-agent': 'Mozilla/5.0 (compatible; ClassroomPresentationAssetFetcher/1.0)' },
  });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`);
  return response;
}

async function downloadImage(url) {
  const { stdout } = await execFileAsync(
    'curl.exe',
    ['--location', '--fail', '--silent', '--show-error', '--retry', '8', '--retry-all-errors', '--retry-delay', '3', '--connect-timeout', '25', '--speed-time', '60', '--speed-limit', '1000', '--max-time', '420', url],
    { encoding: 'buffer', maxBuffer: 50 * 1024 * 1024 },
  );
  return stdout;
}

async function resolveImpImage(pageUrl) {
  const pageResponse = await fetchChecked(pageUrl);
  const html = await pageResponse.text();
  const sizePages = [...html.matchAll(/href\s*=\s*["']?([^\s>"']+_(?:xxlg|xlg)\.html)/gi)]
    .map((match) => new URL(match[1].replaceAll('"', ''), pageUrl).href);
  const uniqueSizes = [...new Set(sizePages)];
  const preferred = uniqueSizes.find((url) => url.includes('_xlg.html')) ?? uniqueSizes[0];

  if (preferred) {
    const sizeResponse = await fetchChecked(preferred);
    const sizeHtml = await sizeResponse.text();
    const imagePath = sizeHtml.match(/<img[^>]+src\s*=\s*["']?(posters\/[^\s>"']+)/i)?.[1];
    if (!imagePath) throw new Error(`No full-size poster image found at ${preferred}`);
    return new URL(imagePath, preferred).href;
  }

  const imagePath = html.match(/<img[^>]+src\s*=\s*["']?(posters\/[^\s>"']+)/i)?.[1];
  if (!imagePath) throw new Error(`No poster image found at ${pageUrl}`);
  return new URL(imagePath, pageUrl).href;
}

await mkdir(originalDir, { recursive: true });
await mkdir(outputDir, { recursive: true });

const register = await Promise.all(posters.map(async (poster) => {
  const baseName = `${String(poster.rank).padStart(2, '0')}-${poster.slug}`;
  const originalPath = path.join(originalDir, `${baseName}.jpg`);
  const outputPath = path.join(outputDir, `${baseName}.webp`);
  const thumbPath = path.join(outputDir, `${baseName}-thumb.webp`);

  const imageUrl = poster.directUrl ?? (await resolveImpImage(poster.pageUrl));

  let input;
  let reused = false;
  try {
    await access(originalPath);
    const candidate = await readFile(originalPath);
    const candidateMeta = await sharp(candidate).metadata();
    if (candidateMeta.format === 'jpeg' && candidateMeta.width && candidateMeta.height && candidate.length > 50_000) {
      input = candidate;
      reused = true;
    }
  } catch {
    // No usable original yet; fetch it below.
  }

  if (!input) input = await downloadImage(imageUrl);

  await writeFile(originalPath, input);
  const image = sharp(input, { failOn: 'error' });
  const metadata = await image.metadata();
  if (!metadata.width || !metadata.height) throw new Error(`Unreadable image dimensions: ${imageUrl}`);
  if (reused) {
    console.log(`#${poster.rank} ${poster.slug}: reusing original (${metadata.width}×${metadata.height})`);
  }

  await image
    .clone()
    .rotate()
    .resize({ width: 1000, height: 1500, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 88, effort: 5 })
    .toFile(outputPath);
  await image
    .clone()
    .rotate()
    .resize({ width: 360, height: 540, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80, effort: 4 })
    .toFile(thumbPath);

  console.log(`#${poster.rank} ${poster.slug}: ${metadata.width}×${metadata.height} — ${imageUrl}`);
  return {
    ...poster,
    imageUrl,
    downloaded: new Date().toISOString().slice(0, 10),
    original: path.relative(root, originalPath).replaceAll('\\', '/'),
    optimized: path.relative(root, outputPath).replaceAll('\\', '/'),
    width: metadata.width,
    height: metadata.height,
    usageStatus: 'Official promotional artwork archived for this private classroom deck; rights remain with the respective rightsholders. Redistribution/permission has not been independently cleared.',
  };
}));

await writeFile(
  path.join(root, 'assets', 'posters', 'sources.json'),
  `${JSON.stringify(register, null, 2)}\n`,
  'utf8',
);
