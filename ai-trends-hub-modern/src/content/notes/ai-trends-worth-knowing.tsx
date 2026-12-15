import Link from 'next/link'
import type { NoteMeta } from './types'

export const meta: NoteMeta = {
  slug: 'ai-trends-worth-knowing',
  title: 'Five AI trends worth understanding',
  dek: 'Not the news of the week, but the slower shifts that explain most of the news: models that see, models that act, smaller models and open ones.',
  minutes: 6,
  published: '2026-12-15',
  demo: 'trail-lens',
}

export default function Body() {
  return (
    <>
      <p>
        AI news moves fast enough that last month&apos;s headline is already old. Underneath it, a few trends
        change slowly and explain most of what you read. These are five worth understanding properly.
      </p>

      <h2>Models that handle more than text</h2>
      <p>
        Early chatbots only read and wrote text. Current models are multimodal: they accept images, audio,
        documents and sometimes video in the same conversation. The <Link href="/demos/trail-lens">Trail Lens</Link>{' '}
        demo on this site sends your photo to Gemini, which describes it in words. A few years ago that took
        separate vision and language systems glued together; now it is one model.
      </p>
      <p>
        Why it matters: most real information is not plain text. Receipts, charts, handwritten notes and photos of
        a broken part can all be fed straight in.
      </p>

      <h2>Models that take actions</h2>
      <p>
        An &quot;agent&quot; is a model given tools: a web browser, a code runner, access to your files or
        calendar. Instead of answering once, it plans, uses a tool, looks at the result and decides the next step.
        Coding assistants that edit files, run tests and fix what failed are the most mature example.
      </p>
      <p>
        Why it matters: the question shifts from &quot;is the answer right?&quot; to &quot;should this system be
        allowed to do that?&quot;. Permissions, review steps and undo become as important as model quality.
      </p>

      <h2>Smaller models that are good enough</h2>
      <p>
        The largest models get the headlines, but a lot of progress is in making small models capable. Techniques
        like distillation, where a small model is trained to imitate a large one, and quantisation, which stores
        weights with fewer bits, let useful models run on laptops and phones. DistilBERT, used in this
        site&apos;s <Link href="/demos/sentiment-analysis">sentiment demo</Link>, is an early example of
        distillation.
      </p>
      <p>
        Why it matters: cheaper to run, faster, private by default. See{' '}
        <Link href="/notes/on-device-ai">Why some AI runs on your phone</Link>.
      </p>

      <h2>Open-weight models</h2>
      <p>
        Some companies and research groups publish their trained model weights so anyone can download, run and
        modify them. Others keep their best models behind an API. Open weights let researchers inspect models,
        let companies run AI on their own servers for privacy, and let communities adapt models to their own
        languages.
      </p>
      <p>
        Why it matters: for the many Indian languages that big companies under-serve, open models that local
        researchers can fine-tune are a large part of how support improves.
      </p>

      <h2>Spending more effort on hard questions</h2>
      <p>
        Newer models can be set to &quot;think&quot; before they answer: they produce working notes, check
        steps and revise before giving a final reply. This makes them much better at maths, code and multi-step
        problems, at the cost of time and money per answer.
      </p>
      <p>
        Why it matters: quality is no longer fixed by the model alone. The same model can give a quick rough answer
        or a slow careful one, and choosing which is now part of using AI well.
      </p>

      <h2>What has not changed</h2>
      <p>
        Every one of these systems is still trained by the same basic process described in{' '}
        <Link href="/notes/gradient-descent">How a model learns</Link>, and every one can still be confidently
        wrong. The trends make AI more useful. They do not make checking its work optional.
      </p>
    </>
  )
}
