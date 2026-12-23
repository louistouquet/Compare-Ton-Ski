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

type Assumed = Pilot['assumed'];
export type Unknown = keyof Assumed;

export interface Draw extends Readonly<Record<Metric, number>> {
  readonly ski: SkiProfile;
  readonly contact: Contact;
  readonly brokenShare: number;
  readonly assumed: Readonly<Partial<Record<Unknown, number>>>;
}

const unknowns = (assumed: Assumed) => Object.keys(assumed) as Unknown[];
const rangeOf = (assumed: Assumed, name: Unknown) => assumed[name] as Assumption;

function shapeOf(
  { published, assumed }: Pick<Pilot, 'published' | 'assumed'>,
  value: (range: Assumption) => number,
) {
  const chosen = Object.fromEntries(
    unknowns(assumed).map((name) => [name, value(rangeOf(assumed, name))]),
  ) as Partial<Record<Unknown, number>>;
  return { chosen, ski: buildSki({ ...published, ...chosen } as SkiShape) };
}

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
    if (attempt > 100 * count)
      throw new Error(`${pilot.id}: published values do not fit together.`);
    const { chosen, ski } = shapeOf(pilot, ({ low, high }) => low + random() * (high - low));
    if (!ski) continue;
    const { frontM2, rearM2 } = baseArea(ski);
    draws.push({
      ...carve(ski, stance, snow),
      ski,
      assumed: chosen,
      swingInertiaKgm2: swingInertia(ski),
      areaM2: frontM2 + rearM2,
    });
  }
  return draws;
}

/** The ski at the middle of every range: used to draw it, never to compare it. */
export function typicalSki(pilot: Pilot): SkiProfile {
  const { ski } = shapeOf(pilot, ({ low, high }) => (low + high) / 2);
  if (!ski) throw new Error(`${pilot.id}: the middle of the ranges does not give a possible ski.`);
  return ski;
}

/** Same ranges for both skis, except mass, which rests on a published figure. */
function neutral(own: Assumed, other: Assumed): Assumed {
  return Object.fromEntries(
    unknowns(own).map((name) => {
      const mine = rangeOf(own, name);
      const theirs = other[name];
      if (name === 'massKg' || !theirs) return [name, mine];
      const low = Math.min(mine.low, theirs.low);
      return [name, { ...mine, low, high: Math.max(mine.high, theirs.high) }];
    }),
  ) as Assumed;
}

export interface Finding {
  readonly ranges: readonly [Range, Range];
  readonly verdict: Verdict;
  /** Above 0.5 when the first ski tends to have the higher value. */
  readonly share: number;
  /** Assumptions that change the conclusion when they change. Empty when it always holds. */
  readonly dependsOn: readonly Unknown[];
}

type Pair = readonly [Draw[], Draw[]];
type Judgement = ReturnType<typeof separate>;

const judge = ([a, b]: Pair, metric: Metric) =>
  separate(
    a.map((draw) => draw[metric]),
    b.map((draw) => draw[metric]),
  );

/** A difference keeps its direction; "no difference to speak of" stays one. */
function agree(first: Judgement, second: Judgement) {
  const differs = ({ verdict }: Judgement) => verdict === 'clear' || verdict === 'likely';
  if (differs(first) !== differs(second)) return false;
  return !differs(first) || first.share > 0.5 === second.share > 0.5;
}

/** Strength of the link between an assumption and the result, from 0 to 1. */
function influence(draws: readonly Draw[], name: Unknown, metric: Metric) {
  const x = draws.map((draw) => draw.assumed[name] ?? 0);
  const y = draws.map((draw) => draw[metric]);
  const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
  const [mx, my] = [mean(x), mean(y)];
  const covariance = mean(x.map((value, i) => (value - mx) * ((y[i] as number) - my)));
  const spread = (values: number[], centre: number) =>
    Math.sqrt(mean(values.map((value) => (value - centre) ** 2)));
  return Math.abs(covariance) / (spread(x, mx) * spread(y, my) || 1);
}

/**
 * Looks for assumptions that carry the conclusion:
 * 1. give both skis the same unknowns and see whether the conclusion survives;
 * 2. if it does, keep only the low or high half of the range of one unknown, then of two at once,
 *    the same half on both skis, and see again.
 * Only the assumptions that weigh on the result are named.
 */
function weakPoints(
  pilots: readonly [Pilot, Pilot],
  draws: Pair,
  pooled: Pair,
  metric: Metric,
  own: Judgement,
) {
  const [a, b] = pilots.map(({ assumed }) => assumed) as [Assumed, Assumed];
  const names: Unknown[] = [...new Set([...unknowns(a), ...unknowns(b)])].filter(
    (name) => name !== 'massKg',
  );
  const weights = new Map(
    names.map((name) => [name, Math.max(...pooled.map((draws) => influence(draws, name, metric)))]),
  );
  const weight = (name: Unknown) => weights.get(name) ?? 0;
  const found = new Set<Unknown>();
  const blame = (suspects: readonly Unknown[]) => {
    const heavy = suspects.filter((name) => weight(name) > 0.3);
    const [heaviest] = [...suspects].sort((x, y) => weight(y) - weight(x));
    for (const name of heavy.length || !heaviest ? heavy : [heaviest]) found.add(name);
  };
  // Mass is our reading of an ambiguous label, and the test below leaves it out.
  if (metric === 'swingInertiaKgm2') found.add('massKg');

  if (!agree(own, judge(pooled, metric))) {
    blame(
      names.filter((name) => {
        const [x, y] = [a[name], b[name]];
        return x && y && (x.low !== y.low || x.high !== y.high);
      }),
    );
    return [...found];
  }

  for (const pair of [draws, pooled]) {
    const halves = names.flatMap((name) => {
      const middle = median(pair.flat().flatMap((draw) => draw.assumed[name] ?? []));
      return [true, false].map((low) => ({
        name,
        keeps: ({ assumed }: Draw) =>
          assumed[name] === undefined || (assumed[name] as number) < middle === low,
      }));
    });
    for (const first of halves) {
      for (const second of halves) {
        if (second.name < first.name) continue;
        const part = pair.map((list) =>
          list.filter((draw) => first.keeps(draw) && second.keeps(draw)),
        ) as [Draw[], Draw[]];
        if (part.some((list) => list.length < 15) || agree(own, judge(part, metric))) continue;
        blame([...new Set([first.name, second.name])]);
      }
    }
  }
  return [...found];
}

const median = (values: readonly number[]) => summarise(values).median;

/** What the track does under the more loaded parts of the edge, for both skis together. */
export type Track = 'holds' | 'partly' | 'breaks';

export interface Comparison {
  readonly draws: Pair;
  readonly findings: Record<Metric, Finding>;
  readonly track: Track;
}

export function compareSkis(
  pilots: readonly [Pilot, Pilot],
  conditions: Conditions,
  count = 200,
): Comparison {
  const [a, b] = pilots;
  const draws = [drawSki(a, conditions, count, 1), drawSki(b, conditions, count, 2)] as const;
  const pooled = [
    drawSki({ ...a, assumed: neutral(a.assumed, b.assumed) }, conditions, count, 3),
    drawSki({ ...b, assumed: neutral(b.assumed, a.assumed) }, conditions, count, 4),
  ] as const;
  const findings = Object.fromEntries(
    METRICS.map((metric) => {
      const own = judge(draws, metric);
      const ranges = draws.map((list) => summarise(list.map((draw) => draw[metric])));
      const dependsOn =
        own.verdict === 'undecided' ? [] : weakPoints(pilots, draws, pooled, metric, own);
      return [metric, { ranges, ...own, dependsOn }];
    }),
  ) as unknown as Record<Metric, Finding>;

  const all = draws.flat();
  const reserve = median(all.map((draw) => draw.gripReserve));
  const broken = median(all.map((draw) => draw.brokenShare));
  const track = reserve < 1 ? 'breaks' : broken > 0.02 ? 'partly' : 'holds';
  return { draws, findings, track };
}
