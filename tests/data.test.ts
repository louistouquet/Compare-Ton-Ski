import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { bindingSchema, skiSchema } from '../src/schema';

const catalogue = [
  ['data/skis', skiSchema],
  ['data/bindings', bindingSchema],
] as const;

describe.each(catalogue)('%s', (folder, schema) => {
  test.each(readdirSync(folder))('%s', (file) => {
    const item = schema.parse(JSON.parse(readFileSync(join(folder, file), 'utf8')));
    expect(`${item.id}.json`).toBe(basename(file));
  });
});
