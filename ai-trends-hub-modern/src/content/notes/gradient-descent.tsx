import Link from 'next/link'
import type { NoteMeta } from './types'

export const meta: NoteMeta = {
  slug: 'gradient-descent',
  title: 'How a model learns: walking downhill in the fog',
  dek: 'Training a neural network is mostly one idea repeated millions of times: take a small step in the direction that makes you less wrong.',
  minutes: 5,
  published: '2026-12-15',
}

export default function Body() {
  return (
    <>
      <p>
        The map at the top of the <Link href="/">home page</Link> is not decoration. It is a picture of the one
        idea that sits under almost every modern AI system, from the photo classifier on this site to the largest
        chatbots: gradient descent.
      </p>

      <h2>A model is a set of dials</h2>
      <p>
        A neural network is a long calculation with millions of adjustable numbers in it, called weights or
        parameters. Turn the dials one way and the network calls a photo of a dog &quot;cat&quot;. Turn them
        another way and it gets it right. Training is the search for good dial settings.
      </p>
      <p>
        To search, you need a way to score a setting. That score is the <strong>loss</strong>: a single number
        that says how wrong the model is on its training examples. Zero would be perfect. Bigger is worse.
      </p>

      <h2>The landscape</h2>
      <p>
        Imagine every possible setting of the dials as a place on a map, and the loss at that setting as the
        height of the ground. Good settings are low valleys; bad settings are hills. Training means finding a
        valley.
      </p>
      <p>
        The map on this site has two dimensions so you can see it. A real network has millions of dimensions, so
        nobody can draw its landscape. The maths does not care: it works the same way.
      </p>

      <h2>Walking downhill in the fog</h2>
      <p>
        Here is the catch. The model cannot see the whole map. It is standing in thick fog and can only feel
        the slope under its feet. So it does the obvious thing:
      </p>
      <ol>
        <li>Measure the slope where it stands. In maths this is the gradient.</li>
        <li>Take a small step in the steepest downhill direction.</li>
        <li>Repeat until the ground is flat.</li>
      </ol>
      <p>
        That is gradient descent. The size of each step is the <strong>learning rate</strong>. Too small and
        training takes forever. Too big and the walker overshoots the valley and bounces from one side to the
        other.
      </p>

      <h2>Getting stuck</h2>
      <p>
        Click around the map and you will see the walker sometimes settle into a shallow valley and stop, even
        though a deeper one exists nearby. That is a <strong>local minimum</strong>. From inside it, every
        direction goes up, so a walker that only feels the ground has no reason to leave.
      </p>
      <p>
        Real training uses tricks to cope with this. Momentum lets the walker carry speed through small dips.
        Training on random batches of examples makes the ground shake a little, which can jolt it out of a poor
        spot. In practice, very large networks turn out to have many valleys that are nearly as good as each
        other, so getting stuck matters less than it does on a small map like this one.
      </p>

      <h2>Where the slope comes from</h2>
      <p>
        Measuring the slope for millions of dials at once sounds impossible. The trick that makes it practical
        is called backpropagation: it works out every dial&apos;s effect on the loss in one backward pass through
        the network, reusing the calculations already done on the way forward. Every deep learning library,
        including the TensorFlow.js code running the <Link href="/demos/image-classification">image demo</Link>,
        does this for you.
      </p>

      <h2>Why this matters when you use AI</h2>
      <p>
        A trained model is just wherever the walk stopped. It is a good setting for the examples it was trained
        on, not a perfect one, and not a setting that understands the world. That is why the photo classifier
        confidently names things it has never seen, and why chatbots sometimes say false things fluently. The
        walk optimised for one score, and the score is never the whole truth.
      </p>
    </>
  )
}
