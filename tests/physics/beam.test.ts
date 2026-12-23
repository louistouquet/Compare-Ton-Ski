import { expect, test } from 'vitest';
import { beamStiffness, hermite, multiply, solveBand } from '../../src/physics/beam';

test('three-point bending matches P·L³ / 48·EI', () => {
  const [lengthM, bending, loadN] = [1.4, 240, 300];
  const matrix = beamStiffness(Array(81).fill(bending), lengthM);
  const support = 1e12;
  matrix.values[0] = (matrix.values[0] as number) + support;
  const last = 2 * 80 * 4;
  matrix.values[last] = (matrix.values[last] as number) + support;
  const load = new Float64Array(matrix.size);
  load[2 * 40] = loadN;
  const deflection = solveBand(matrix, load)[2 * 40] as number;
  expect(deflection).toBeCloseTo((loadN * lengthM ** 3) / (48 * bending), 6);
});

/**
 * Caillaud and Gerstmayr 2021 (doi 10.1007/s00707-021-03080-8), table 2: sidecut pressed flat on a
 * rigid plane. The end force and moment come from the bending of a beam of variable stiffness.
 */
const HALF_LENGTH_M = 0.55;
const CENTRE_M = 0.124;
const END_M = 0.1455;
const TILT = 0.7;

function endReaction(halfWidth: (s: number) => number, slope: (s: number) => number, nodes = 1601) {
  const lengthM = 2 * HALF_LENGTH_M;
  const position = (i: number) => -HALF_LENGTH_M + (i * lengthM) / (nodes - 1);
  const bending = Array.from(
    { length: nodes },
    (_, i) => (10337e6 * 0.00555 ** 3 * halfWidth(position(i))) / 6,
  );
  const shape = new Float64Array(2 * nodes);
  for (let i = 0; i < nodes; i++) {
    shape[2 * i] = halfWidth(position(i)) * Math.tan(TILT);
    shape[2 * i + 1] = slope(position(i)) * Math.tan(TILT);
  }
  const nodal = multiply(beamStiffness(bending, lengthM), shape);
  return { forceN: Math.abs(nodal[0] as number), momentNm: Math.abs(nodal[1] as number) };
}

test('circular sidecut: end force 2.95 N and moment 5166.46 N·mm', () => {
  const radius = 7.05;
  const { forceN, momentNm } = endReaction(
    (s) => CENTRE_M + radius - Math.sqrt(radius ** 2 - s ** 2),
    (s) => s / Math.sqrt(radius ** 2 - s ** 2),
  );
  expect(momentNm).toBeCloseTo(5.16646, 2);
  expect(forceN).toBeCloseTo(2.95, 1);
});

test('sidecut without end moment: end force 22.37 N', () => {
  const rise = END_M - CENTRE_M;
  const { forceN, momentNm } = endReaction(
    (s) =>
      (-rise / (5 * HALF_LENGTH_M ** 4)) * s ** 4 +
      ((6 * rise) / (5 * HALF_LENGTH_M ** 2)) * s ** 2 +
      CENTRE_M,
    (s) =>
      ((-4 * rise) / (5 * HALF_LENGTH_M ** 4)) * s ** 3 +
      ((12 * rise) / (5 * HALF_LENGTH_M ** 2)) * s,
  );
  expect(forceN).toBeCloseTo(22.37, 1);
  expect(momentNm).toBeLessThan(0.02);
});

test('element functions reproduce a rigid motion', () => {
  const [left, leftSlope, right, rightSlope] = hermite(0.3, 0.02);
  expect(left + right).toBeCloseTo(1, 12);
  expect(leftSlope + 0.02 * right + rightSlope).toBeCloseTo(0.3 * 0.02, 12);
});
