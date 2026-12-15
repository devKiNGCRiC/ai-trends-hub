import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteFrame } from '@/components/layouts/page-shell'
import { AdSlot } from '@/components/ads/ad-slot'
import { NoteList } from '@/components/notes/note-list'
import { NOTES, getNote } from '@/content/notes'
import { DEMOS } from '@/lib/demos'
import { SITE } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return NOTES.map((n) => ({ slug: n.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = getNote((await params).slug)
  if (!note) return {}
  return {
    title: note.title,
    description: note.dek,
    alternates: { canonical: `/notes/${note.slug}` },
    openGraph: { type: 'article', title: note.title, description: note.dek, publishedTime: note.published },
  }
}

export default async function NotePage({ params }: Props) {
  const note = getNote((await params).slug)
  if (!note) notFound()

  const demo = note.demo ? DEMOS.find((d) => d.slug === note.demo) : undefined
  const more = NOTES.filter((n) => n.slug !== note.slug).slice(0, 2)
  const published = new Date(note.published + 'T00:00:00Z').toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: note.title,
    description: note.dek,
    datePublished: note.published,
    author: { '@type': 'Person', name: SITE.author, url: SITE.authorUrl },
    publisher: { '@type': 'Organization', name: SITE.name },
    mainEntityOfPage: `${SITE.url}/notes/${note.slug}`,
  }

  const { Body } = note

  return (
    <SiteFrame>
      <article className="container mx-auto max-w-3xl pt-10 md:pt-14">
        <p className="text-sm">
          <Link href="/notes" className="text-muted-foreground underline hover:text-foreground">
            Field notes
          </Link>
        </p>
        <h1 className="mt-3 text-4xl font-bold md:text-5xl">{note.title}</h1>
        <p className="mt-4 text-xl text-muted-foreground">{note.dek}</p>
        <p className="mt-4 text-sm text-muted-foreground">
          By {SITE.author}, <time dateTime={note.published}>{published}</time>. {note.minutes} min read.
        </p>

        <div className="prose-notes mt-10">
          <Body />
        </div>

        {demo && (
          <aside className="mt-12 rounded-[14px] border bg-surface p-6">
            <h2 className="font-display text-xl font-semibold">Try it yourself</h2>
            <p className="mt-1 text-muted-foreground">{demo.summary}</p>
            <Link href={`/demos/${demo.slug}`} className="mt-3 inline-block font-bold text-primary underline">
              Open {demo.title}
            </Link>
          </aside>
        )}

        <AdSlot />
      </article>

      <section className="container mx-auto mt-16 max-w-5xl border-t pt-10">
        <h2 className="mb-8 text-2xl font-bold">More field notes</h2>
        <NoteList notes={more} />
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </SiteFrame>
  )
}
