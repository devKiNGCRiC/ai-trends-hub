import { Cloud, Smartphone } from 'lucide-react'
import { RUNS_ON_LABEL } from '@/lib/demos'

// Where your data goes is the one fact every visitor should see first.
export function RunsOnBadge({ runsOn }: { runsOn: 'device' | 'server' }) {
  const Icon = runsOn === 'device' ? Smartphone : Cloud
  return (
    <span
      className={
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.8rem] ' +
        (runsOn === 'device' ? 'border-contour/60 text-foreground' : 'text-muted-foreground')
      }
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {RUNS_ON_LABEL[runsOn]}
    </span>
  )
}
