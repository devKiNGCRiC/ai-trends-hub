import Link from 'next/link'
import { DEMOS } from '@/lib/demos'
import { RunsOnBadge } from '@/components/demos/runs-on-badge'

// A ruled list rather than a card grid: each row reads left to right as
// "what it is, what it does, where it runs".
export function DemoList() {
  return (
    <ul className="border-t">
      {DEMOS.map((d) => (
        <li key={d.slug} className="border-b">
          <Link
            href={`/demos/${d.slug}`}
            className="group grid gap-x-8 gap-y-2 py-6 transition-colors hover:bg-surface md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] md:items-baseline md:px-3"
          >
            <span className="font-display text-2xl font-semibold leading-tight group-hover:text-primary group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
              {d.title}
            </span>
            <span className="max-w-[52ch] text-muted-foreground">
              {d.summary}
              <span className="mt-1 block text-sm">{d.model}</span>
            </span>
            <span className="md:justify-self-end">
              <RunsOnBadge runsOn={d.runsOn} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
