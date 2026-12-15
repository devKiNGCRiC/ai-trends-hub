import type { Metadata } from 'next'
import { DemoPage } from '@/components/demos/demo-page'
import { SentimentDemo } from '@/components/demos/sentiment-demo'

export const metadata: Metadata = {
  title: 'Read the mood of a sentence: sentiment analysis',
  description: 'Find out whether a sentence reads as positive or negative using a DistilBERT model, and see where it breaks.',
  alternates: { canonical: '/demos/sentiment-analysis' },
}

export default function Page() {
  return (
    <DemoPage
      slug="sentiment-analysis"
      explainer={
        <>
          <h2>How it reads a sentence</h2>
          <p>
            DistilBERT is a smaller, faster copy of Google&apos;s BERT language model, trained to imitate the
            original while being 40% smaller. This version was then fine-tuned on short movie-review phrases, each
            labelled positive or negative.
          </p>
          <p>
            It reads the whole sentence at once, with each word adjusting its meaning based on the words around it.
            That is why &quot;not bad at all&quot; comes out positive even though it contains &quot;bad&quot;.
          </p>
          <h2>Try to break it</h2>
          <p>
            The example buttons above are chosen to test it. The sarcastic one often fools it. The neutral one
            still gets a confident label, because the model has only two boxes and must pick one. Mixed sentences
            like &quot;brutal but worth it&quot; lose half their meaning in a single label.
          </p>
        </>
      }
    >
      <SentimentDemo />
    </DemoPage>
  )
}
