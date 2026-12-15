import Link from 'next/link'
import { DEMOS } from '@/lib/demos'
import { SITE } from '@/lib/site'
import { LogoMark } from '@/components/layouts/logo'

export function Footer() {
  return (
    <footer className="mt-24 border-t">
      <div className="container mx-auto grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm space-y-3">
          <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-semibold">
            <LogoMark />
            AI Trends Hub
          </Link>
          <p className="text-sm text-muted-foreground">
            Made in Assam by{' '}
            <a href={SITE.authorUrl} className="underline hover:text-foreground" target="_blank" rel="noopener noreferrer">
              Raj Roy
            </a>
            . The code is open on{' '}
            <a href={SITE.repo} className="underline hover:text-foreground" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            .
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-display text-base font-semibold">Demos</h2>
          <ul className="space-y-2 text-sm">
            {DEMOS.map((d) => (
              <li key={d.slug}>
                <Link href={`/demos/${d.slug}`} className="text-muted-foreground hover:text-foreground hover:underline">
                  {d.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 font-display text-base font-semibold">Site</h2>
          <ul className="space-y-2 text-sm">
            {[
              { href: '/notes', label: 'Field notes' },
              { href: '/about', label: 'About' },
              { href: '/privacy', label: 'Privacy' },
              { href: '/terms', label: 'Terms' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted-foreground hover:text-foreground hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={SITE.x} className="text-muted-foreground hover:text-foreground hover:underline" target="_blank" rel="noopener noreferrer">
                X / Twitter
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
