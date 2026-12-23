import { describe, expect, test } from 'vitest';
import { compareSkis } from '../../src/physics/compare';
import { SNOWS } from '../../src/physics/snow';
import { separate, summarise } from '../../src/physics/uncertainty';
import { type Assumption, PILOTS, type Pilot } from '../../src/pilots';
import { degrees } from './skis';

const at = (angle: number, snow = SNOWS.race) => ({ skierKg: 75, edgeRad: degrees(angle), snow });
const spread = (from: number, to: number, count = 100) =>
  Array.from({ length: count }, (_, i) => from + ((to - from) * i) / (count - 1));

test('the interval holds 80 % of the draws', () => {
  const { low, median, high } = summarise(spread(0, 100, 101));
  expect([low, median, high]).toEqual([10, 50, 90]);
});

describe('verdicts', () => {
  // Two even spreads of width 1 shifted by d: the first is lower with probability 1 - (1 - d)²/2.
  test.each([
    [0.6, 'clear'],
    [0.5, 'likely'],
    [0.32, 'likely'],
    [0.2, 'undecided'],
  ])('a shift of %f is %s', (shift, verdict) => {
    expect(separate(spread(1, 2), spread(1 + shift, 2 + shift)).verdict).toBe(verdict);
  });

  test('a sure but small gap is slight or similar, never a difference', () => {
    expect(separate(spread(1, 1.01), spread(1.03, 1.04)).verdict).toBe('similar');
    expect(separate(spread(1, 1.06), spread(1.03, 1.12)).verdict).toBe('slight');
  });
});

describe('conclusions', () => {
  test('a ski compared with itself is never told apart', () => {
    const { findings } = compareSkis([PILOTS[0], PILOTS[0]], at(30), 60);
    for (const { verdict } of Object.values(findings)) {
      expect(['similar', 'undecided']).toContain(verdict);
    }
  });

  const { findings, track } = compareSkis(PILOTS, at(30));

  test('edge length comes from the rocker we supposed, and says so', () => {
    expect(findings.engagedShare.verdict).toBe('clear');
    expect(findings.engagedShare.dependsOn).toContain('tipRockerM');
  });

  test('swing inertia rests on our reading of the weights', () => {
    expect(findings.swingInertiaKgm2.verdict).toBe('clear');
    expect(findings.swingInertiaKgm2.dependsOn).toEqual(['massKg']);
  });

  test('radius depends on where the ski is widest, which nobody publishes', () => {
    expect(findings.radiusM.dependsOn).toContain('tipTaperM');
  });

  test('a conclusion that no assumption can overturn depends on nothing', () => {
    const [ski] = PILOTS;
    const wide: Pilot = {
      ...ski,
      published: { ...ski.published, tipWidthM: 0.16, waistWidthM: 0.128, tailWidthM: 0.149 },
    };
    const { areaM2 } = compareSkis([wide, ski], at(30), 60).findings;
    expect(areaM2.verdict).toBe('clear');
    expect(areaM2.share).toBe(1);
    expect(areaM2.dependsOn).toEqual([]);
  });

  test('a difference we put in ourselves is blamed on the assumption that carries it', () => {
    const [ski] = PILOTS;
    const rocker = (low: number, high: number): Assumption => ({ low, high, reason: '' });
    const other: Pilot = {
      ...ski,
      assumed: { ...ski.assumed, tipRockerM: rocker(0.05, 0.1) },
    };
    const { engagedShare } = compareSkis([ski, other], at(30), 100).findings;
    expect(engagedShare.verdict).toBe('clear');
    expect(engagedShare.dependsOn).toEqual(['tipRockerM']);
  });

  test('says when the track gives way', () => {
    expect(track).toBe('holds');
    expect(compareSkis(PILOTS, at(30, SNOWS.groomed), 20).track).toBe('breaks');
    expect(compareSkis(PILOTS, at(45, SNOWS.spring), 20).track).toBe('partly');
  });
});
