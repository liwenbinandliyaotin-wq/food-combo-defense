// Defend Your Weirdest Food Combo in One Line — entrypoint.
// Node 22, standard library only.
//
// The finished defense lives in entry.txt next to this file. This program
// reads it, strips the trailing newline the editor leaves behind, checks
// the gate (1-199 characters, not blank), and writes the exact same text to
// <output dir>/entry.txt. The output dir comes from MAKEFUN_OUTPUT_DIR and
// falls back to /output, so the judge always reads the same 199 characters.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && wc -c out/entry.txt

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_CHARS = 199;

function loadDefense(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(here, 'entry.txt'), 'utf8');
  const line = raw.replace(/\r?\n$/, '');
  if (line.trim().length === 0) {
    throw new Error('entry.txt is blank, nothing to defend');
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`defense must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  return line;
}

function main(): void {
  const line = loadDefense();
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, 'entry.txt');
  writeFileSync(target, line, 'utf8');
  console.log(`wrote ${line.length} characters to ${target}`);
}

main();
