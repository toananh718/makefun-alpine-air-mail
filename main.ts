// Alpine Air Mail — entry program for the make.fun best flight game bounty.
//
// Running this file hands the game in: it copies the playable static site
// (game/) and the maker's screenshots (screenshots/) into the output
// directory, then writes dossier.json there with the kit's buildDossier so
// the judges read exactly the files that were handed in.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output, which makes
// a local dry run easy:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps the bounty gate hands buildDossier. Only text_max_bytes shapes
// the dossier bytes; the rest simply refuse an entry that breaks them, so
// passing the same numbers here fails early instead of at grading time.
const gateCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

function fail(message: string): never {
  console.error(`alpine-air-mail: ${message}`);
  process.exit(1);
}

function requirePath(path: string, what: string): void {
  if (!existsSync(path)) {
    fail(`missing ${what} at ${path} — the entry is incomplete, nothing handed in`);
  }
}

function copyTree(from: string, to: string): number {
  cpSync(from, to, { recursive: true });
  let files = 0;
  for (const entry of readdirSync(to, { recursive: true })) {
    if (statSync(join(to, String(entry))).isFile()) files += 1;
  }
  return files;
}

const gameDir = join(repoRoot, 'game');
const shotsDir = join(repoRoot, 'screenshots');
requirePath(join(gameDir, 'index.html'), 'the game page game/index.html');
requirePath(shotsDir, 'the screenshots folder');

const shotNames = readdirSync(shotsDir)
  .filter((name) => /\.(png|jpe?g)$/i.test(name))
  .sort();
if (shotNames.length < 3 || shotNames.length > 4) {
  fail(`screenshots/ holds ${shotNames.length} images, the bounty wants 3 or 4`);
}

mkdirSync(outputDir, { recursive: true });
const gameFiles = copyTree(gameDir, join(outputDir, 'game'));
const shotFiles = copyTree(shotsDir, join(outputDir, 'screenshots'));

const dossier = buildDossier(outputDir, gateCaps);
const dossierBytes = Buffer.byteLength(dossier);
// The gate refuses a dossier past 1,572,864 bytes after the entry counts;
// say so here, where the maker can still shrink a screenshot, not later.
if (dossierBytes > 1572864) {
  fail(`dossier.json would be ${dossierBytes} bytes, past the gate cap of 1572864`);
}
writeFileSync(join(outputDir, 'dossier.json'), dossier);

console.log(
  `alpine-air-mail: handed in ${gameFiles} game file(s), ${shotFiles} screenshot(s) ` +
    `(${shotNames.join(', ')}), dossier.json is ${Buffer.byteLength(dossier)} bytes`,
);
