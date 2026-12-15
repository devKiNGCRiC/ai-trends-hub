import Link from 'next/link'
import { SiteFrame } from '@/components/layouts/page-shell'
import { AdSlot } from '@/components/ads/ad-slot'
import { RunsOnBadge } from '@/components/demos/runs-on-badge'
import { getDemo, DEMOS } from '@/lib/demos'
import { getNote } from '@/content/notes'

// Shared layout for every demo: the tool first, its spec sheet beside it,
// then a plain-language explainer underneath.
export function DemoPage({
  slug,
  children,
  explainer,
}: {
  slug: string
  children: React.ReactNode
  explainer: React.ReactNode
}) {
  const demo = getDemo(slug)
  const note = getNote(demo.note)
  const others = DEMOS.filter((d) => d.slug !== slug)

  return (
    <SiteFrame>
      <div className="container mx-auto pt-10 md:pt-14">
        <p className="text-sm">
          <Link href="/demos" className="text-muted-foreground underline hover:text-foreground">
            All demos
          </Link>
        </p>
        <h1 className="mt-3 text-4xl font-bold md:text-[3.2rem]">{demo.title}</h1>
        <p className="mt-3 max-w-[58ch] text-lg text-muted-foreground">{demo.summary}</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <div className="workbench min-w-0">{children}</div>

          <aside aria-label="About this model" className="text-sm">
            <RunsOnBadge runsOn={demo.runsOn} />
            <dl className="mt-5 space-y-4">
              <div>
                <dt className="font-bold">Model</dt>
                <dd className="text-muted-foreground">{demo.model}</dd>
              </div>
              <div>
                <dt className="font-bold">Learned from</dt>
                <dd className="text-muted-foreground">{demo.trainedOn}</dd>
              </div>
              {demo.download && (
                <div>
                  <dt className="font-bold">Download</dt>
                  <dd className="text-muted-foreground">{demo.download}</dd>
                </div>
              )}
              <div>
                <dt className="font-bold">Your data</dt>
                <dd className="text-muted-foreground">
                  {demo.runsOn === 'device'
                    ? 'Stays on your device. Nothing is uploaded.'
                    : 'Sent to the model provider to get an answer. Not stored by this site.'}
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <AdSlot />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <article className="prose-notes">{explainer}</article>
          <nav aria-label="Keep exploring" className="space-y-6 text-sm">
            {note && (
              <div>
                <h2 className="font-display text-base font-semibold">Read more</h2>
                <Link href={`/notes/${note.slug}`} className="mt-1 block text-primary underline">
                  {note.title}
                </Link>
              </div>
            )}
            <div>
              <h2 className="font-display text-base font-semibold">Other demos</h2>
              <ul className="mt-1 space-y-1">
                {others.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/demos/${d.slug}`} className="text-primary underline">
                      {d.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </SiteFrame>
  )
}
