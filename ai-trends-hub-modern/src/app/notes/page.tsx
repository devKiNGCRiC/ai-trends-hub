import type { Metadata } from 'next'
import { PageShell } from '@/components/layouts/page-shell'
import { NoteList } from '@/components/notes/note-list'
import { NOTES } from '@/content/notes'

export const metadata: Metadata = {
  title: 'Field notes',
  description: 'Plain-language explainers on how AI works: how models learn, how computers see, transformers, hallucinations and more.',
  alternates: { canonical: '/notes' },
}

export default function NotesPage() {
  return (
    <PageShell
      wide
      title="Field notes"
      intro="Short explainers on how the models behind the demos actually work, and where they fall short. No maths needed."
    >
      <NoteList notes={NOTES} />
    </PageShell>
  )
}
