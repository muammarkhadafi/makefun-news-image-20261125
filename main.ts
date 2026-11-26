// Copies the pre-drawn entry image to the grader output folder.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(destDir, { recursive: true });
const image = readFileSync(new URL('./entry.png', import.meta.url));
writeFileSync(join(destDir, 'entry.png'), image);
