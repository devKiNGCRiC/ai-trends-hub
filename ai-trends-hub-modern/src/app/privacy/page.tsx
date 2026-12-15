import type { Metadata } from 'next'
import { PageShell } from '@/components/layouts/page-shell'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'What data AI Trends Hub handles, where it goes, and how ads and cookies are used.',
  alternates: { canonical: '/privacy' },
}

// A plain-language starting point, not legal advice. Review before applying
// for AdSense, and update the date whenever it changes.
export default function PrivacyPage() {
  return (
    <PageShell title="Privacy policy" intro="Last updated 15 December 2026.">
      <div className="prose-notes">
        <h2>The short version</h2>
        <p>
          There are no accounts and no database of visitors. Photos in the two on-device demos never leave your
          device. Text and photos you give the other three demos are sent to an AI provider to get an answer and
          are not stored by this site.
        </p>

        <h2>Each demo</h2>
        <ul>
          <li>
            <strong>Name a photo and Find objects in a photo</strong> run entirely in your browser. Your photo is
            not uploaded anywhere.
          </li>
          <li>
            <strong>Trail Lens</strong> resizes your photo in your browser, which removes hidden metadata such as
            GPS location, then sends the smaller copy to Google&apos;s Gemini API through this site&apos;s server.
          </li>
          <li>
            <strong>Read the mood of a sentence</strong> sends your text to Hugging Face&apos;s inference service.
          </li>
          <li>
            <strong>Ask an AI about AI</strong> sends your messages, and the recent conversation, to Google&apos;s
            Gemini API.
          </li>
        </ul>
        <p>
          Google and Hugging Face process that data under their own terms and privacy policies. Don&apos;t submit
          anything you wouldn&apos;t want a third party to process.
        </p>

        <h2>Hosting and abuse protection</h2>
        <p>
          The site runs on Cloudflare, which handles standard request data such as IP addresses to deliver and
          protect the site. To prevent abuse of the AI demos, the number of requests from each IP address is
          counted for about a minute. These counts are not stored or linked to you.
        </p>

        <h2>Advertising and cookies</h2>
        <p>
          The site may show ads served by Google AdSense. Google and its partners use cookies to serve ads based on
          your previous visits to this and other websites. You can opt out of personalised advertising in{' '}
          <a href="https://adssettings.google.com">Google&apos;s Ads Settings</a>, and read{' '}
          <a href="https://policies.google.com/technologies/partner-sites">how Google uses data from sites that use
          its services</a>.
        </p>
        <p>The site also saves your light or dark theme choice in your browser.</p>

        <h2>Contact</h2>
        <p>
          Questions about this policy: open an issue on <a href={`${SITE.repo}/issues`}>GitHub</a> or contact me
          through <a href={SITE.authorUrl}>rajroy.pages.dev</a>.
        </p>
      </div>
    </PageShell>
  )
}
