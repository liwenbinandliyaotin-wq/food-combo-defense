// Defend Your Weirdest Food Combo in One Line — entrypoint.
// Node 22, standard library only.
//
// The finished defense lives in entry.txt next to this file. This program
// reads it, strips the trailing newline the editor leaves behind, checks
// the gate (1-199 characters, not blank, no control characters), and writes
// the exact same text to <output dir>/entry.txt. The defense sits exactly
// on the gate's edge at 199 characters, so the length check runs before any
// write and the log prints both the character and byte counts — the scorer
// counts characters, and the two agree here because the line is pure ASCII.
// The output dir comes from MAKEFUN_OUTPUT_DIR and falls back to /output,
// so the judge always reads the same 199 characters.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && wc -c out/entry.txt

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_CHARS = 199;

type Defense = { line: string; chars: number; bytes: number };

function loadDefense(): Defense {
  const here = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(here, 'entry.txt'), 'utf8');
  const line = raw.replace(/\r?\n$/, '');
  if (line.trim().length === 0) {
    throw new Error('entry.txt is blank, nothing to defend');
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`defense must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(line)) {
    throw new Error('defense must be plain text, no control characters');
  }
  return { line, chars: line.length, bytes: Buffer.byteLength(line, 'utf8') };
}

function main(): void {
  const defense = loadDefense();
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, 'entry.txt');
  writeFileSync(target, defense.line, 'utf8');
  console.log(`wrote ${defense.chars} characters (${defense.bytes} bytes) to ${target}`);
}

main();
