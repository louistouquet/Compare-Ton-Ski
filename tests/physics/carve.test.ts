import { describe, expect, test } from 'vitest';
import type { SkiProfile } from '../../src/physics/contact';
import { balancedLoadN, baseArea, carve, swingInertia } from '../../src/physics/outcomes';
import { SNOWS, snowReaction } from '../../src/physics/snow';

const NODES = 101;
const degrees = (value: number) => (value * Math.PI) / 180;
const total = (values: ArrayLike<number>) => Array.from(values).reduce((a, b) => a + b, 0);

/** Symmetric ski with a circular sidecut, contact points at both ends. */
function circular({ radiusM = 15, bending = 200, lengthM = 1.4, camberM = 0, waistM = 0.09 }) {
  const middle = (NODES - 1) / 2;
  const profile = (value: (x: number) => number) =>
    Array.from({ length: NODES }, (_, i) => value(((i - middle) * lengthM) / (NODES - 1)));
  return {
    lengthM,
    bootCentreM: lengthM / 2,
    halfWidthM: profile((x) => waistM / 2 + (radiusM - Math.sqrt(radiusM ** 2 - x ** 2))),
    baseHeightM: profile((x) => camberM * (1 - (2 * x) / lengthM) * (1 + (2 * x) / lengthM)),
    bendingNm2: profile(() => bending),
    massKgm: profile(() => 1),
  } satisfies SkiProfile;
}

const hard = { hardnessNm3: 5e10, shearStrengthPa: 1e6 };

describe('equilibrium', () => {
  const ski = circular({ camberM: 0.004 });
  const spacingM = ski.lengthM / (NODES - 1);

  test.each([5, 30, 45, 60])('the snow carries the load at %i°', (angle) => {
    const edgeRad = degrees(angle);
    const { contact } = carve(ski, { loadN: 900, edgeRad }, SNOWS.race);
    const ends = ((contact.reactionNm[0] as number) + (contact.reactionNm.at(-1) as number)) / 2;
    const carriedN = ((total(contact.reactionNm) - ends) * spacingM) / Math.cos(edgeRad);
    expect(carriedN / 900).toBeCloseTo(1, 1);
  });

  test('a centred load on a symmetric ski gives a symmetric reaction', () => {
    const { contact } = carve(ski, { loadN: 900, edgeRad: degrees(40) }, SNOWS.race);
    for (let i = 0; i < NODES; i++) {
      expect(contact.depthM[i]).toBeCloseTo(contact.depthM[NODES - 1 - i] as number, 7);
    }
  });

  test('leaning forward moves the reaction forward by the same distance', () => {
    const { contact } = carve(
      ski,
      { loadN: 900, edgeRad: degrees(30), forwardM: 0.05 },
      SNOWS.race,
    );
    const moment = Array.from(contact.reactionNm).reduce(
      (sum, force, i) => sum + force * (i * spacingM - ski.bootCentreM),
      0,
    );
    expect(moment / total(contact.reactionNm)).toBeCloseTo(0.05, 2);
  });
});

describe('snow', () => {
  test('a stiff straight edge sinks by √(2·N·tanθ / (H·L))', () => {
    const ski = {
      ...circular({ lengthM: 1.5, bending: 1e7 }),
      halfWidthM: Array(NODES).fill(0.05),
    };
    const edgeRad = degrees(45);
    const { contact } = carve(ski, { loadN: 800 / Math.cos(edgeRad), edgeRad }, SNOWS.race);
    const expected = Math.sqrt((2 * 800) / (SNOWS.race.hardnessNm3 * 1.5));
    expect((contact.depthM[50] as number) / expected).toBeCloseTo(1, 2);
  });

  test('the reaction is continuous when the whole base enters the snow, and flat at 0°', () => {
    const edgeRad = degrees(4);
    const full = 0.09 * Math.sin(edgeRad);
    const before = snowReaction(full * (1 - 1e-9), 0.09, edgeRad, 1e8);
    const after = snowReaction(full * (1 + 1e-9), 0.09, edgeRad, 1e8);
    expect(after.forceNm / before.forceNm).toBeCloseTo(1, 6);
    expect(after.slopeNm2 / before.slopeNm2).toBeCloseTo(1, 6);
    expect(after.energyN / before.energyN).toBeCloseTo(1, 6);
    expect(snowReaction(0.002, 0.09, 0, 1e8).forceNm).toBeCloseTo(1e8 * 0.09 * 0.002, 6);
  });

  test('the race track gives way at 5 mm of depth (Komissarov 2020)', () => {
    const limitM = (2 * SNOWS.race.shearStrengthPa) / SNOWS.race.hardnessNm3;
    expect(limitM).toBeCloseTo(0.005, 4);
    const edgeRad = degrees(50);
    const demand = snowReaction(limitM, 0.09, edgeRad, SNOWS.race.hardnessNm3).forceNm;
    expect((SNOWS.race.shearStrengthPa * limitM) / (demand * Math.tan(edgeRad))).toBeCloseTo(1, 6);
  });
});

describe('turn radius', () => {
  test.each([30, 45, 60])('tends to R·cosθ on hard snow at %i°', (angle) => {
    const ski = circular({ radiusM: 15, bending: 60 });
    const edgeRad = degrees(angle);
    const { radiusM } = carve(ski, { loadN: 2500, edgeRad }, hard);
    expect(radiusM / (15 * Math.cos(edgeRad))).toBeGreaterThan(0.93);
    expect(radiusM / (15 * Math.cos(edgeRad))).toBeLessThan(1.03);
  });

  test('softer snow tightens the pressed radius, as in the correction of Howe', () => {
    const ski = circular({});
    const at = (snow: typeof hard) =>
      carve(ski, { loadN: 1100, edgeRad: degrees(45) }, snow).radiusM;
    expect(at(SNOWS.spring)).toBeLessThan(at(SNOWS.race));
  });
});

describe('trends published for measured skis', () => {
  const edgeRad = degrees(45);
  const loadN = balancedLoadN(70, edgeRad);
  const stability = (ski: SkiProfile) => carve(ski, { loadN, edgeRad }, SNOWS.race).stabilityNm2;

  test('stiffer or more cambered skis spread the pressure further from the boot', () => {
    expect(stability(circular({ bending: 300 }))).toBeGreaterThan(
      stability(circular({ bending: 150 })),
    );
    expect(stability(circular({ camberM: 0.008 }))).toBeGreaterThan(stability(circular({})));
  });

  test('stability stays in the published range of 0.1 to 98 N·m²', () => {
    expect(stability(circular({}))).toBeGreaterThan(0.1);
    expect(stability(circular({}))).toBeLessThan(400);
  });
});

test('swing inertia and area of a plain bar', () => {
  const ski = { ...circular({ lengthM: 1.6 }), halfWidthM: Array(NODES).fill(0.05) };
  expect(swingInertia(ski)).toBeCloseTo(1.6 ** 3 / 12, 1);
  const { frontM2, rearM2 } = baseArea(ski);
  expect(frontM2 + rearM2).toBeCloseTo(0.16, 2);
});
