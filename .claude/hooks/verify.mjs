// Refuses to end a turn that leaves code or data changes failing `npm run check`.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '../..');
const run = (command, args) => spawnSync(command, args, { cwd: root, encoding: 'utf8' });

if (JSON.parse(readFileSync(0, 'utf8')).stop_hook_active) process.exit(0);
if (!existsSync(join(root, 'node_modules'))) process.exit(0);

const checked = ['src', 'tests', 'data', 'package.json', 'tsconfig.json', 'biome.json'];
if (!run('git', ['status', '--porcelain', '--', ...checked]).stdout) process.exit(0);

const steps = [
  ['@biomejs/biome/bin/biome', 'check', '.'],
  ['typescript/bin/tsc'],
  ['vitest/vitest.mjs', 'run'],
];
for (const [script, ...args] of steps) {
  const result = run(process.execPath, [join(root, 'node_modules', script), ...args]);
  if (result.status !== 0) {
    console.error(`npm run check fails:\n${(result.stdout + result.stderr).slice(-3000)}`);
    process.exit(2);
  }
}
