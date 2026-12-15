// A small 2-D "loss landscape" and plain gradient descent over it.
// Pure functions only, so the hero map and the tests share the same maths.
//
// Coordinates are in the unit square: x and y from 0 to 1.

type Bump = { x: number; y: number; h: number; s: number }

// Negative h = a valley (low loss), positive h = a hill.
const FEATURES: Bump[] = [
  { x: 0.72, y: 0.6, h: -1.0, s: 0.13 }, // the deepest valley: the global minimum
  { x: 0.24, y: 0.32, h: -0.62, s: 0.09 }, // a shallower valley: a local minimum
  { x: 0.3, y: 0.8, h: -0.48, s: 0.08 }, // another local minimum
  { x: 0.5, y: 0.42, h: 0.5, s: 0.1 }, // a ridge between them
  { x: 0.84, y: 0.22, h: 0.32, s: 0.08 },
  { x: 0.1, y: 0.62, h: 0.25, s: 0.07 },
]

export const GLOBAL_MIN = { x: FEATURES[0].x, y: FEATURES[0].y }

export function loss(x: number, y: number): number {
  // A gentle bowl keeps the walk from running off the edge of the map.
  let v = 1.2 + 0.9 * ((x - 0.5) ** 2 + (y - 0.5) ** 2)
  for (const f of FEATURES) {
    v += f.h * Math.exp(-((x - f.x) ** 2 + (y - f.y) ** 2) / (2 * f.s * f.s))
  }
  return v
}

export function gradient(x: number, y: number, eps = 1e-4): [number, number] {
  return [
    (loss(x + eps, y) - loss(x - eps, y)) / (2 * eps),
    (loss(x, y + eps) - loss(x, y - eps)) / (2 * eps),
  ]
}

export type Step = { x: number; y: number; loss: number }

// Plain gradient descent, no momentum, so it can get stuck in a local
// minimum, which is the point the hero is making.
export function descend(
  start: { x: number; y: number },
  { learningRate = 0.004, maxStep = 0.018, maxSteps = 400, tolerance = 0.015 } = {}
): Step[] {
  let { x, y } = start
  const path: Step[] = [{ x, y, loss: loss(x, y) }]
  for (let i = 0; i < maxSteps; i++) {
    const [gx, gy] = gradient(x, y)
    const norm = Math.hypot(gx, gy)
    if (norm < tolerance) break
    let dx = -learningRate * gx
    let dy = -learningRate * gy
    const len = Math.hypot(dx, dy)
    if (len > maxStep) {
      dx = (dx / len) * maxStep
      dy = (dy / len) * maxStep
    }
    x = Math.min(1, Math.max(0, x + dx))
    y = Math.min(1, Math.max(0, y + dy))
    path.push({ x, y, loss: loss(x, y) })
  }
  return path
}

// Loss values on a grid, row-major, sampled at cell centres (what d3-contour expects).
export function sampleGrid(nx: number, ny: number): number[] {
  const values = new Array<number>(nx * ny)
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      values[i + j * nx] = loss((i + 0.5) / nx, (j + 0.5) / ny)
    }
  }
  return values
}

// True when a walk ended in the deepest valley rather than a local one.
export function reachedGlobalMin(path: Step[]): boolean {
  const end = path[path.length - 1]
  return Math.hypot(end.x - GLOBAL_MIN.x, end.y - GLOBAL_MIN.y) < 0.06
}
