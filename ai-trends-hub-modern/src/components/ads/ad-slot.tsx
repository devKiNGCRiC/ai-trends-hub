'use client'

import { useEffect, useRef } from 'react'

// Google AdSense display unit. Renders nothing until both env vars are set,
// so the site looks clean before AdSense approval.
//   NEXT_PUBLIC_ADSENSE_CLIENT = ca-pub-XXXXXXXXXXXXXXXX
//   NEXT_PUBLIC_ADSENSE_SLOT   = the ad unit's slot id
// NEXT_PUBLIC_* values are baked in at build time, so set them where you build.
const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT
const DEFAULT_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

export function AdSlot({ slot = DEFAULT_SLOT, className = '' }: { slot?: string; className?: string }) {
  const pushed = useRef(false)

  useEffect(() => {
    if (!CLIENT || !slot || pushed.current) return
    pushed.current = true
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {
      // Ad blockers make this throw; the page should keep working.
    }
  }, [slot])

  if (!CLIENT || !slot) return null

  return (
    <div className={`my-10 text-center ${className}`}>
      <p className="mb-1 text-xs text-muted-foreground">Advertisement</p>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  )
}
