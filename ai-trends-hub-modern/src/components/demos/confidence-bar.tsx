// A model's confidence, drawn as a blaze-yellow bar on a ruled track.
export function ConfidenceBar({ label, value }: { label: string; value: number }) {
  const pct = Math.max(0, Math.min(1, value)) * 100
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-3">
        <span className="font-bold capitalize">{label}</span>
        <span className="tabular-nums text-muted-foreground">{pct.toFixed(1)}%</span>
      </div>
      <div
        className="h-3 overflow-hidden rounded-sm border border-foreground/30 bg-background"
        role="meter"
        aria-label={`${label} confidence`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
      >
        <div className="h-full bg-blaze transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
