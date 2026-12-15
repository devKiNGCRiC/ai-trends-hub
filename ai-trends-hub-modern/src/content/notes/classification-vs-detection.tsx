import Link from 'next/link'
import type { NoteMeta } from './types'

export const meta: NoteMeta = {
  slug: 'classification-vs-detection',
  title: 'Naming a photo vs. finding things in it',
  dek: 'Classification, detection and segmentation answer three different questions about an image. Knowing which one you need saves a lot of confusion.',
  minutes: 5,
  published: '2026-12-15',
  demo: 'object-detection',
}

export default function Body() {
  return (
    <>
      <p>
        &quot;Computer vision&quot; covers several different tasks that are easy to mix up. Three come up again
        and again, and each answers a different question.
      </p>

      <h2>Classification: what is this a photo of?</h2>
      <p>
        A classifier looks at the whole image and returns one label, or a ranked list of labels with
        probabilities. It does not say where the thing is, and it assumes there is one main subject.
      </p>
      <p>
        This is what the <Link href="/demos/image-classification">Name a photo</Link> demo does. It is fast and
        cheap, and it is good for sorting photos into folders, flagging unsafe images, or identifying a plant
        from a close-up.
      </p>

      <h2>Detection: what is in it, and where?</h2>
      <p>
        A detector returns a list of objects, each with a label, a confidence score and a bounding box: a
        rectangle given as x, y, width and height. Ten people in a photo means ten boxes.
      </p>
      <p>
        The <Link href="/demos/object-detection">Find objects</Link> demo uses COCO-SSD. &quot;SSD&quot; stands
        for Single Shot Detector: it predicts every box in one pass through the network, instead of first
        proposing regions and then checking each one. That design trades a little accuracy for a lot of speed,
        which is what you want in a browser.
      </p>
      <p>
        Detectors usually produce many overlapping boxes for the same object, so a clean-up step called
        non-maximum suppression keeps the most confident box and drops the near-duplicates.
      </p>

      <h2>Segmentation: exactly which pixels?</h2>
      <p>
        Segmentation goes further and labels every pixel. Instead of a rectangle around a person you get their
        exact outline. Portrait mode on phone cameras uses it to blur the background; medical imaging uses it to
        measure the size of a tumour. It is the most precise of the three and the most expensive to run.
      </p>

      <h2>Choosing between them</h2>
      <ul>
        <li>
          Need to know <strong>what kind</strong> of image it is? Classification.
        </li>
        <li>
          Need to <strong>count</strong> things or know roughly <strong>where</strong> they are? Detection.
        </li>
        <li>
          Need exact <strong>shapes</strong>, to cut something out or measure it? Segmentation.
        </li>
      </ul>

      <h2>A note on the 80 categories</h2>
      <p>
        COCO-SSD was trained on the COCO dataset, which labels 80 everyday kinds of object: people, cars, dogs,
        chairs, cups, phones and so on. Anything outside that list is invisible to it. Point it at a photo of
        prayer flags on a pass and it will find the people and maybe a backpack, but not the flags. That is not
        a bug; it is the boundary of what it was taught.
      </p>
      <p>
        Newer &quot;open-vocabulary&quot; detectors can find objects described in plain text, even ones they
        were never explicitly trained on, by combining vision with a language model. They are much larger,
        which is why this site uses a small classic detector that runs on your own device.
      </p>
    </>
  )
}
