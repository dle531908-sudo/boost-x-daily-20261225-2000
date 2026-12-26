// Copies this entry's POSTS.json from the repository root to the grader's
// output directory. Only Node built-ins, no network, no clock, same bytes
// on every run.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const repoDir = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot');
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const postsPath = join(repoDir, 'POSTS.json');

const raw = await readFile(postsPath, 'utf8');
const entry = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(entry.posts) || entry.posts.length < 1 || entry.posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 post addresses');
  process.exit(1);
}

if (entry.posts.some((url) => typeof url !== 'string' || !url.startsWith('https://x.com/'))) {
  console.error('POSTS.json contains an address that is not an X post');
  process.exit(1);
}

await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, 'POSTS.json'), raw, 'utf8');
