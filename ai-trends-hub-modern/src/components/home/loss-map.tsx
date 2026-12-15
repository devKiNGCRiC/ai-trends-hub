'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { contours } from 'd3-contour'
import { descend, reachedGlobalMin, sampleGrid, type Step } from '@/lib/landscape'

// The hero: a topographic map of a loss function, with gradient descent
// walking downhill on it. Height is how wrong a model is; training walks down.

const NX = 96
const NY = 64
const LEVELS = 18
const FIRST_START = { x: 0.95, y: 0.93 }

function ringsToPath(coordinates: number[][][][]): string {
  return coordinates
    .flatMap((polygon) => polygon.map((ring) => 'M' + ring.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join('L') + 'Z'))
    .join('')
}

export function LossMap() {
  const { bands, minLoss } = useMemo(() => {
    const values = sampleGrid(NX, NY)
    const gen = contours().size([NX, NY]).thresholds(LEVELS)
    const result = gen(values)
    return {
      bands: result.map((c, i) => ({ d: ringsToPath(c.coordinates as number[][][][]), i })),
      minLoss: Math.min(...values),
    }
  }, [])

  const [path, setPath] = useState<Step[]>([])
  const [shown, setShown] = useState(0)
  const frame = useRef<number>(0)
  const svgRef = useRef<SVGSVGElement>(null)

  const start = useCallback((p: { x: number; y: number }) => {
    cancelAnimationFrame(frame.current)
    const next = descend(p)
    setPath(next)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(next.length)
      return
    }
    setShown(1)
    let last = performance.now()
    const tick = (now: number) => {
      // About 60 steps a second, independent of frame rate.
      const advance = Math.floor((now - last) / 16)
      if (advance > 0) {
        last = now
        setShown((s) => {
          const n = Math.min(next.length, s + advance)
          if (n < next.length) frame.current = requestAnimationFrame(tick)
          return n
        })
      } else {
        frame.current = requestAnimationFrame(tick)
      }
    }
    frame.current = requestAnimationFrame(tick)
  }, [])

  useEffect(() => {
    start(FIRST_START)
    return () => cancelAnimationFrame(frame.current)
  }, [start])

  function onClick(e: React.MouseEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    start({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height })
  }

  const visible = path.slice(0, shown)
  const head = visible[visible.length - 1]
  const done = path.length > 0 && shown >= path.length
  const trail = visible.map((p) => `${(p.x * NX).toFixed(2)},${(p.y * NY).toFixed(2)}`).join(' ')

  let status = 'This map is a model learning. Height is how wrong it is, and training walks downhill. Click the map to start a new walk.'
  if (done) {
    status = reachedGlobalMin(path)
      ? 'Reached the deepest valley: the lowest loss on this map.'
      : 'Stuck in a shallow valley. That is a local minimum, and real training runs into it too.'
  }

  return (
    <figure className="relative">
      <div className="relative overflow-hidden rounded-[14px] border bg-surface">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${NX} ${NY}`}
          preserveAspectRatio="none"
          className="block h-auto w-full cursor-crosshair touch-manipulation"
          style={{ aspectRatio: `${NX} / ${NY}` }}
          onClick={onClick}
          role="img"
          aria-label="Contour map of a loss function. A marker walks downhill from its starting point toward a valley."
        >
          {/* Valleys read like lakes: tint the whole map, then cover everything
              above the third contour (d3 fills the area above a threshold) in paper. */}
          <rect width={NX} height={NY} fill="hsl(var(--primary))" fillOpacity={0.16} />
          {bands[3] && <path d={bands[3].d} fill="hsl(var(--surface))" />}
          {bands.map((b) => (
            <path
              key={b.i}
              d={b.d}
              fill="none"
              stroke="hsl(var(--contour))"
              strokeOpacity={b.i % 4 === 0 ? 0.85 : 0.45}
              strokeWidth={b.i % 4 === 0 ? 1.4 : 0.7}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {visible.length > 1 && (
            <>
              <polyline points={trail} fill="none" stroke="hsl(var(--foreground))" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              <polyline points={trail} fill="none" stroke="hsl(var(--blaze))" strokeWidth={2} strokeDasharray="5 4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </>
          )}
          {head && (
            <circle
              cx={head.x * NX}
              cy={head.y * NY}
              r={1.5}
              fill="hsl(var(--blaze))"
              stroke="hsl(var(--foreground))"
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>

        <div className="pointer-events-none absolute bottom-3 left-3 rounded-md border bg-background/90 px-3 py-2 text-sm tabular-nums shadow-sm backdrop-blur-[2px]">
          <div>
            Step {Math.max(0, shown - 1)}
            <span className="text-muted-foreground"> / loss </span>
            {head ? Math.max(0, head.loss - minLoss).toFixed(2) : '–'}
          </div>
        </div>
      </div>
      <figcaption className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-start sm:justify-between">
        <p aria-live="polite" className="max-w-[46ch]">
          {status}
        </p>
        <button
          type="button"
          onClick={() => start({ x: 0.05 + Math.random() * 0.9, y: 0.05 + Math.random() * 0.9 })}
          className="shrink-0 self-start text-primary underline underline-offset-4 hover:no-underline"
        >
          Drop a new starting point
        </button>
      </figcaption>
    </figure>
  )
}
