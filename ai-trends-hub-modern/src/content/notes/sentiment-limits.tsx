import Link from 'next/link'
import type { NoteMeta } from './types'

export const meta: NoteMeta = {
  slug: 'sentiment-limits',
  title: 'What sentiment analysis can and cannot tell you',
  dek: 'Sentiment models are useful for spotting the mood of thousands of reviews at once. They are bad at sarcasm, mixed feelings and anything far from their training data.',
  minutes: 4,
  published: '2026-12-15',
  demo: 'sentiment-analysis',
}

export default function Body() {
  return (
    <>
      <p>
        Sentiment analysis sorts text by feeling: positive or negative, sometimes neutral, sometimes finer
        emotions like anger or joy. Companies use it to scan product reviews, support tickets and social media
        posts at a scale no team could read by hand.
      </p>
      <p>
        The <Link href="/demos/sentiment-analysis">demo on this site</Link> uses DistilBERT fine-tuned on SST-2,
        a set of short phrases from movie reviews, each labelled positive or negative. It is a small, fast and
        widely used model, which also makes it a good way to see the limits of the whole approach.
      </p>

      <h2>Where it works well</h2>
      <ul>
        <li>Clear opinions: &quot;Loved every minute of it.&quot;</li>
        <li>Negation that older methods got wrong: &quot;not bad at all&quot; reads as positive.</li>
        <li>
          Large numbers of texts, where individual mistakes average out and the overall trend is what you want.
        </li>
      </ul>

      <h2>Where it struggles</h2>
      <h3>Only two boxes</h3>
      <p>
        This model must answer positive or negative. &quot;The bus leaves at 6 a.m.&quot; has no feeling at all,
        but it will still be pushed to one side, sometimes with high confidence. A high score means the model is
        sure which of its two boxes fits better, not that the text is emotional.
      </p>
      <h3>Sarcasm</h3>
      <p>
        &quot;Great, another landslide on the highway. Just what I needed.&quot; Every word except
        &quot;landslide&quot; sounds cheerful. People read the sarcasm from context; a small model often does not.
      </p>
      <h3>Mixed feelings</h3>
      <p>
        &quot;The trek was brutal and I would do it again tomorrow.&quot; Is that positive? Mostly, but a single
        label throws away the interesting part. Aspect-based sentiment, which scores each topic in a sentence
        separately, exists for this reason.
      </p>
      <h3>Unfamiliar language</h3>
      <p>
        A model trained on English movie reviews has never seen Hinglish, Assamese in Roman script, or the slang of
        a particular community. Its accuracy drops sharply on text unlike its training data, and it does not warn
        you when that happens.
      </p>

      <h2>Using it responsibly</h2>
      <ol>
        <li>Test it on a sample of your own text, labelled by hand, before trusting it.</li>
        <li>Look at trends across many texts rather than judging one person by one message.</li>
        <li>Read the examples it gets wrong; they tell you what kind of text to be careful with.</li>
      </ol>
      <p>
        Try the demo with a sarcastic sentence and a neutral one, and see what happens. Knowing where a model
        breaks is the most useful thing you can learn about it.
      </p>
    </>
  )
}
