import type { Metadata } from 'next'
import { DemoPage } from '@/components/demos/demo-page'
import { LensDemo } from '@/components/demos/lens-demo'

export const metadata: Metadata = {
  title: 'Trail Lens: describe a travel photo with AI',
  description: 'Upload a travel photo and Gemini describes the place, plant or dish and writes a caption for it.',
  alternates: { canonical: '/demos/trail-lens' },
}

export default function Page() {
  return (
    <DemoPage
      slug="trail-lens"
      explainer={
        <>
          <h2>Why this one is different</h2>
          <p>
            The two other photo demos use small models that only know a fixed list of labels. Trail Lens uses
            Gemini, a large multimodal model: one network trained on both images and text, so it can answer in
            sentences and recognise far more than 1,000 things.
          </p>
          <p>
            That makes it much more flexible, and much easier to fool yourself with. It will happily name a
            mountain from its shape and the light. Sometimes it is right; sometimes it is a confident guess. The
            confidence line under each answer is Gemini&apos;s own estimate, not a measured accuracy.
          </p>
          <h2>What happens to your photo</h2>
          <ol>
            <li>Your browser redraws the photo at a smaller size. This also drops hidden metadata such as GPS location.</li>
            <li>The small copy is sent to this site&apos;s server, which forwards it to Google&apos;s Gemini API.</li>
            <li>Gemini returns a description and a caption. This site doesn&apos;t store the photo or the answer.</li>
          </ol>
          <h2>Getting good results</h2>
          <ul>
            <li>One clear subject works better than a wide, busy scene.</li>
            <li>Signboards, distinctive architecture and close-ups of plants or food give it the most to go on.</li>
            <li>Check any place name it gives before you put it in a caption.</li>
          </ul>
        </>
      }
    >
      <LensDemo />
    </DemoPage>
  )
}
