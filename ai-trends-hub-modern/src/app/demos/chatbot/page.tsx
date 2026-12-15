import type { Metadata } from 'next'
import { DemoPage } from '@/components/demos/demo-page'
import { ChatDemo } from '@/components/demos/chat-demo'

export const metadata: Metadata = {
  title: 'Ask an AI about AI: Gemini chatbot',
  description: 'A Gemini chatbot set up to explain machine learning in plain language. Free, no sign-up.',
  alternates: { canonical: '/demos/chatbot' },
}

export default function Page() {
  return (
    <DemoPage
      slug="chatbot"
      explainer={
        <>
          <h2>How it works</h2>
          <p>
            Gemini is a large language model. It writes an answer one small piece of text at a time, each time
            predicting what should come next given everything so far. Everything it seems to know is stored in the
            billions of numbers it learned during training.
          </p>
          <p>
            The API has no memory between messages, so this page sends your recent conversation along with each
            new question. Your messages go through this site&apos;s server, which adds the API key so it&apos;s
            never exposed in your browser. Nothing is saved; closing the tab ends the conversation.
          </p>
          <h2>Check what it tells you</h2>
          <p>
            Language models can state wrong things in a confident voice, especially names, numbers, dates and
            references. It&apos;s good at explaining ideas. Treat any specific fact as a lead to verify, not an
            answer.
          </p>
        </>
      }
    >
      <ChatDemo />
    </DemoPage>
  )
}
