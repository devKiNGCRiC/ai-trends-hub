import type { Metadata } from 'next'
import { DemoPage } from '@/components/demos/demo-page'
import { ImageDemo } from '@/components/demos/image-demo'

export const metadata: Metadata = {
  title: 'Find objects in a photo: object detection in your browser',
  description: 'Detect and box people, animals and everyday objects with COCO-SSD, running on your device with TensorFlow.js.',
  alternates: { canonical: '/demos/object-detection' },
}

export default function Page() {
  return (
    <DemoPage
      slug="object-detection"
      explainer={
        <>
          <h2>Naming vs. finding</h2>
          <p>
            The <a href="/demos/image-classification">Name a photo</a> demo gives one label for the whole picture.
            This one answers a different question: what is in the picture, and where? Each object gets its own
            label, score and box.
          </p>
          <h2>How it finds them</h2>
          <p>
            COCO-SSD is a Single Shot Detector. In one pass through the network it predicts many candidate boxes
            at once, each with a label and a confidence. Overlapping boxes for the same object are then merged,
            keeping the most confident one.
          </p>
          <h2>What it can see</h2>
          <p>
            It learned from the COCO dataset&apos;s 80 everyday categories: people, cars, buses, bicycles, dogs,
            cats, cups, laptops, phones, backpacks and so on. Prayer flags, rhododendrons and mithun are invisible
            to it, because nobody labelled them in its training data.
          </p>
        </>
      }
    >
      <ImageDemo mode="detect" />
    </DemoPage>
  )
}
