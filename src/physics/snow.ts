/**
 * Groomed snow. The reaction is proportional to the displaced volume (hardness) and side hold
 * is proportional to edge depth (shear strength).
 * Mössner et al. 2013, Journal of Glaciology 59(218); values from Federolf 2006 as converted there.
 * Valid for compacted snow only: deep powder and glare ice are outside the measurements.
 */
export interface Snow {
  /** Force per displaced volume, N/m³. */
  readonly hardnessNm3: number;
  /** Shear stress at which the edge track gives way, Pa. */
  readonly shearStrengthPa: number;
}

export const SNOWS = {
  race: { hardnessNm3: 0.21e9, shearStrengthPa: 0.52e6 },
  groomed: { hardnessNm3: 0.16e9, shearStrengthPa: 0.086e6 },
  spring: { hardnessNm3: 0.022e9, shearStrengthPa: 0.094e6 },
} as const satisfies Record<string, Snow>;

/**
 * Reaction per metre of ski, normal to the snow surface, for an edge sunk `depthM` below it.
 * The displaced section is a triangle until the whole base is in the snow, then a trapezium.
 */
export function snowReaction(depthM: number, widthM: number, edgeRad: number, hardnessNm3: number) {
  if (depthM <= 0) return { forceNm: 0, slopeNm2: 0, energyN: 0 };
  const fullDepthM = widthM * Math.sin(edgeRad);
  const tan = Math.tan(edgeRad);
  if (depthM <= fullDepthM) {
    return {
      forceNm: (hardnessNm3 * depthM ** 2) / (2 * tan),
      slopeNm2: (hardnessNm3 * depthM) / tan,
      energyN: (hardnessNm3 * depthM ** 3) / (6 * tan),
    };
  }
  const slopeNm2 = hardnessNm3 * widthM * Math.cos(edgeRad);
  const energyAtFullN = fullDepthM > 0 ? (hardnessNm3 * fullDepthM ** 3) / (6 * tan) : 0;
  return {
    forceNm: slopeNm2 * (depthM - fullDepthM / 2),
    slopeNm2,
    energyN: energyAtFullN + (slopeNm2 * depthM * (depthM - fullDepthM)) / 2,
  };
}
