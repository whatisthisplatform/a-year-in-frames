import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const outputDir = path.join(root, 'public', 'audio');
await mkdir(outputDir, { recursive: true });

const assets = [
  {
    file: 'background.mp3',
    url: 'https://assets.mixkit.co/music/168/168.mp3',
    title: 'Staring at the Night Sky',
    artist: 'Alejandro Magaña (A. M.)',
    page: 'https://mixkit.co/free-stock-music/staring-at-the-night-sky',
    license: 'Mixkit Stock Music Free License',
  },
  {
    file: 'film-advance.mp3',
    url: 'https://assets.mixkit.co/active_storage/sfx/3012/3012-preview.mp3',
    title: 'Explainer video foley projector hybrid film antique fade pitch bend',
    artist: 'Mixkit contributor (not individually identified on the library page)',
    page: 'https://mixkit.co/free-sound-effects/movie-projector/',
    license: 'Mixkit Sound Effects Free License',
  },
  {
    file: 'chapter-swell.mp3',
    url: 'https://assets.mixkit.co/active_storage/sfx/1492/1492-preview.mp3',
    title: 'Cinematic whoosh fast transition',
    artist: 'Mixkit contributor (not individually identified on the library page)',
    page: 'https://mixkit.co/free-sound-effects/cinematic-whoosh-fast-transition',
    license: 'Mixkit Sound Effects Free License',
  },
];

for (const asset of assets) {
  const response = await fetch(asset.url, { headers: { 'user-agent': 'Mozilla/5.0' } });
  if (!response.ok) throw new Error(`${asset.title}: HTTP ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < 1000 || (bytes[0] !== 0xff && bytes.toString('ascii', 0, 3) !== 'ID3')) {
    throw new Error(`${asset.title}: response does not look like an MP3 (${bytes.length} bytes)`);
  }
  await writeFile(path.join(outputDir, asset.file), bytes);
  console.log(`${asset.file}: ${bytes.length.toLocaleString()} bytes — ${asset.title} — ${asset.license}`);
}
