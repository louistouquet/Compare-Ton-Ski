import {
  type Conditions,
  compareSkis,
  type Draw,
  type Finding,
  type Metric,
} from '../physics/compare';
import { summarise } from '../physics/uncertainty';
import { PILOTS } from '../pilots';

/** Positions along the ski, from the boot centre, in metres. */
export const START_M = -0.8;
export const END_M = 1;
const STEP_M = 0.02;
export const POSITIONS = Array.from(
  { length: Math.round((END_M - START_M) / STEP_M) + 1 },
  (_, i) => START_M + i * STEP_M,
);

/** Low, median and high value at each position, undefined where the ski does not reach. */
export type Band = readonly (readonly [number, number, number] | undefined)[];
export const STRIPS = ['pressure', 'width', 'stiffness'] as const;
export type Strip = (typeof STRIPS)[number];

export interface Result {
  readonly bands: Record<Strip, readonly [Band, Band]>;
  readonly findings: Record<Metric, Finding>;
}

const READ: Record<Strip, (draw: Draw) => ArrayLike<number>> = {
  pressure: (draw) => draw.contact.reactionNm,
  width: (draw) => draw.ski.halfWidthM,
  stiffness: (draw) => draw.ski.bendingNm2,
};

/** Kept only where at least half of the possible skis reach. */
function band(draws: readonly Draw[], read: (draw: Draw) => ArrayLike<number>): Band {
  return POSITIONS.map((position) => {
    const values: number[] = [];
    for (const draw of draws) {
      const series = read(draw);
      const node = ((position + draw.ski.bootCentreM) / draw.ski.lengthM) * (series.length - 1);
      if (node < 0 || node > series.length - 1) continue;
      const index = Math.min(series.length - 2, Math.floor(node));
      const t = node - index;
      values.push((series[index] as number) * (1 - t) + (series[index + 1] as number) * t);
    }
    if (values.length < draws.length / 2) return undefined;
    const { low, median, high } = summarise(values);
    return [low, median, high] as const;
  });
}

export function computeResult(conditions: Conditions): Result {
  const { draws, findings } = compareSkis(PILOTS, conditions);
  const pair = (strip: Strip) =>
    [band(draws[0], READ[strip]), band(draws[1], READ[strip])] as const;
  return {
    findings,
    bands: { pressure: pair('pressure'), width: pair('width'), stiffness: pair('stiffness') },
  };
}
