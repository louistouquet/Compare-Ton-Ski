import type { Assumption, Pilot } from '../pilots';
import type { Contact, SkiProfile } from './contact';
import { balancedLoadN, baseArea, carve, swingInertia } from './outcomes';
import { buildSki, type SkiShape } from './profile';
import type { Snow } from './snow';
import { type Range, seededRandom, separate, summarise, type Verdict } from './uncertainty';

export interface Conditions {
  readonly skierKg: number;
  readonly edgeRad: number;
  readonly snow: Snow;
}

export const METRICS = [
  'radiusM',
  'gripReserve',
  'stabilityNm2',
  'engagedShare',
  'swingInertiaKgm2',
  'areaM2',
] as const;
export type Metric = (typeof METRICS)[number];

export interface Draw extends Readonly<Record<Metric, number>> {
  readonly ski: SkiProfile;
  readonly contact: Contact;
}

type Assumed = Pilot['assumed'];
const unknowns = (assumed: Assumed) => Object.keys(assumed) as (keyof Assumed)[];

/**
 * Draws the unpublished values uniformly in their ranges and runs the model on each ski.
 * Draws whose widths, radii and lengths contradict each other are discarded.
 */
export function drawSki(
  pilot: Pick<Pilot, 'id' | 'published' | 'assumed'>,
  { skierKg, edgeRad, snow }: Conditions,
  count: number,
  seed = 1,
): Draw[] {
  const random = seededRandom(seed);
  const stance = { loadN: balancedLoadN(skierKg, edgeRad), edgeRad };
  const draws: Draw[] = [];
  for (let attempt = 0; draws.length < count; attempt++) {
    if (attempt > 50 * count) throw new Error(`${pilot.id}: published values do not fit together.`);
    const assumed = Object.fromEntries(
      unknowns(pilot.assumed).map((name) => {
        const { low, high } = pilot.assumed[name];
        return [name, low + random() * (high - low)];
      }),
    ) as Record<keyof Assumed, number>;
    const shape: SkiShape = { ...pilot.published, ...assumed };
    const ski = buildSki(shape);
    if (!ski) continue;
    const { contact, radiusM, gripReserve, stabilityNm2, engagedShare } = carve(ski, stance, snow);
    const { frontM2, rearM2 } = baseArea(ski);
    draws.push({
      ski,
      contact,
      radiusM,
      gripReserve,
      stabilityNm2,
      engagedShare,
      swingInertiaKgm2: swingInertia(ski),
      areaM2: frontM2 + rearM2,
    });
  }
  return draws;
}

/** The ski at the middle of every range: used to draw it, never to compare it. */
export function typicalSki({ id, published, assumed }: Pilot): SkiProfile {
  const middle = Object.fromEntries(
    unknowns(assumed).map((name) => [name, (assumed[name].low + assumed[name].high) / 2]),
  ) as Record<keyof Assumed, number>;
  const ski = buildSki({ ...published, ...middle });
  if (!ski) throw new Error(`${id}: the middle of the ranges does not give a possible ski.`);
  return ski;
}

/** Same ranges for both skis, except mass, which rests on a published figure. */
function neutral(own: Assumed, other: Assumed): Assumed {
  return Object.fromEntries(
    unknowns(own).map((name) => {
      if (name === 'massKg') return [name, own[name]];
      const pooled: Assumption = {
        low: Math.min(own[name].low, other[name].low),
        high: Math.max(own[name].high, other[name].high),
        reason: own[name].reason,
      };
      return [name, pooled];
    }),
  ) as Assumed;
}

export interface Finding {
  readonly ranges: readonly [Range, Range];
  readonly verdict: Verdict;
  /** Above 0.5 when the first ski tends to have the higher value. */
  readonly share: number;
  /**
   * 'published' when the verdict survives giving both skis the same unknowns, 'assumed' when it
   * comes from what we supposed about each ski.
   */
  readonly basis: 'published' | 'assumed';
}

export function compareSkis(
  pilots: readonly [Pilot, Pilot],
  conditions: Conditions,
  count = 60,
): { draws: readonly [Draw[], Draw[]]; findings: Record<Metric, Finding> } {
  const [a, b] = pilots;
  const draws = [drawSki(a, conditions, count, 1), drawSki(b, conditions, count, 2)] as const;
  const pooled = [
    drawSki({ ...a, assumed: neutral(a.assumed, b.assumed) }, conditions, count, 3),
    drawSki({ ...b, assumed: neutral(b.assumed, a.assumed) }, conditions, count, 4),
  ] as const;
  const findings = Object.fromEntries(
    METRICS.map((metric) => {
      const values = (list: Draw[]) => list.map((draw) => draw[metric]);
      const [first, second] = [values(draws[0]), values(draws[1])];
      const own = separate(first, second);
      const shared = separate(values(pooled[0]), values(pooled[1]));
      const holds = shared.verdict === own.verdict && shared.share > 0.5 === own.share > 0.5;
      const finding: Finding = {
        ranges: [summarise(first), summarise(second)],
        ...own,
        basis: holds || own.verdict === 'undecided' ? 'published' : 'assumed',
      };
      return [metric, finding];
    }),
  ) as Record<Metric, Finding>;
  return { draws, findings };
}
