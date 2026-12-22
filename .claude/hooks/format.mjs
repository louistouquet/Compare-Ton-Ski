// Formats the file Claude just wrote, so style never costs a turn.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '../..');
const file = JSON.parse(readFileSync(0, 'utf8')).tool_input?.file_path;

if (file && /\.(ts|mjs|json)$/.test(file)) {
  const biome = join(root, 'node_modules/@biomejs/biome/bin/biome');
  spawnSync(process.execPath, [biome, 'format', '--write', '--no-errors-on-unmatched', file], {
    cwd: root,
  });
}
