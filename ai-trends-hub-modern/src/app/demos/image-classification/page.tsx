import type { Metadata } from 'next'
import { DemoPage } from '@/components/demos/demo-page'
import { ImageDemo } from '@/components/demos/image-demo'

export const metadata: Metadata = {
  title: 'Name a photo: image classification in your browser',
  description: 'Classify any photo with MobileNet, running entirely on your device with TensorFlow.js. Nothing is uploaded.',
  alternates: { canonical: '/demos/image-classification' },
}

export default function Page() {
  return (
    <DemoPage
      slug="image-classification"
      explainer={
        <>
          <h2>What happens when you choose a photo</h2>
          <ol>
            <li>Your browser downloads MobileNet&apos;s weights, the first time only.</li>
            <li>The photo is shrunk to 224 × 224 pixels, the size the model was trained on.</li>
            <li>The pixels pass through about 28 layers of small filters that pick out edges, then textures, then parts, then whole objects.</li>
            <li>The last layer scores all 1,000 categories it knows, and the top three are shown with their share of the vote.</li>
          </ol>
          <h2>Why it sometimes gets it wrong</h2>
          <p>
            It only knows ImageNet&apos;s 1,000 labels, so anything outside that list gets the nearest thing it
            knows. A plate of momos might come back as &quot;dumpling&quot;, which is fair, or &quot;bagel&quot;,
            which is not. It also expects one main subject; busy scenes confuse it.
          </p>
          <p>
            A high percentage means the model strongly prefers one label over the other 999. It doesn&apos;t mean
            the label is right.
          </p>
        </>
      }
    >
      <ImageDemo mode="classify" />
    </DemoPage>
  )
}
