// Last Cloud Over Juniper Valley — pitch entry for The Hundred-Play Pitch Jam.
// Writes the four-line pitch to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).
// Deterministic: no input, no network, no randomness — two runs, same bytes.
// Format per RULES: exactly four lines (Name / Hook / Core loop / Why replay),
// at most 120 words / 800 characters, plain text.
import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const pitch = [
  'Last Cloud Over Juniper Valley',
  'You are the last cloud in a drought — every drop you shed is a choice between saving a farm and surviving the sun.',
  'In the first 30 seconds you drift over thirsty fields, rain on the driest crops, dodge sunbeams that shrink you, and gather mist to grow back.',
  'Each run reshuffles the valley\u2019s fields, wind gusts, and sun patterns, so no two droughts play the same — and every farm you save is remembered in the next run.',
].join('\n') + '\n';

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, pitch, 'utf8');
