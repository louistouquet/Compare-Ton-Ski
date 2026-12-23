// Regenerates data.js from the checked records: node maquettes/build-data.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const dir = new URL('../data/skis/', import.meta.url);
const skis = readdirSync(dir)
  .map((file) => JSON.parse(readFileSync(new URL(file, dir), 'utf8')))
  .sort((a, b) => `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`));
writeFileSync(new URL('data.js', import.meta.url), `window.SKIS = ${JSON.stringify(skis)};\n`);
