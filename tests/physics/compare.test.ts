import { expect, test } from 'vitest';
import { compareSkis, drawSki } from '../../src/physics/compare';
import { buildSki } from '../../src/physics/profile';
import { SNOWS } from '../../src/physics/snow';
import { separate } from '../../src/physics/uncertainty';
import { PILOTS } from '../../src/pilots';

const conditions = { skierKg: 70, edgeRad: Math.PI / 4, snow: SNOWS.race };

test.each(PILOTS)('$name is rebuilt with its published widths', (pilot) => {
  for (const { ski } of drawSki(pilot, conditions, 10)) {
    const widths = ski.halfWidthM.map((half) => 2 * half);
    const middle = widths.length / 2;
    expect(Math.min(...widths.slice(10, -10))).toBeCloseTo(pilot.published.waistWidthM, 3);
    expect(Math.max(...widths.slice(middle))).toBeCloseTo(pilot.published.tipWidthM, 2);
    expect(Math.max(...widths.slice(0, middle))).toBeCloseTo(pilot.published.tailWidthM, 2);
  }
});

test('mean stiffness and mass are those asked for', () => {
  const [{ published }] = PILOTS;
  const ski = buildSki({
    ...published,
    massKg: 1.6,
    tailTaperM: 0.1,
    tipTaperM: 0.1,
    mountM: -0.07,
    camberM: 0.004,
    tipRockerM: 0.3,
    tailRockerM: 0.2,
    tipHeightM: 0.06,
    tailHeightM: 0.03,
    meanBendingNm2: 180,
    endSoftness: 1,
  });
  const total = ski?.massKgm.reduce((sum, value) => sum + value, 0) ?? 0;
  expect((total * published.lengthM) / 80).toBeCloseTo(1.6, 6);
  expect(180 / Math.max(...(ski?.bendingNm2 ?? []))).toBeCloseTo(0.66, 1);
});

test('contradictory dimensions are refused', () => {
  const [{ published }] = PILOTS;
  const shape = { ...published, radiusM: 60, massKg: 1.6, tailTaperM: 0.1, tipTaperM: 0.1 };
  const rest = { mountM: 0, camberM: 0, tipRockerM: 0.3, tailRockerM: 0.2, tipHeightM: 0.06 };
  expect(
    buildSki({ ...shape, ...rest, tailHeightM: 0.03, meanBendingNm2: 180, endSoftness: 1 }),
  ).toBeUndefined();
});

test('a ski compared with itself is never told apart', () => {
  const { findings } = compareSkis([PILOTS[0], PILOTS[0]], conditions, 40);
  for (const { verdict } of Object.values(findings))
    expect(['similar', 'undecided']).toContain(verdict);
});

test('a small gap is called similar even when every draw agrees', () => {
  const near = (value: number) => Array.from({ length: 20 }, (_, i) => value + i * 1e-4);
  expect(separate(near(1), near(1.03)).verdict).toBe('similar');
  expect(separate(near(1), near(1.2)).verdict).toBe('clear');
});
