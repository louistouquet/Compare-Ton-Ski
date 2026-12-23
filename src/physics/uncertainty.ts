/** Mulberry32: the same seed always gives the same draws, so results are reproducible. */
export function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface Range {
  readonly low: number;
  readonly median: number;
  readonly high: number;
}

/** Interval holding 80 % of the draws. */
export function summarise(draws: readonly number[]): Range {
  const sorted = [...draws].sort((a, b) => a - b);
  const quantile = (share: number) => sorted[Math.round(share * (sorted.length - 1))] as number;
  return { low: quantile(0.1), median: quantile(0.5), high: quantile(0.9) };
}

/** 'slight': the gap is probably real, but too small to matter. */
export type Verdict = 'clear' | 'likely' | 'slight' | 'similar' | 'undecided';

/** Below this gap we call two skis similar. Editorial choice: no published perception threshold. */
export const NOTICEABLE_GAP = 0.05;

/**
 * Can we tell the two skis apart, given what nobody published? `share` is the proportion of
 * pairs of draws in which the first ski has the higher value. It covers the unknown inputs, not
 * the simplifications of the model itself.
 */
export function separate(first: readonly number[], second: readonly number[]) {
  let above = 0;
  for (const a of first) for (const b of second) above += a > b ? 1 : a === b ? 0.5 : 0;
  const share = above / (first.length * second.length);
  const [a, b] = [summarise(first), summarise(second)];
  const smallest = Math.min(Math.abs(a.median), Math.abs(b.median));
  const widestGap = Math.max(Math.abs(a.high - b.low), Math.abs(b.high - a.low));
  const gap = Math.abs(a.median - b.median);
  const confidence = Math.max(share, 1 - share);
  const small = gap < NOTICEABLE_GAP * smallest;
  let verdict: Verdict = 'undecided';
  if (small && widestGap < 2 * NOTICEABLE_GAP * smallest) verdict = 'similar';
  else if (confidence >= 0.75 && small) verdict = 'slight';
  else if (confidence >= 0.9) verdict = 'clear';
  else if (confidence >= 0.75) verdict = 'likely';
  return { share, verdict };
}
