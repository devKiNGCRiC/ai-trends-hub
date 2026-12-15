import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/layouts/page-shell'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About',
  description: 'Who builds AI Trends Hub, how it works, and how it is paid for.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <PageShell title="About this site">
      <div className="prose-notes">
        <p>
          AI Trends Hub is a place to try real AI models instead of only reading about them. Every demo runs an
          actual model, and every demo page explains what that model is doing, what it learned from, and where it
          gets things wrong.
        </p>

        <h2>Who makes it</h2>
        <p>
          I&apos;m Raj Roy, a developer from Hojai, Assam, finishing my MCA. When I&apos;m not writing code I&apos;m
          usually on a trail somewhere in the Himalayas or the Northeast. I built this site to understand these
          models by using them, and the{' '}
          <Link href="/notes">field notes</Link> are what I wish I&apos;d been able to read when I started.
        </p>
        <p>
          More of my work is at <a href={SITE.authorUrl}>rajroy.pages.dev</a> and on{' '}
          <a href={SITE.github}>GitHub</a>.
        </p>

        <h2>How it works</h2>
        <ul>
          <li>
            The <Link href="/demos/image-classification">photo naming</Link> and{' '}
            <Link href="/demos/object-detection">object finding</Link> demos run in your browser with TensorFlow.js.
            Your photos never leave your device.
          </li>
          <li>
            <Link href="/demos/trail-lens">Trail Lens</Link> and the <Link href="/demos/chatbot">chatbot</Link> use
            Google&apos;s Gemini. The <Link href="/demos/sentiment-analysis">sentiment demo</Link> uses a DistilBERT
            model hosted by Hugging Face. Your input goes through this site&apos;s server to those services and the
            answer comes back. Nothing is stored.
          </li>
          <li>
            The site is built with Next.js and runs on Cloudflare. The source code is{' '}
            <a href={SITE.repo}>open on GitHub</a>.
          </li>
        </ul>

        <h2>How it is paid for</h2>
        <p>
          The AI services cost money once enough people use them, so the site may show a small number of ads from
          Google AdSense. They are always labelled. See the <Link href="/privacy">privacy policy</Link> for what
          that means for your data.
        </p>

        <h2>Corrections</h2>
        <p>
          If a note gets something wrong, I want to know. Open an issue on{' '}
          <a href={`${SITE.repo}/issues`}>GitHub</a> or message me on <a href={SITE.x}>X</a>.
        </p>
      </div>
    </PageShell>
  )
}
