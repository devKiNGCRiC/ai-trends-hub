import Link from 'next/link'
import type { NoteMeta } from '@/content/notes'

export function NoteList({ notes }: { notes: NoteMeta[] }) {
  return (
    <ul className="grid gap-x-12 gap-y-9 md:grid-cols-2">
      {notes.map((n) => (
        <li key={n.slug}>
          <Link href={`/notes/${n.slug}`} className="group block">
            <h3 className="text-xl font-semibold leading-snug group-hover:text-primary group-hover:underline group-hover:underline-offset-4">
              {n.title}
            </h3>
            <p className="mt-2 max-w-[56ch] text-muted-foreground">{n.dek}</p>
            <p className="mt-2 text-sm text-muted-foreground">{n.minutes} min read</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
