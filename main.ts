// Boost X entry check, written for the 2026-12-13 round.
// Reads POSTS.json from the bot directory, verifies it names one to four
// distinct X posts from a single account, then copies the file unchanged
// into the output directory so the house reads exactly what was entered.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(botDir, 'POSTS.json');

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(sourcePath, 'utf8'));
} catch (error) {
  console.error(`POSTS.json is not readable JSON: ${(error as Error).message}`);
  process.exit(1);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 posts');
  process.exit(1);
}

const addressShape = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;
const accounts = new Set<string>();
const postIds = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== 'string') {
    console.error('each post entry must be a string URL');
    process.exit(1);
  }
  const match = addressShape.exec(entry);
  if (match === null) {
    console.error(`not an X post URL: ${entry}`);
    process.exit(1);
  }
  accounts.add(match[1].toLowerCase());
  postIds.add(match[2]);
}
if (accounts.size !== 1) {
  console.error('all posts must come from one X account');
  process.exit(1);
}
if (accounts.has('makefunai')) {
  console.error('posts must not come from @makefunai itself');
  process.exit(1);
}
for (const id of postIds) {
  if (id.length < 10 || id.startsWith('0')) {
    console.error(`implausible X post id: ${id}`);
    process.exit(1);
  }
}
if (postIds.size !== posts.length) {
  console.error('posts must be distinct');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, 'POSTS.json'));
console.log(`validated ${posts.length} posts from @${[...accounts][0]}`);
