import Link from 'next/link'
import { SiteFrame } from '@/components/layouts/page-shell'
import { LossMap } from '@/components/home/loss-map'
import { DemoList } from '@/components/demos/demo-list'
import { NoteList } from '@/components/notes/note-list'
import { AdSlot } from '@/components/ads/ad-slot'
import { NOTES } from '@/content/notes'

export default function Home() {
  return (
    <SiteFrame>
      {/* Hero: the one bold element on the site. */}
      <section className="container mx-auto grid items-center gap-10 pb-16 pt-10 md:pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div>
          <h1 className="text-[2.6rem] font-bold leading-[1.02] sm:text-6xl lg:text-[4.1rem]">
            Try real AI models, then see how they work.
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg text-muted-foreground">
            Five small demos running actual models, some right on your device, each with a plain explanation of
            what it&apos;s doing. Free, and no sign-up.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/demos"
              className="inline-flex h-11 items-center rounded-md bg-primary px-5 font-bold text-primary-foreground hover:bg-primary/90"
            >
              Open the demos
            </Link>
            <Link href="/notes/gradient-descent" className="font-bold text-primary underline underline-offset-4 hover:no-underline">
              What is this map?
            </Link>
          </div>
        </div>

        <div>
          <LossMap />
        </div>
      </section>

      <section className="container mx-auto pt-8" aria-labelledby="demos-heading">
        <h2 id="demos-heading" className="mb-6 text-3xl font-bold md:text-4xl">
          Pick a model to try
        </h2>
        <DemoList />
      </section>

      <div className="container mx-auto">
        <AdSlot />
      </div>

      <section className="container mx-auto pt-12" aria-labelledby="notes-heading">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="notes-heading" className="text-3xl font-bold md:text-4xl">
            Field notes
          </h2>
          <Link href="/notes" className="font-bold text-primary underline underline-offset-4 hover:no-underline">
            All {NOTES.length} notes
          </Link>
        </div>
        <NoteList notes={NOTES.slice(0, 4)} />
      </section>

      <section className="container mx-auto pt-20">
        <div className="max-w-[62ch] border-l-[3px] border-contour pl-6">
          <p className="font-display text-2xl leading-snug">
            I built this site to learn how these models behave by using them, the same way you learn a trail by
            walking it.
          </p>
          <p className="mt-4 text-muted-foreground">
            Raj Roy, developer and solo traveller from Assam.{' '}
            <Link href="/about" className="text-primary underline">
              More about the site
            </Link>
          </p>
        </div>
      </section>
    </SiteFrame>
  )
}
