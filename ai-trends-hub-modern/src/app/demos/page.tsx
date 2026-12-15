import type { Metadata } from 'next'
import { PageShell } from '@/components/layouts/page-shell'
import { DemoList } from '@/components/demos/demo-list'
import { AdSlot } from '@/components/ads/ad-slot'

export const metadata: Metadata = {
  title: 'Demos',
  description: 'Five free AI demos: name a photo, find objects, describe a travel photo, read the mood of a sentence, and chat with Gemini.',
  alternates: { canonical: '/demos' },
}

export default function DemosPage() {
  return (
    <PageShell
      wide
      title="Demos"
      intro="Each one runs a real model. Two run entirely on your device, so nothing you give them leaves it. The other three send your input to a hosted model and return its answer."
    >
      <DemoList />
      <AdSlot />
    </PageShell>
  )
}
