// Entry program for the make.fun bounty "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261202-0800).
//
// The entry itself is the X post: this repository's POST.json names the post's
// address, and this program's only job is to copy POST.json from the
// repository root to the output directory, where the house reads it and
// checks the post (its native video, its text, its play code) on X.
// Node 22, standard library only: no network, no clock, no files outside
// the repository. On success it prints nothing.
//
// Local check (the way the grader runs it):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Read POST.json first so a malformed entry fails loudly here, with a clear
// message, instead of silently handing the grader a broken file.
const postPath = join(BOT_DIR, 'POST.json');
let post: unknown;
try {
  post = JSON.parse(readFileSync(postPath, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read as JSON from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof post !== 'object' || post === null || typeof (post as { url?: unknown }).url !== 'string') {
  console.error('POST.json must be a JSON object with a string "url" field.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// The grader runs this program twice and requires both runs to write the
// same bytes, so verify the copy landed byte for byte before finishing.
const written = readFileSync(join(OUTPUT_DIR, 'POST.json'));
const source = readFileSync(postPath);
if (!written.equals(source)) {
  console.error('POST.json copy mismatch: output differs from the repository file.');
  process.exit(1);
}
