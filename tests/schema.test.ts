import { expect, test } from 'vitest';
import { bindingSchema, skiSchema } from '../src/schema';

const radius = {
  origin: 'manufacturer',
  value: 18,
  source: 'https://example.com/ski',
  retrievedOn: '2026-12-22',
};
const ski = (specs: object) => ({
  id: 'brand-model',
  brand: 'Brand',
  model: 'Model',
  specs,
  sizes: [{ lengthCm: 180, specs: {} }],
});
const accepts = (specs: object) => skiSchema.safeParse(ski(specs)).success;

test('accepts a sourced value and a missing one', () => {
  expect(accepts({ sidecutRadiusM: radius })).toBe(true);
  expect(accepts({})).toBe(true);
});

test('rejects a manufacturer value without its source', () => {
  const { source, ...unsourced } = radius;
  expect(accepts({ sidecutRadiusM: unsourced })).toBe(false);
});

test('rejects an estimate that hides its uncertainty', () => {
  const estimate = { origin: 'estimated', value: 18, method: 'fit from sidecut' };
  expect(accepts({ sidecutRadiusM: estimate })).toBe(false);
  expect(accepts({ sidecutRadiusM: { ...estimate, uncertainty: 2 } })).toBe(true);
});

test('rejects a weight that does not say what was weighed', () => {
  expect(accepts({ weight: { ...radius, value: { grams: 2050 } } })).toBe(false);
});

test('rejects misspelled fields instead of dropping them', () => {
  expect(accepts({ sidecutRadius: radius })).toBe(false);
});

test('rejects an inverted release range', () => {
  const binding = (min: number, max: number) => ({
    id: 'brand-binding',
    brand: 'Brand',
    model: 'Binding',
    specs: { releaseRange: { ...radius, value: { min, max } } },
  });
  expect(bindingSchema.safeParse(binding(4, 13)).success).toBe(true);
  expect(bindingSchema.safeParse(binding(13, 4)).success).toBe(false);
});
