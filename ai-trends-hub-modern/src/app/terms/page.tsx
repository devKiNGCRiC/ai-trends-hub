import type { Metadata } from 'next'
import { PageShell } from '@/components/layouts/page-shell'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms of use',
  description: 'The simple rules for using AI Trends Hub.',
  alternates: { canonical: '/terms' },
}

// A plain-language starting point, not legal advice.
export default function TermsPage() {
  return (
    <PageShell title="Terms of use" intro="Last updated 15 December 2026.">
      <div className="prose-notes">
        <h2>Using the demos</h2>
        <p>
          The demos are free to use for learning and curiosity. Please don&apos;t use them to process content that
          is illegal, that you don&apos;t have the right to share, or that identifies other people without their
          consent. Automated or bulk use isn&apos;t allowed; the site limits how many requests each visitor can make.
        </p>

        <h2>AI answers can be wrong</h2>
        <p>
          Every demo uses a machine learning model, and models make mistakes, sometimes confidently. Nothing on this
          site is professional advice. Check anything important with a reliable source before relying on it.
        </p>

        <h2>Third-party services</h2>
        <p>
          Some demos send your input to Google Gemini or Hugging Face. Your use of those demos is also subject to
          those providers&apos; terms.
        </p>

        <h2>Content</h2>
        <p>
          The field notes are written by {SITE.author}. The site&apos;s code is open source under the MIT licence;
          see the <a href={SITE.repo}>repository</a>.
        </p>

        <h2>Changes and availability</h2>
        <p>
          Demos may change, pause or stop if the free API quotas run out or the services change. These terms may be
          updated; the date above shows the latest version.
        </p>
      </div>
    </PageShell>
  )
}
