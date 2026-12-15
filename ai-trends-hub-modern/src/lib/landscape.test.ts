import { describe, expect, it } from 'vitest'
import { descend, loss, reachedGlobalMin, sampleGrid, GLOBAL_MIN } from './landscape'

describe('loss landscape', () => {
  it('is lowest at the global minimum', () => {
    const values = sampleGrid(60, 40)
    const min = Math.min(...values)
    expect(loss(GLOBAL_MIN.x, GLOBAL_MIN.y)).toBeLessThanOrEqual(min + 0.01)
  })

  it('gradient descent never goes uphill by more than a rounding error', () => {
    const path = descend({ x: 0.95, y: 0.93 })
    for (let i = 1; i < path.length; i++) {
      expect(path[i].loss).toBeLessThanOrEqual(path[i - 1].loss + 1e-6)
    }
  })

  it('the hero start point reaches the deepest valley', () => {
    expect(reachedGlobalMin(descend({ x: 0.95, y: 0.93 }))).toBe(true)
  })

  it('some start points get stuck in a local minimum (the point the hero makes)', () => {
    const path = descend({ x: 0.2, y: 0.25 })
    expect(reachedGlobalMin(path)).toBe(false)
    expect(path.length).toBeLessThan(400)
  })

  it('stays inside the map', () => {
    for (const start of [{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }]) {
      for (const p of descend(start)) {
        expect(p.x).toBeGreaterThanOrEqual(0)
        expect(p.x).toBeLessThanOrEqual(1)
        expect(p.y).toBeGreaterThanOrEqual(0)
        expect(p.y).toBeLessThanOrEqual(1)
      }
    }
  })
})
