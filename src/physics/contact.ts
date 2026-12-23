import {
  addOuter,
  addShape,
  at,
  beamStiffness,
  evaluate,
  GAUSS_POINTS,
  hermite,
  lerp,
  multiply,
  solveBand,
} from './beam';
import { type Snow, snowReaction } from './snow';

/** Ski described at evenly spaced nodes from tail (0) to tip (lengthM). */
export interface SkiProfile {
  readonly lengthM: number;
  /** Distance from the tail to the boot centre. */
  readonly bootCentreM: number;
  readonly halfWidthM: readonly number[];
  /** Height of the unloaded base above a straight line: camber and rocker, positive up. */
  readonly baseHeightM: readonly number[];
  readonly bendingNm2: readonly number[];
  readonly massKgm: readonly number[];
}

export interface Stance {
  /** Force of the boot on the ski, perpendicular to the base. */
  readonly loadN: number;
  /** Angle between the base and the snow surface. */
  readonly edgeRad: number;
  /** Forward shift of the pressure under the boot, 0 when centred. */
  readonly forwardM?: number;
}

export interface Contact {
  /** Deflection of the ski towards the snow, relative to its unloaded shape. */
  readonly deflectionM: Float64Array;
  /** Depth of the edge under the snow surface, 0 where the ski is clear of it. */
  readonly depthM: Float64Array;
  /** Snow reaction per metre of ski, normal to the snow surface. */
  readonly reactionNm: Float64Array;
}

/** The boot pushes through the binding at its toe and heel. */
const BINDING_HALF_SPAN_M = 0.15;
const MAX_ITERATIONS = 200;

/**
 * Quasi-static equilibrium of a ski pressed on its edge.
 *
 * Edge depth: e = (v - c)·cosθ - g·sinθ, with v the deflection, c the unloaded base height and
 * g the sidecut setback. The base is frictionless, so the reaction per metre along the normal of
 * the base is q/cosθ. Total energy is convex in v: damped Newton reaches the only solution.
 * Same family as Truong and Lussier Desbiens 2018, Proceedings 2(6), 315. Torsion, the memory of
 * the track cut by the front of the ski, skidding, inertia and the stiffening by the boot and
 * binding are not represented. That study covers 0 to 45° of edge angle and 196 to 589 N.
 */
export function pressSki(ski: SkiProfile, stance: Stance, snow: Snow): Contact {
  const nodes = ski.bendingNm2.length;
  const elements = nodes - 1;
  const elementM = ski.lengthM / elements;
  const cos = Math.cos(stance.edgeRad);
  const sin = Math.sin(stance.edgeRad);
  const widest = Math.max(...ski.halfWidthM);
  /** Deflection at which each node's edge reaches the snow surface. */
  const touchM = ski.halfWidthM.map(
    (half, i) => at(ski.baseHeightM, i) + ((widest - half) * sin) / cos,
  );

  const stiffness = beamStiffness(ski.bendingNm2, ski.lengthM);
  const load = bootLoad(ski, stance, stiffness.size);
  const points = GAUSS_POINTS.map(([t, weight]) => ({
    t,
    shape: hermite(t, elementM),
    lengthM: weight * elementM,
  }));

  const reactionAt = (deflection: number, element: number, t: number) =>
    snowReaction(
      (deflection - lerp(touchM, element, t)) * cos,
      2 * lerp(ski.halfWidthM, element, t),
      stance.edgeRad,
      snow.hardnessNm3,
    );

  const energy = (v: Float64Array) => {
    const internal = multiply(stiffness, v);
    let total = 0;
    for (let i = 0; i < v.length; i++) total += at(v, i) * (at(internal, i) / 2 - at(load, i));
    for (let element = 0; element < elements; element++) {
      for (const { t, shape, lengthM } of points) {
        total += (reactionAt(evaluate(v, element, shape), element, t).energyN * lengthM) / cos ** 2;
      }
    }
    return total;
  };

  // Start with the whole ski under the surface so that every element is held.
  let v = new Float64Array(stiffness.size);
  const start = Math.max(...touchM) + 0.001;
  for (let node = 0; node < nodes; node++) v[2 * node] = start;
  let current = energy(v);

  for (let iteration = 0; iteration < MAX_ITERATIONS; iteration++) {
    const tangent = { size: stiffness.size, values: stiffness.values.slice() };
    const residual = multiply(stiffness, v).map((force, i) => at(load, i) - force);
    for (let element = 0; element < elements; element++) {
      for (const { t, shape, lengthM } of points) {
        const { forceNm, slopeNm2 } = reactionAt(evaluate(v, element, shape), element, t);
        addShape(residual, element, shape, (-forceNm * lengthM) / cos);
        addOuter(tangent, element, shape, slopeNm2 * lengthM);
      }
    }
    // Negligible spring that keeps the matrix invertible when the ski rests on one point.
    for (let i = 0; i < tangent.values.length; i += 4) {
      tangent.values[i] = at(tangent.values, i) + 1e-6;
    }

    const step = solveBand(tangent, residual);
    let decrement = 0;
    for (let i = 0; i < step.length; i++) decrement += at(step, i) * at(residual, i);
    // Remaining error on the position, in metres, times the load.
    if (decrement < 1e-10 * stance.loadN + 1e-15) return describe(ski, v, touchM, stance, snow);

    let scale = 1;
    for (;;) {
      const next = v.map((value, i) => value + scale * at(step, i));
      const nextEnergy = energy(next);
      if (nextEnergy <= current - 1e-4 * scale * decrement) {
        v = next;
        current = nextEnergy;
        break;
      }
      scale /= 2;
      if (scale < 1e-10) return describe(ski, v, touchM, stance, snow);
    }
  }
  throw new Error('The ski did not reach equilibrium.');
}

function bootLoad(ski: SkiProfile, stance: Stance, size: number) {
  const load = new Float64Array(size);
  const elements = ski.bendingNm2.length - 1;
  const elementM = ski.lengthM / elements;
  const toeShare = 0.5 + (stance.forwardM ?? 0) / (2 * BINDING_HALF_SPAN_M);
  for (const [offsetM, share] of [
    [BINDING_HALF_SPAN_M, toeShare],
    [-BINDING_HALF_SPAN_M, 1 - toeShare],
  ] as const) {
    const position = (ski.bootCentreM + offsetM) / elementM;
    const element = Math.min(elements - 1, Math.floor(position));
    addShape(load, element, hermite(position - element, elementM), stance.loadN * share);
  }
  return load;
}

function describe(
  ski: SkiProfile,
  v: Float64Array,
  touchM: readonly number[],
  { edgeRad }: Stance,
  snow: Snow,
): Contact {
  const deflectionM = Float64Array.from(touchM, (_, node) => at(v, 2 * node));
  const depthM = deflectionM.map((value, node) =>
    Math.max(0, (value - at(touchM, node)) * Math.cos(edgeRad)),
  );
  const reactionNm = depthM.map(
    (depth, node) =>
      snowReaction(depth, 2 * at(ski.halfWidthM, node), edgeRad, snow.hardnessNm3).forceNm,
  );
  return { deflectionM, depthM, reactionNm };
}
