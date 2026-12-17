// boost-x-1217: entry program for make.fun's "Boost make.fun's newest posts on X"
// bounty (boost-x-daily-20261216-2000), Node 22, standard library only.
//
// The entry itself is the four X quote posts listed in POSTS.json: each one quotes
// a different @makefunai post from the pool (at or after floor post
// 2130763312912814529), was posted from the single public account @wangbigzai,
// carries make.fun / @makefunai and the play code makefun-nettle-sweater-drum in
// its own words, and the same account liked each @makefunai post it answers.
// The score comes from those posts' reposts, quotes and likes on X, read by the
// house through FxTwitter; nothing this program writes is scored.
//
// All this program has to do is validate the post list and copy it to the
// grader's output directory, finishing with exit code 0 and writing the same
// bytes on both of its runs. It takes no environment secrets, makes no network
// request, reads no clock, and never deletes anything inside the output
// directory: it only creates the directory if needed and writes POSTS.json
// into it. It never deletes anything, and it takes no environment secrets:
// paths are plain literals and the repo directory is resolved from this
// script's own location, never from process.env.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The repository root is the directory this script ships in (/bot in the
// grader, the checkout directory when run locally). The output directory is
// the grader's /output mount, given as a plain literal.
const REPO_DIR = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = '/output';
const POSTS_FILE = 'POSTS.json';

const postsPath = join(REPO_DIR, POSTS_FILE);
const raw = readFileSync(postsPath, 'utf8');
const data = JSON.parse(raw);

if (!data || !Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 post addresses under "posts"');
  process.exit(1);
}

for (const url of data.posts) {
  // The brief accepts the same address on x.com or twitter.com, so both
  // hosts pass; anything else (or a non-numeric id) fails the entry early.
  if (typeof url !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(url)) {
    console.error(`Not a valid X post address: ${url}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(postsPath, join(OUTPUT_DIR, POSTS_FILE));
