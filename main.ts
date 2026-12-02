// Entry for the make.fun Boost X bounty: it hands the repository's POSTS.json
// to the grader by writing it into the output directory, then exits 0.
// Node 22, standard library only. No network, no clock, nothing outside the repo.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join as joinPath } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postsText = readFileSync(joinPath(botDir, 'POSTS.json'), 'utf8');

// Only hand over a well-formed list: an object with a posts array of addresses.
// A malformed POSTS.json fails the entry loudly instead of being copied blindly.
const parsed: unknown = JSON.parse(postsText);
if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts) ||
  !(parsed as { posts: unknown[] }).posts.every((p) => typeof p === 'string')
) {
  throw new Error('POSTS.json must be an object with a posts array of strings');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(joinPath(outDir, 'POSTS.json'), postsText);
