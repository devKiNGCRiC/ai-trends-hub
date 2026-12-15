import Link from 'next/link'
import type { NoteMeta } from './types'

export const meta: NoteMeta = {
  slug: 'why-chatbots-make-things-up',
  title: 'Why chatbots make things up',
  dek: 'A chatbot is built to produce likely text, not true text. Most of the time those overlap. Here is what happens when they do not, and how to protect yourself.',
  minutes: 5,
  published: '2026-12-15',
  demo: 'chatbot',
}

export default function Body() {
  return (
    <>
      <p>
        Ask a chatbot for a book on trekking in Arunachal Pradesh and it may give you a title, an author and a
        publication year, all confidently and all invented. The usual name for this is hallucination. It is not a
        glitch that will be patched next month. It comes from how these models work.
      </p>

      <h2>Likely is not the same as true</h2>
      <p>
        A language model is trained to predict the next piece of text. It learns which words tend to follow
        which, across an enormous amount of writing. When you ask a question, it produces the kind of answer that
        usually follows that kind of question.
      </p>
      <p>
        For well-known facts, the most likely answer and the true answer are the same, so the model is right. For
        rare facts, precise numbers, recent events or anything it saw rarely in training, the model still
        produces something that <em>looks</em> like an answer. A plausible book title is very easy to generate.
        Checking that the book exists is a different job, and the model is not doing it.
      </p>

      <h2>Why it sounds so sure</h2>
      <p>
        Confident, well-formed sentences are what good writing looks like, and the model learned from good
        writing. Its tone tells you nothing about whether it is right. A wrong answer and a right answer come out
        in exactly the same voice.
      </p>

      <h2>When to be most careful</h2>
      <ul>
        <li>Names, dates, statistics and quotes.</li>
        <li>Citations, links and book or paper titles.</li>
        <li>Anything recent: a model only knows what was in its training data, plus whatever it can look up.</li>
        <li>Local or niche topics with little written about them online.</li>
        <li>Code that calls libraries or APIs, which may have changed or never existed.</li>
        <li>Medical, legal and financial questions, where a confident mistake costs the most.</li>
      </ul>

      <h2>What actually helps</h2>
      <ol>
        <li>
          <strong>Ask for sources, then open them.</strong> A source you have not checked is just more generated
          text.
        </li>
        <li>
          <strong>Give it the material.</strong> Pasting the document you want summarised gives far more reliable
          results than asking it to recall the document.
        </li>
        <li>
          <strong>Ask the question a second way.</strong> If two phrasings get different answers, neither is
          safe.
        </li>
        <li>
          <strong>Use it for thinking, not facts.</strong> Explaining a concept, suggesting approaches, or
          reviewing your reasoning plays to its strengths.
        </li>
      </ol>

      <h2>How the industry is responding</h2>
      <p>
        Many assistants now search the web or a company&apos;s own documents before answering, and quote what
        they found. This approach, retrieval-augmented generation, grounds the answer in real text and makes it
        easier to check. It reduces the problem; it does not remove it, because the model can still misread or
        misquote what it retrieved.
      </p>
      <p>
        The <Link href="/demos/chatbot">chatbot on this site</Link> has no web access. It is a good way to see
        both sides: ask it to explain backpropagation and it will usually do well, then ask it for three
        research papers on a narrow topic and check whether they exist.
      </p>
    </>
  )
}
