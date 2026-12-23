import { at } from './beam';
import { type Contact, pressSki, type SkiProfile, type Stance } from './contact';
import type { Snow } from './snow';

export const GRAVITY = 9.81;

export interface Turn {
  readonly contact: Contact;
  /** Radius of the edge line pressed in the snow. Real turns also skid, so they are wider. */
  readonly radiusM: number;
  /** Speed at which this radius and edge angle balance on flat ground. */
  readonly speedMs: number;
  /** Side force the track can hold over the side force asked, on average along the edge. */
  readonly gripReserve: number;
  /** Share of the engaged edge where the snow gives way under the side force. */
  readonly brokenShare: number;
  /** Share of the ski length with its edge in the snow. */
  readonly engagedShare: number;
  /** Spread of the reaction around the boot (N·m²), the stability index M2 of Truong 2018. */
  readonly stabilityNm2: number;
}

const sum = (count: number, term: (i: number) => number) => {
  let total = 0;
  for (let i = 0; i < count; i++) total += term(i);
  return total;
};

/** Force on the base of the outside ski when the skier leans exactly along the turn. */
export const balancedLoadN = (massKg: number, edgeRad: number) =>
  (massKg * GRAVITY) / Math.cos(edgeRad);

export function carve(ski: SkiProfile, stance: Stance, snow: Snow): Turn {
  const contact = pressSki(ski, stance, snow);
  const nodes = ski.halfWidthM.length;
  const spacingM = ski.lengthM / (nodes - 1);
  const { edgeRad } = stance;
  const radiusM = edgeRadius(ski, contact, edgeRad);
  const engaged = Array.from(contact.depthM.keys()).filter((i) => at(contact.depthM, i) > 0);
  const demandN = sum(nodes, (i) => at(contact.reactionNm, i)) * Math.tan(edgeRad);
  const holdN = sum(nodes, (i) => snow.shearStrengthPa * at(contact.depthM, i));
  return {
    contact,
    radiusM,
    speedMs: Math.sqrt(GRAVITY * radiusM * Math.tan(edgeRad)),
    gripReserve: holdN / demandN,
    brokenShare:
      engaged.filter(
        (i) =>
          at(contact.reactionNm, i) * Math.tan(edgeRad) >
          snow.shearStrengthPa * at(contact.depthM, i),
      ).length / engaged.length,
    engagedShare: engaged.length / nodes,
    stabilityNm2:
      sum(nodes, (i) => at(contact.reactionNm, i) * (i * spacingM - ski.bootCentreM) ** 2) *
      spacingM,
  };
}

/** Least-squares parabola through the engaged edge, projected on the snow surface. */
function edgeRadius(ski: SkiProfile, contact: Contact, edgeRad: number) {
  const nodes = ski.halfWidthM.length;
  const spacingM = ski.lengthM / (nodes - 1);
  const engaged: [number, number][] = [];
  for (let i = 0; i < nodes; i++) {
    if (at(contact.depthM, i) <= 0) continue;
    const bentM = at(contact.deflectionM, i) - at(ski.baseHeightM, i);
    engaged.push([
      i * spacingM - ski.bootCentreM,
      at(ski.halfWidthM, i) * Math.cos(edgeRad) - bentM * Math.sin(edgeRad),
    ]);
  }
  const mean = (term: (x: number, y: number) => number) =>
    engaged.reduce((total, [x, y]) => total + term(x, y), 0) / engaged.length;
  const centre = mean((x) => x);
  const m2 = mean((x) => (x - centre) ** 2);
  const m3 = mean((x) => (x - centre) ** 3);
  const m4 = mean((x) => (x - centre) ** 4);
  const y0 = mean((_, y) => y);
  const slope = mean((x, y) => (x - centre) * (y - y0));
  const bend = mean((x, y) => ((x - centre) ** 2 - m2) * (y - y0));
  const curvature = (2 * (bend - (m3 / m2) * slope)) / (m4 - m2 ** 2 - m3 ** 2 / m2);
  return curvature > 0 ? 1 / curvature : Number.POSITIVE_INFINITY;
}

/** Moment of inertia around the boot: what the leg feels when pivoting the ski. */
export function swingInertia(ski: SkiProfile) {
  const nodes = ski.massKgm.length;
  const spacingM = ski.lengthM / (nodes - 1);
  return sum(nodes, (i) => at(ski.massKgm, i) * (i * spacingM - ski.bootCentreM) ** 2) * spacingM;
}

/** Base area in front of and behind the boot centre. */
export function baseArea(ski: SkiProfile) {
  const nodes = ski.halfWidthM.length;
  const spacingM = ski.lengthM / (nodes - 1);
  const area = (keep: (x: number) => boolean) =>
    sum(nodes, (i) => (keep(i * spacingM) ? 2 * at(ski.halfWidthM, i) : 0)) * spacingM;
  return { frontM2: area((x) => x >= ski.bootCentreM), rearM2: area((x) => x < ski.bootCentreM) };
}
