import { expect, test } from 'vitest';
import type { SkiProfile } from '../../src/physics/contact';
import { buildSki, type SkiShape } from '../../src/physics/profile';
import { PILOTS } from '../../src/pilots';
import { SHAPE, total } from './skis';

const NODES = 341;
function build(change: Partial<SkiShape> = {}): SkiProfile {
  const ski = buildSki({ ...SHAPE, ...change }, NODES);
  if (!ski) throw new Error('impossible ski');
  return ski;
}
/** Index of the node closest to a distance from the tail. */
const node = (ski: SkiProfile, xM: number) => Math.round((xM / ski.lengthM) * (NODES - 1));

/** Radius of the sidecut read on the outline, from three points 10 cm apart. */
function radiusAt(ski: SkiProfile, xM: number, spanM = 0.05) {
  const width = (x: number) => ski.halfWidthM[node(ski, x)] as number;
  return spanM ** 2 / (width(xM - spanM) - 2 * width(xM) + width(xM + spanM));
}

test('one radius: the outline has the published widths and that radius', () => {
  const ski = build();
  const waist = ski.halfWidthM.indexOf(Math.min(...ski.halfWidthM.slice(60, -60)));
  expect(2 * (ski.halfWidthM[waist] as number)).toBeCloseTo(SHAPE.waistWidthM, 4);
  expect(2 * Math.max(...ski.halfWidthM.slice(waist))).toBeCloseTo(SHAPE.tipWidthM, 3);
  expect(2 * Math.max(...ski.halfWidthM.slice(0, waist))).toBeCloseTo(SHAPE.tailWidthM, 3);
  for (const x of [0.5, 0.8, 1.1]) expect(radiusAt(ski, x, 0.2) / 17).toBeCloseTo(1, 1);
});

test('one radius per zone: each zone has its own, in the order of the brand', () => {
  const mantra = PILOTS[1];
  const ski = build({
    ...mantra.published,
    massKg: 1.8,
    mountM: -0.12,
    waistShiftM: 0,
    tipTaperM: 0.11,
    tailTaperM: 0.08,
    camberM: 0,
  });
  const widest = ski.lengthM - 0.11;
  expect(radiusAt(ski, ski.bootCentreM) / 13.7).toBeCloseTo(1, 0);
  expect(Math.abs(radiusAt(ski, widest - 0.05, 0.04) / 22.9 - 1)).toBeLessThan(0.15);
  expect(Math.abs(radiusAt(ski, widest - 0.16, 0.05) / 36.6 - 1)).toBeLessThan(0.15);
  expect(Math.abs(radiusAt(ski, 0.15, 0.05) / 17.9 - 1)).toBeLessThan(0.15);
});

test('a negative mount puts the boot behind the middle', () => {
  expect(build().bootCentreM).toBeCloseTo(0.85 - 0.08, 9);
});

test('camber lifts the middle, rocker lifts both ends', () => {
  const ski = build();
  const height = (x: number) => ski.baseHeightM[node(ski, x)] as number;
  expect(Math.max(...ski.baseHeightM.slice(node(ski, 0.25), node(ski, 1.35)))).toBeCloseTo(
    0.004,
    5,
  );
  expect(height(0.2)).toBeCloseTo(0, 4);
  expect(height(1.4)).toBeCloseTo(0, 4);
  expect(height(0)).toBeCloseTo(0.03, 6);
  expect(height(1.7)).toBeCloseTo(0.06, 6);
  expect(height(1.55)).toBeCloseTo(0.015, 3);
});

test('stiffness follows the measured profile: peak under the boot, softer tip than tail', () => {
  const ski = build();
  const peak = Math.max(...ski.bendingNm2);
  const relative = (share: number) =>
    (ski.bendingNm2[node(ski, ski.bootCentreM + share * ski.lengthM)] as number) / peak;
  expect(relative(0)).toBeCloseTo(1, 2);
  expect(relative(-0.234)).toBeCloseTo(0.318, 1);
  expect(relative(0.234)).toBeCloseTo(0.49, 1);
  expect(relative(-0.234)).toBeLessThan(relative(0.234) - 0.1);
  expect(180 / peak).toBeCloseTo(0.66, 1);
});

test('a higher end softness lowers the ends and keeps the mean', () => {
  const [plain, soft] = [build(), build({ endSoftness: 1.3 })];
  const ratio = (ski: SkiProfile) =>
    (ski.bendingNm2[node(ski, 1.35)] as number) / Math.max(...ski.bendingNm2);
  expect(ratio(soft) / ratio(plain) ** 1.3).toBeCloseTo(1, 1);
});

test('mass adds up, and moves to the middle when it follows stiffness', () => {
  for (const massExponent of [0, 1 / 3]) {
    const ski = build({ massExponent });
    expect((total(ski.massKgm) * ski.lengthM) / (NODES - 1)).toBeCloseTo(1.8, 9);
  }
  const even = build({ massExponent: 0 });
  const [a, b] = [node(even, 0.5), node(even, 1.3)];
  const quotient = (values: readonly number[]) => (values[a] as number) / (values[b] as number);
  expect(quotient(even.massKgm)).toBeCloseTo(quotient(even.halfWidthM), 9);
  const solid = build({ massExponent: 1 / 3 });
  expect(quotient(solid.massKgm)).toBeCloseTo(
    quotient(solid.halfWidthM) ** (2 / 3) * quotient(solid.bendingNm2) ** (1 / 3),
    9,
  );
});

test('contradictory dimensions are refused', () => {
  expect(buildSki({ ...SHAPE, radiusM: 60 })).toBeUndefined();
});
