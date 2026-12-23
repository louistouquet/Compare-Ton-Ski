import { at } from './beam';
import type { SkiProfile } from './contact';

/** Everything needed to rebuild a ski. Lengths in metres, measured along the running surface. */
export interface SkiShape {
  readonly lengthM: number;
  readonly massKg: number;
  readonly tipWidthM: number;
  readonly waistWidthM: number;
  readonly tailWidthM: number;
  /** One radius for the whole sidecut, or one per zone. */
  readonly radiusM: number | ZoneRadii;
  /** From the widest point of the tail to the end of the ski. */
  readonly tailTaperM: number;
  /** From the widest point of the tip to the end of the ski. Deduced when there is one radius. */
  readonly tipTaperM?: number;
  /** Waist relative to the boot centre, negative towards the tail. Deduced with one radius. */
  readonly waistShiftM?: number;
  /** Boot centre relative to the middle of the ski, negative towards the tail. */
  readonly mountM: number;
  readonly camberM: number;
  readonly tipRockerM: number;
  readonly tailRockerM: number;
  readonly tipHeightM: number;
  readonly tailHeightM: number;
  /** Mean over the central part of the ski, the figure laboratories publish. */
  readonly meanBendingNm2: number;
  /** 1 for the measured reference profile, above 1 for softer ends. */
  readonly endSoftness: number;
  /**
   * How mass per metre follows stiffness: 0 when it only follows width, 1/3 for a solid section
   * whose thickness alone changes. Real sandwich skis fall in between.
   */
  readonly massExponent: number;
}

export interface ZoneRadii {
  readonly tip: number;
  readonly front: number;
  readonly centre: number;
  readonly tail: number;
}

const TIP_ZONE_M = 0.1;

/**
 * Bending stiffness of an all-mountain ski (171 cm, 94 mm waist) read from figure 1a of
 * Brousseau and Lussier Desbiens 2018, Proceedings 2(6), 316: position from the boot centre as a
 * share of ski length, then share of the maximum. Read by eye, about ±5 %.
 */
const REFERENCE_BENDING = [
  [-0.263, 0.243],
  [-0.234, 0.318],
  [-0.175, 0.564],
  [-0.117, 0.831],
  [-0.058, 0.89],
  [0, 1],
  [0.058, 0.964],
  [0.117, 0.929],
  [0.175, 0.727],
  [0.234, 0.49],
  [0.292, 0.371],
  [0.351, 0.223],
  [0.38, 0.184],
] as const;

function referenceBending(position: number) {
  const first = REFERENCE_BENDING[0];
  if (position <= first[0]) return first[1];
  for (let i = 1; i < REFERENCE_BENDING.length; i++) {
    const [x0, y0] = REFERENCE_BENDING[i - 1] as readonly [number, number];
    const [x1, y1] = REFERENCE_BENDING[i] as readonly [number, number];
    if (position <= x1) return y0 + ((y1 - y0) * (position - x0)) / (x1 - x0);
  }
  return 0.184;
}

/** Depth gained at `distance` from the waist when crossing zones of constant radius. */
function zoneDepth(distance: number, zones: readonly (readonly [number, number])[]) {
  let depth = 0;
  let slope = 0;
  let start = 0;
  for (const [end, radius] of zones) {
    const run = Math.min(distance, end) - start;
    if (run <= 0) continue;
    depth += slope * run + run ** 2 / (2 * radius);
    slope += run / radius;
    start = Math.min(distance, end);
  }
  return depth;
}

/** Extent of the underfoot radius that makes the zones reach the published width. */
function solveCentreZone(
  spanM: number,
  depthM: number,
  zones: (centreEnd: number) => readonly (readonly [number, number])[],
) {
  const error = (centreEnd: number) => zoneDepth(spanM, zones(centreEnd)) - depthM;
  if (error(0) > 0 || error(spanM) < 0) return undefined;
  let low = 0;
  let high = spanM;
  for (let i = 0; i < 40; i++) {
    const middle = (low + high) / 2;
    if (error(middle) > 0) high = middle;
    else low = middle;
  }
  return zones(low);
}

/** Half sidecut depth as a function of the distance to the waist, and where the waist sits. */
function sidecut(shape: SkiShape) {
  const tipDepthM = (shape.tipWidthM - shape.waistWidthM) / 2;
  const tailDepthM = (shape.tailWidthM - shape.waistWidthM) / 2;
  const { radiusM } = shape;
  if (typeof radiusM === 'number') {
    const frontM = Math.sqrt(2 * radiusM * tipDepthM);
    const rearM = Math.sqrt(2 * radiusM * tailDepthM);
    const arc = (x: number) => x ** 2 / (2 * radiusM);
    return { frontM, rearM, waistM: shape.tailTaperM + rearM, front: arc, rear: arc };
  }
  const { tipTaperM, waistShiftM } = shape;
  if (tipTaperM === undefined || waistShiftM === undefined) return undefined;
  const waistM = shape.lengthM / 2 + shape.mountM + waistShiftM;
  const frontM = shape.lengthM - tipTaperM - waistM;
  const rearM = waistM - shape.tailTaperM;
  const frontZones = solveCentreZone(frontM, tipDepthM, (end) => [
    [end, radiusM.centre],
    [Math.max(end, frontM - TIP_ZONE_M), radiusM.front],
    [frontM, radiusM.tip],
  ]);
  const rearZones = solveCentreZone(rearM, tailDepthM, (end) => [
    [end, radiusM.centre],
    [rearM, radiusM.tail],
  ]);
  if (!frontZones || !rearZones) return undefined;
  return {
    frontM,
    rearM,
    waistM,
    front: (x: number) => zoneDepth(x, frontZones),
    rear: (x: number) => zoneDepth(x, rearZones),
  };
}

/** Rebuilds the ski, or returns undefined when widths, radii and lengths contradict each other. */
export function buildSki(shape: SkiShape, nodes = 81): SkiProfile | undefined {
  const cut = sidecut(shape);
  if (!cut) return undefined;
  const { lengthM } = shape;
  const tipTaperM = lengthM - cut.waistM - cut.frontM;
  if (tipTaperM < 0.03) return undefined;

  const xM = Array.from({ length: nodes }, (_, i) => (i * lengthM) / (nodes - 1));
  const bootCentreM = lengthM / 2 + shape.mountM;
  const waistHalfM = shape.waistWidthM / 2;

  const halfWidthM = xM.map((x) => {
    const ahead = x - cut.waistM;
    if (ahead >= 0) {
      if (ahead <= cut.frontM) return waistHalfM + cut.front(ahead);
      return (shape.tipWidthM / 2) * taper((ahead - cut.frontM) / tipTaperM);
    }
    if (-ahead <= cut.rearM) return waistHalfM + cut.rear(-ahead);
    return (shape.tailWidthM / 2) * taper((-ahead - cut.rearM) / shape.tailTaperM);
  });

  const rearContactM = shape.tailRockerM;
  const frontContactM = lengthM - shape.tipRockerM;
  const baseHeightM = xM.map((x) => {
    if (x < rearContactM) return shape.tailHeightM * ((rearContactM - x) / rearContactM) ** 2;
    if (x > frontContactM) {
      return shape.tipHeightM * ((x - frontContactM) / shape.tipRockerM) ** 2;
    }
    const t = (x - rearContactM) / (frontContactM - rearContactM);
    return shape.camberM * 4 * t * (1 - t);
  });

  const relative = xM.map(
    (x) => referenceBending((x - bootCentreM) / lengthM) ** shape.endSoftness,
  );
  const measured = relative.filter((_, i) => {
    const position = (at(xM, i) - bootCentreM) / lengthM;
    return position >= -0.263 && position <= 0.38;
  });
  const mean = measured.reduce((sum, value) => sum + value, 0) / measured.length;
  const bendingNm2 = relative.map((value) => (value * shape.meanBendingNm2) / mean);

  const { massExponent } = shape;
  const section = halfWidthM.map(
    (half, i) => half ** (1 - massExponent) * at(bendingNm2, i) ** massExponent,
  );
  const spacingM = lengthM / (nodes - 1);
  const sectionSum = section.reduce((sum, value) => sum + value, 0) * spacingM;
  const massKgm = section.map((value) => (value * shape.massKg) / sectionSum);

  return { lengthM, bootCentreM, halfWidthM, baseHeightM, bendingNm2, massKgm };
}

/** Rounded end: full width at 0, 30 % of it at 1. */
const taper = (t: number) => 0.3 + 0.7 * Math.sqrt(Math.max(0, 1 - Math.min(1, t) ** 2));
