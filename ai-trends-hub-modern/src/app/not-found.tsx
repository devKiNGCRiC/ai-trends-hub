import Link from 'next/link'
import { SiteFrame } from '@/components/layouts/page-shell'

export default function NotFound() {
  return (
    <SiteFrame>
      <div className="container mx-auto max-w-2xl py-24">
        <h1 className="text-5xl font-bold">This page isn&apos;t on the map</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The link may be old, or the address may have a typo.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-bold">
          <Link href="/" className="text-primary underline">
            Go to the home page
          </Link>
          <Link href="/demos" className="text-primary underline">
            See all demos
          </Link>
        </div>
      </div>
    </SiteFrame>
  )
}
