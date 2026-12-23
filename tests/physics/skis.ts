import type { SkiProfile } from '../../src/physics/contact';
import type { SkiShape } from '../../src/physics/profile';

export const NODES = 101;
export const degrees = (value: number) => (value * Math.PI) / 180;
export const total = (values: ArrayLike<number>) => Array.from(values).reduce((a, b) => a + b, 0);

/** Symmetric ski with a circular sidecut, contact points at both ends. */
export function circular({
  radiusM = 15,
  bending = 200,
  lengthM = 1.4,
  camberM = 0,
  waistM = 0.09,
}) {
  const middle = (NODES - 1) / 2;
  const profile = (value: (x: number) => number) =>
    Array.from({ length: NODES }, (_, i) => value(((i - middle) * lengthM) / (NODES - 1)));
  return {
    lengthM,
    bootCentreM: lengthM / 2,
    halfWidthM: profile((x) => waistM / 2 + (radiusM - Math.sqrt(radiusM ** 2 - x ** 2))),
    baseHeightM: profile((x) => camberM * (1 - ((2 * x) / lengthM) ** 2)),
    bendingNm2: profile(() => bending),
    massKgm: profile(() => 1),
  } satisfies SkiProfile;
}

/** So stiff and straight that it sinks evenly. */
export const plank = (lengthM = 1.5): SkiProfile => ({
  ...circular({ lengthM, bending: 1e7 }),
  halfWidthM: Array(NODES).fill(0.05),
});

export const SHAPE: SkiShape = {
  lengthM: 1.7,
  massKg: 1.8,
  tipWidthM: 0.13,
  waistWidthM: 0.1,
  tailWidthM: 0.12,
  radiusM: 17,
  tailTaperM: 0.1,
  mountM: -0.08,
  camberM: 0.004,
  tipRockerM: 0.3,
  tailRockerM: 0.2,
  tipHeightM: 0.06,
  tailHeightM: 0.03,
  meanBendingNm2: 180,
  endSoftness: 1,
  massExponent: 1 / 3,
};
