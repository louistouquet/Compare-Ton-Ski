import { describe, expect, test } from 'vitest';
import { pressSki } from '../../src/physics/contact';
import { balancedLoadN, baseArea, carve, swingInertia } from '../../src/physics/outcomes';
import { SNOWS, snowReaction } from '../../src/physics/snow';
import { circular, degrees, NODES, plank, total } from './skis';

const snowOf = (hardnessNm3: number, shearStrengthPa = 1e6) => ({ hardnessNm3, shearStrengthPa });

describe('equilibrium', () => {
  const ski = circular({ camberM: 0.004 });
  const spacingM = ski.lengthM / (NODES - 1);

  test.each([5, 30, 45])('the snow carries the skier at %i°', (angle) => {
    const edgeRad = degrees(angle);
    const { reactionNm } = pressSki(
      ski,
      { loadN: balancedLoadN(75, edgeRad), edgeRad },
      SNOWS.race,
    );
    const ends = ((reactionNm[0] as number) + (reactionNm.at(-1) as number)) / 2;
    expect(((total(reactionNm) - ends) * spacingM) / (75 * 9.81)).toBeCloseTo(1, 2);
  });

  test('a centred load on a symmetric ski gives a symmetric reaction', () => {
    const { depthM } = pressSki(ski, { loadN: 900, edgeRad: degrees(40) }, SNOWS.race);
    for (let i = 0; i < NODES; i++) {
      expect(depthM[i]).toBeCloseTo(depthM[NODES - 1 - i] as number, 7);
    }
  });

  test('leaning forward moves the reaction forward by the same distance', () => {
    const stance = { loadN: 900, edgeRad: degrees(30), forwardM: 0.05 };
    const { reactionNm } = pressSki(ski, stance, SNOWS.race);
    const moment = Array.from(reactionNm).reduce(
      (sum, force, i) => sum + force * (i * spacingM - ski.bootCentreM),
      0,
    );
    expect(moment / total(reactionNm)).toBeCloseTo(0.05, 3);
  });

  test('an unloaded ski does not sink', () => {
    const { depthM } = pressSki(ski, { loadN: 0, edgeRad: degrees(30) }, SNOWS.race);
    expect(Math.max(...depthM)).toBeLessThan(1e-5);
  });

  test('the solver converges on fine meshes and light loads', () => {
    const fine = { ...ski, ...refine(ski, 161) };
    expect(() => pressSki(fine, { loadN: 196, edgeRad: degrees(45) }, snowOf(1e7))).not.toThrow();
  });
});

function refine(ski: ReturnType<typeof circular>, nodes: number) {
  const pick = (values: readonly number[]) =>
    Array.from({ length: nodes }, (_, i) => {
      const node = (i / (nodes - 1)) * (values.length - 1);
      const index = Math.min(values.length - 2, Math.floor(node));
      const [a, b] = [values[index] as number, values[index + 1] as number];
      return a + (b - a) * (node - index);
    });
  return {
    halfWidthM: pick(ski.halfWidthM),
    baseHeightM: pick(ski.baseHeightM),
    bendingNm2: pick(ski.bendingNm2),
    massKgm: pick(ski.massKgm),
  };
}

describe('snow', () => {
  test('constants are those of Federolf 2006 as converted by Mössner 2013', () => {
    expect(SNOWS).toEqual({
      race: { hardnessNm3: 0.21e9, shearStrengthPa: 0.52e6 },
      groomed: { hardnessNm3: 0.16e9, shearStrengthPa: 0.086e6 },
      spring: { hardnessNm3: 0.022e9, shearStrengthPa: 0.094e6 },
    });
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
});

describe('outcomes on a stiff straight ski, solved by hand', () => {
  const [lengthM, edgeRad, normalN] = [1.5, degrees(40), 800];
  const { hardnessNm3, shearStrengthPa } = SNOWS.race;
  const loadN = normalN / Math.cos(edgeRad);
  const turn = carve(plank(lengthM), { loadN, edgeRad }, SNOWS.race);
  const depthM = Math.sqrt((2 * normalN * Math.tan(edgeRad)) / (hardnessNm3 * lengthM));

  test('depth is √(2·N·tanθ / (H·L))', () => {
    expect((turn.contact.depthM[50] as number) / depthM).toBeCloseTo(1, 3);
  });

  test('grip reserve is 2·S / (H·e)', () => {
    expect(turn.gripReserve / ((2 * shearStrengthPa) / (hardnessNm3 * depthM))).toBeCloseTo(1, 3);
  });

  test('stability of an even pressure is N·L² / 12', () => {
    expect(turn.stabilityNm2 / ((normalN * lengthM ** 2) / 12)).toBeCloseTo(1, 1);
  });

  test('the whole edge is engaged, and it breaks past the depth 2·S / H', () => {
    expect(turn.engagedShare).toBe(1);
    expect(turn.brokenShare).toBe(0);
    const weak = snowOf(hardnessNm3, 0.45 * hardnessNm3 * depthM);
    expect(carve(plank(lengthM), { loadN, edgeRad }, weak).brokenShare).toBe(1);
    const strong = snowOf(hardnessNm3, 0.55 * hardnessNm3 * depthM);
    expect(carve(plank(lengthM), { loadN, edgeRad }, strong).brokenShare).toBe(0);
  });
});

test('the race track gives way at 5 mm of depth (Komissarov 2020)', () => {
  const { hardnessNm3, shearStrengthPa } = SNOWS.race;
  expect((2 * shearStrengthPa) / hardnessNm3).toBeCloseTo(0.005, 4);
});

test('load and speed balance a skier leaning at 45°', () => {
  const edgeRad = degrees(45);
  expect(balancedLoadN(70, edgeRad)).toBeCloseTo(971.1, 1);
  const turn = carve(circular({}), { loadN: balancedLoadN(70, edgeRad), edgeRad }, SNOWS.race);
  expect(turn.speedMs ** 2 / turn.radiusM).toBeCloseTo(9.81, 6);
});

describe('turn radius', () => {
  test.each([30, 45, 60])('tends to R·cosθ on hard snow at %i°', (angle) => {
    const edgeRad = degrees(angle);
    const { radiusM } = carve(circular({ bending: 60 }), { loadN: 2500, edgeRad }, snowOf(5e10));
    expect(radiusM / (15 * Math.cos(edgeRad))).toBeGreaterThan(0.93);
    expect(radiusM / (15 * Math.cos(edgeRad))).toBeLessThan(1.03);
  });

  test('softer snow tightens the pressed radius, as in the correction of Howe', () => {
    const at = (snow: { hardnessNm3: number; shearStrengthPa: number }) =>
      carve(circular({}), { loadN: 1100, edgeRad: degrees(45) }, snow).radiusM;
    expect(at(SNOWS.spring)).toBeLessThan(at(SNOWS.race));
  });
});

/**
 * Truong and Lussier Desbiens 2018, Proceedings 2(6), 315, equations 10 to 13: fit of their own
 * simulations of 179 measured skis (R² = 0.891), from 1e6 N/m³ up. Their contact law differs from
 * ours on the hardest snow, so the comparison stops at 1e8 N/m³.
 */
describe('stability index against the fit published for 179 skis', () => {
  const cases = [1e6, 1e7, 1e8].flatMap((hardness) =>
    [25, 45].flatMap((angle) =>
      [392, 589].flatMap((loadN) =>
        (
          [
            [150, 0.002],
            [240, 0.004],
            [330, 0.006],
          ] as const
        ).map(([bending, camberM]) => ({ hardness, angle, loadN, bending, camberM })),
      ),
    ),
  );
  test.each(cases)('$hardness N/m³, $angle°, $loadN N, EI $bending', (item) => {
    const { hardness, angle, loadN, bending, camberM } = item;
    const [lengthM, radiusM, edgeRad] = [1.4, 15, degrees(angle)];
    const setbackM =
      radiusM * Math.tan(edgeRad) * (1 - Math.sqrt(1 - (lengthM / (2 * radiusM)) ** 2));
    const root = Math.sqrt((48 * bending * (camberM + setbackM)) / lengthM);
    const load = loadN ** 1.5 * hardness ** (-1 / 3);
    const published = 2.5472 * root + 0.1541 * load + 0.0099 * root * load;
    const ski = circular({ bending, camberM, lengthM, radiusM });
    const { stabilityNm2 } = carve(ski, { loadN, edgeRad }, snowOf(hardness));
    expect(stabilityNm2 / published).toBeGreaterThan(0.7);
    expect(stabilityNm2 / published).toBeLessThan(1.35);
  });
});

test('stability and swing inertia are taken about the boot, not the middle of the ski', () => {
  const [lengthM, shiftM] = [1.6, 0.1];
  const bar = { ...plank(lengthM), bootCentreM: lengthM / 2 - shiftM };
  const expected = lengthM * (lengthM ** 2 / 12 + shiftM ** 2);
  expect(swingInertia(bar) / expected).toBeCloseTo(1, 1);
  const spacingM = lengthM / (NODES - 1);
  const { contact, stabilityNm2 } = carve(bar, { loadN: 800, edgeRad: degrees(30) }, SNOWS.race);
  const spread = Array.from(contact.reactionNm).reduce(
    (sum, force, i) => sum + force * spacingM * (i * spacingM - 0.7) ** 2,
    0,
  );
  expect(stabilityNm2 / spread).toBeCloseTo(1, 6);
});

test('swing inertia of a plain bar is m·L² / 12', () => {
  const error = swingInertia(plank(1.6)) / (1.6 ** 3 / 12) - 1;
  expect(Math.abs(error)).toBeLessThan(0.035);
});

test('base area of a plain bar', () => {
  const { frontM2, rearM2 } = baseArea(plank(1.6));
  expect((frontM2 + rearM2) / 0.16).toBeCloseTo(1, 1);
  expect(frontM2 / rearM2).toBeCloseTo(1, 1);
});
