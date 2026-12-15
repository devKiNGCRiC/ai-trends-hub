import Link from 'next/link'
import type { NoteMeta } from './types'

export const meta: NoteMeta = {
  slug: 'how-computers-see',
  title: 'How a computer sees a photo',
  dek: 'To a computer a photo is a grid of numbers. Here is how a convolutional network turns those numbers into the word "dog".',
  minutes: 6,
  published: '2026-12-15',
  demo: 'image-classification',
}

export default function Body() {
  return (
    <>
      <p>
        When you look at a photo of a mountain you see a mountain. When a computer looks at it, it sees a grid of
        numbers. A small 224 × 224 pixel image is 50,176 pixels, each with a red, green and blue value between 0
        and 255. That is about 150,000 numbers, and none of them says &quot;mountain&quot;.
      </p>
      <p>
        Getting from those numbers to a word is the job of a convolutional neural network, or CNN. MobileNet, the
        model behind the <Link href="/demos/image-classification">Name a photo</Link> demo, is one of them.
      </p>

      <h2>Small filters, sliding everywhere</h2>
      <p>
        The first layer of a CNN looks at tiny patches of the image, often 3 × 3 pixels, through a set of
        filters. A filter is a small grid of weights. Slide it across the whole photo, multiply and add at each
        position, and you get a new grid that lights up wherever the filter&apos;s pattern appears.
      </p>
      <p>
        Nobody designs these filters by hand. They are learned during training, and the first layer usually ends
        up detecting very simple things: edges at different angles, patches of colour, changes from light to dark.
      </p>

      <h2>Stacking layers builds up meaning</h2>
      <p>
        The next layer runs its filters over the first layer&apos;s output, not over the raw pixels. So instead of
        finding edges it finds combinations of edges: corners, curves, stripes. The layer after that combines
        those into textures and simple parts, such as fur, an eye, a wheel. Deep in the network, units respond to
        whole objects or large parts of them.
      </p>
      <p>
        Between some layers the grid is shrunk, so each unit deeper in the network &quot;sees&quot; a larger area
        of the original photo. By the end, a 224 × 224 image has been squeezed into a short list of numbers that
        describe what is in it rather than where each pixel is.
      </p>

      <h2>The last step: a vote</h2>
      <p>
        The final layer turns that list into 1,000 scores, one for each ImageNet category, and a function called
        softmax converts the scores into probabilities that add up to 100%. The demo shows you the top three.
        When it says &quot;golden retriever, 82%&quot; it means that, of the 1,000 options it knows, that one got
        most of the vote.
      </p>

      <h2>What makes MobileNet different</h2>
      <p>
        Ordinary convolutions are expensive: every filter looks at every colour channel at once. MobileNet splits
        each one into two cheaper steps, a filter per channel followed by a 1 × 1 step that mixes the channels.
        The result is close in accuracy to much larger networks while needing a fraction of the calculations.
        That is why it can run in a browser tab on a phone.
      </p>

      <h2>What it cannot do</h2>
      <ul>
        <li>
          It only knows its 1,000 labels. Show it a dish of Assamese fish curry and it will pick the nearest thing
          it knows, perhaps &quot;soup&quot; or &quot;hot pot&quot;.
        </li>
        <li>
          It names one main subject. For a busy scene, the{' '}
          <Link href="/demos/object-detection">object detection demo</Link> is the better tool.
        </li>
        <li>
          Its confidence is not a guarantee. A model can be 90% sure and wrong, especially on photos unlike the
          ones it was trained on.
        </li>
      </ul>
      <p>
        Try it with a few of your own photos and notice where it does well and where it guesses. The mistakes
        teach you as much about how it works as the successes.
      </p>
    </>
  )
}
