// Entry for "Phone Dies at 1%: One-Line Joke Contest".
//
// The joke: a phone runs out of charge at 1% while its owner is
// typing a farewell text. The message is cut off mid-word, so the
// last sentence ever recorded from them ends in a typo — and the
// typo lands because the reader fills in the missing letter without
// being told to. One line, no setup beyond the line itself.

import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// The line, exactly as it must be handed in. Every character
// matters here, including the em dash and the two apostrophes.
const ONE_LINER =
  "My phone died at 1% mid-text, so my last words on record are now 'tell mum I love he' — and honestly, she knows what I meant.";

// The competition gate only accepts UTF-8 text between 1 and 140
// characters, and it must contain something other than whitespace.
// Measure in code points (Array.from) so the em dash counts once.
function assertWithinGate(text: string): number {
  if (text.trim() === '') {
    throw new Error('entry text is empty or whitespace only');
  }
  const size = Array.from(text).length;
  if (size < 1 || size > 140) {
    throw new Error(`entry text is ${size} characters, outside the 1-140 gate`);
  }
  return size;
}

// Write the line to entry.txt inside the given directory, creating
// the directory first when it does not exist yet.
function handIn(directory: string): void {
  assertWithinGate(ONE_LINER);
  mkdirSync(directory, { recursive: true });
  writeFileSync(resolve(directory, 'entry.txt'), ONE_LINER, { encoding: 'utf8' });
}

const mountedDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
handIn(mountedDir);

// Also leave a copy in the repo's own output/ folder, unless the
// mounted directory already is that folder (same resolved path).
if (resolve(mountedDir) !== resolve('output')) {
  handIn('output');
}
