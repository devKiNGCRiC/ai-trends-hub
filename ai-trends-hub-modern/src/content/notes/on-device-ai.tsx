import Link from 'next/link'
import type { NoteMeta } from './types'

export const meta: NoteMeta = {
  slug: 'on-device-ai',
  title: 'Why some AI runs on your phone and some does not',
  dek: 'Two of this site’s demos run entirely on your device and three use a server. The reasons come down to size, privacy, speed and cost.',
  minutes: 5,
  published: '2026-12-15',
  demo: 'image-classification',
}

export default function Body() {
  return (
    <>
      <p>
        Open the <Link href="/demos/image-classification">Name a photo</Link> demo, wait for it to load, then
        switch off your internet and try another photo. It still works. The model has been downloaded into your
        browser and is running on your own processor. The <Link href="/demos/chatbot">chatbot</Link>, on the
        other hand, stops the moment you go offline.
      </p>

      <h2>The main difference is size</h2>
      <p>
        MobileNet has around four million parameters, the adjustable numbers that make up a model. Its download
        is a few megabytes, about the size of a few photos, and a phone can run it many times a second.
      </p>
      <p>
        Large language models are on a completely different scale, with billions of parameters or more. The
        biggest need specialised hardware with large amounts of fast memory just to hold them. They cannot be
        downloaded into a web page, so your question travels to a data centre and the answer travels back.
      </p>

      <h2>What you gain on the device</h2>
      <ul>
        <li>
          <strong>Privacy.</strong> Your photo never leaves your phone. For medical images, documents or personal
          photos, that can matter more than anything else.
        </li>
        <li>
          <strong>Speed.</strong> No round trip over the network, so results can be instant once the model has
          loaded.
        </li>
        <li>
          <strong>It works offline</strong>, useful on a mountain road with no signal.
        </li>
        <li>
          <strong>Cost.</strong> The person running the website pays nothing per prediction, because your device
          does the work.
        </li>
      </ul>

      <h2>What you give up</h2>
      <ul>
        <li>
          <strong>Capability.</strong> Small models know less and make more mistakes than large ones.
        </li>
        <li>
          <strong>A first download</strong>, which can be slow on a weak connection.
        </li>
        <li>
          <strong>Battery and heat</strong> on older phones.
        </li>
      </ul>

      <h2>How browsers run models</h2>
      <p>
        TensorFlow.js, which this site uses, runs models in JavaScript and uses your graphics chip through WebGL
        when it can. Newer browsers also support WebGPU, which gives web pages more direct access to the graphics
        chip and makes larger models practical. Phones increasingly include dedicated AI chips, often called
        NPUs, for the same reason.
      </p>

      <h2>The middle ground</h2>
      <p>
        More and more products mix the two: a small on-device model handles quick, private tasks, and harder
        requests go to a large model in the cloud. Smartphone keyboards, photo search and voice assistants
        commonly work this way. As small models improve, the line keeps moving towards the device.
      </p>
      <p>
        This site makes the split visible. Each demo is labelled &quot;Runs on your device&quot; or &quot;Runs on
        our server&quot;, so you always know where your data is going.
      </p>
    </>
  )
}
