/**
 * Euler-Bernoulli beam with variable bending stiffness, two-node Hermite elements.
 * Unknowns alternate deflection (m) and slope (rad) at each node.
 */

export type Hermite = readonly [number, number, number, number];

const HALF_BAND = 4;

/** Symmetric matrix stored as `HALF_BAND` diagonals, row-major from the main diagonal. */
export interface BandMatrix {
  readonly size: number;
  readonly values: Float64Array;
}

export const GAUSS_POINTS = [
  [0.5 - Math.sqrt(3) / 6, 0.5],
  [0.5 + Math.sqrt(3) / 6, 0.5],
] as const;

export function hermite(t: number, elementM: number): Hermite {
  return [
    1 - 3 * t ** 2 + 2 * t ** 3,
    elementM * (t - 2 * t ** 2 + t ** 3),
    3 * t ** 2 - 2 * t ** 3,
    elementM * (t ** 3 - t ** 2),
  ];
}

export function hermiteCurvature(t: number, elementM: number): Hermite {
  return [
    (12 * t - 6) / elementM ** 2,
    (6 * t - 4) / elementM,
    (6 - 12 * t) / elementM ** 2,
    (6 * t - 2) / elementM,
  ];
}

export const at = (values: ArrayLike<number>, index: number) => values[index] as number;

export const lerp = (values: ArrayLike<number>, element: number, t: number) =>
  at(values, element) * (1 - t) + at(values, element + 1) * t;

/** Adds `scale * shape * shapeᵀ` for one element. */
export function addOuter(matrix: BandMatrix, element: number, shape: Hermite, scale: number) {
  const first = 2 * element;
  for (let row = 0; row < 4; row++) {
    for (let col = row; col < 4; col++) {
      const index = (first + row) * HALF_BAND + (col - row);
      matrix.values[index] = at(matrix.values, index) + scale * at(shape, row) * at(shape, col);
    }
  }
}

export function addShape(vector: Float64Array, element: number, shape: Hermite, scale: number) {
  for (let i = 0; i < 4; i++) {
    vector[2 * element + i] = at(vector, 2 * element + i) + scale * at(shape, i);
  }
}

export function evaluate(vector: Float64Array, element: number, shape: Hermite) {
  let sum = 0;
  for (let i = 0; i < 4; i++) sum += at(vector, 2 * element + i) * at(shape, i);
  return sum;
}

/** Stiffness matrix for nodes evenly spaced over `lengthM`, EI given at the nodes in N·m². */
export function beamStiffness(bendingNm2: ArrayLike<number>, lengthM: number): BandMatrix {
  const elements = bendingNm2.length - 1;
  const elementM = lengthM / elements;
  const size = 2 * bendingNm2.length;
  const matrix = { size, values: new Float64Array(size * HALF_BAND) };
  for (let element = 0; element < elements; element++) {
    for (const [t, weight] of GAUSS_POINTS) {
      const shape = hermiteCurvature(t, elementM);
      addOuter(matrix, element, shape, lerp(bendingNm2, element, t) * weight * elementM);
    }
  }
  return matrix;
}

export function multiply(matrix: BandMatrix, vector: Float64Array): Float64Array {
  const result = new Float64Array(matrix.size);
  for (let row = 0; row < matrix.size; row++) {
    for (let offset = 0; offset < HALF_BAND && row + offset < matrix.size; offset++) {
      const value = at(matrix.values, row * HALF_BAND + offset);
      result[row] = at(result, row) + value * at(vector, row + offset);
      if (offset > 0) {
        result[row + offset] = at(result, row + offset) + value * at(vector, row);
      }
    }
  }
  return result;
}

/** Solves `matrix · x = right` by LDLᵀ. The matrix must be positive definite. */
export function solveBand(matrix: BandMatrix, right: Float64Array): Float64Array {
  const { size } = matrix;
  const factor = matrix.values.slice();
  const x = right.slice();
  for (let pivot = 0; pivot < size; pivot++) {
    const diagonal = at(factor, pivot * HALF_BAND);
    if (!(diagonal > 0)) throw new Error('The beam is not held: singular stiffness matrix.');
    const reach = Math.min(HALF_BAND, size - pivot);
    for (let i = 1; i < reach; i++) {
      const ratio = at(factor, pivot * HALF_BAND + i) / diagonal;
      for (let j = i; j < reach; j++) {
        const index = (pivot + i) * HALF_BAND + (j - i);
        factor[index] = at(factor, index) - ratio * at(factor, pivot * HALF_BAND + j);
      }
      x[pivot + i] = at(x, pivot + i) - ratio * at(x, pivot);
    }
  }
  for (let row = size - 1; row >= 0; row--) {
    let sum = at(x, row);
    for (let i = 1; i < HALF_BAND && row + i < size; i++) {
      sum -= at(factor, row * HALF_BAND + i) * at(x, row + i);
    }
    x[row] = sum / at(factor, row * HALF_BAND);
  }
  return x;
}
