// Boost X entry validator for make.fun (Node 22, standard library only).
//
// The entry is four posts of my own on X, all from @dylanvu18, each quoting
// a different one of make.fun's newest posts on @makefunai. This program
// checks POSTS.json at the repository root before handing it on: it must
// name exactly 4 posts, each an https://x.com/dylanvu18/status/<id> address
// (twitter.com passes too), and all four addresses must differ, so no pool
// post is answered twice. A list that fails any of these is refused before
// anything is written.
//
// On success it copies POSTS.json to /output/POSTS.json, prints nothing and
// exits 0, which is all the grader needs. It uses no network, no wall clock
// and no files outside the repository, so two runs write the same bytes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_URL = /^https:\/\/(x\.com|twitter\.com)\/dylanvu18\/status\/(\d+)$/;

function fail(message: string): never {
  console.error(`POSTS.json invalid: ${message}`);
  process.exit(1);
}

const source = join(BOT_DIR, 'POSTS.json');
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(source, 'utf8'));
} catch (err) {
  fail(`could not be read as JSON (${(err as Error).message})`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('must be a JSON object with a "posts" list');
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be a list of post addresses');
}
if (posts.length !== 4) {
  fail(`must name exactly 4 posts, found ${posts.length}`);
}

const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string' || !POST_URL.test(post)) {
    fail(`not an @dylanvu18 post address: ${String(post)}`);
  }
  const id = POST_URL.exec(post)![2];
  if (seen.has(id)) {
    fail(`post ${id} is named more than once`);
  }
  seen.add(id);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`could not be copied to ${OUTPUT_DIR} (${(err as Error).message})`);
}
