import Link from 'next/link'
import type { NoteMeta } from './types'

export const meta: NoteMeta = {
  slug: 'transformers-plainly',
  title: 'Transformers, explained without the maths',
  dek: 'The transformer is the design behind almost every modern language model. Its key idea, attention, is simpler than it sounds.',
  minutes: 6,
  published: '2026-12-15',
  demo: 'chatbot',
}

export default function Body() {
  return (
    <>
      <p>
        Gemini, the model behind this site&apos;s <Link href="/demos/chatbot">chatbot</Link>, is a transformer.
        So is DistilBERT, which powers the <Link href="/demos/sentiment-analysis">sentiment demo</Link>. The
        design was introduced by Google researchers in 2017 in a paper called &quot;Attention Is All You
        Need&quot;, and it has dominated language AI since.
      </p>

      <h2>Step one: text becomes tokens</h2>
      <p>
        A model cannot read letters directly. Text is first cut into tokens, which are whole words, pieces of
        words or punctuation. &quot;Unbelievable&quot; might become &quot;un&quot;, &quot;believ&quot; and
        &quot;able&quot;. Each token is then turned into a list of numbers called an embedding, which places it
        somewhere in a space where similar meanings sit near each other.
      </p>

      <h2>Step two: attention</h2>
      <p>
        Words change meaning with context. In &quot;the bank of the Brahmaputra&quot; and &quot;the bank closed
        my account&quot;, the word bank means two different things. A model needs a way for each word to look at
        the other words around it and adjust.
      </p>
      <p>
        Attention does that. For every token, the model asks: which other tokens in this text matter to me, and
        how much? &quot;Bank&quot; pays a lot of attention to &quot;Brahmaputra&quot; in the first sentence and to
        &quot;account&quot; in the second, and its numbers shift towards the right meaning.
      </p>
      <p>
        Under the hood, each token produces three things: a query (what am I looking for?), a key (what do I
        contain?) and a value (what do I pass on?). A token&apos;s query is compared with every other
        token&apos;s key; strong matches get a bigger share of those tokens&apos; values. It is a soft, learned
        lookup.
      </p>

      <h2>Step three: do it many times, in parallel</h2>
      <p>
        One round of attention catches one kind of relationship. Transformers run several attention
        &quot;heads&quot; side by side, so one can track grammar while another tracks who &quot;she&quot; refers
        to, and they stack dozens of these layers. Each layer refines the meaning a little more.
      </p>
      <p>
        The big practical win over older designs is that attention looks at all tokens at once rather than
        reading word by word. That suits the parallel hardware AI is trained on, which is why transformers could
        be scaled up to the huge sizes of today&apos;s models.
      </p>

      <h2>Two families</h2>
      <ul>
        <li>
          <strong>Encoders</strong>, like BERT and DistilBERT, read a whole passage and produce an understanding
          of it. They are good at classifying text, such as deciding whether a review is positive.
        </li>
        <li>
          <strong>Decoders</strong>, like the models behind chatbots, generate text one token at a time. Each
          new token can attend to everything before it, but not to what comes after, because that has not been
          written yet.
        </li>
      </ul>

      <h2>So how does a chatbot answer?</h2>
      <p>
        It predicts the next token, adds it to the text, and predicts again, over and over. Everything a chatbot
        seems to know is stored in the weights that make those predictions. That is powerful, and it is also why
        chatbots can produce fluent sentences that are not true. There is more on that in{' '}
        <Link href="/notes/why-chatbots-make-things-up">Why chatbots make things up</Link>.
      </p>
    </>
  )
}
