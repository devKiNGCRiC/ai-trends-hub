import { describe, expect, it, vi } from 'vitest'

vi.mock('@opennextjs/cloudflare', () => ({
  getCloudflareContext: () => {
    throw new Error('not on Cloudflare')
  },
}))

import { DEMOS } from './demos'
import { NOTES } from '@/content/notes'
import { isRateLimited } from './rate-limit'

describe('site content', () => {
  it('has unique slugs', () => {
    expect(new Set(DEMOS.map((d) => d.slug)).size).toBe(DEMOS.length)
    expect(new Set(NOTES.map((n) => n.slug)).size).toBe(NOTES.length)
  })

  it('links every demo to a note that exists, and every note to a demo that exists', () => {
    const noteSlugs = new Set(NOTES.map((n) => n.slug))
    const demoSlugs = new Set(DEMOS.map((d) => d.slug))
    for (const d of DEMOS) expect(noteSlugs, d.slug).toContain(d.note)
    for (const n of NOTES) if (n.demo) expect(demoSlugs, n.slug).toContain(n.demo)
  })

  it('gives every note a valid date and a meta description of sensible length', () => {
    for (const n of NOTES) {
      expect(n.published).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(n.dek.length, n.slug).toBeGreaterThan(50)
      expect(n.dek.length, n.slug).toBeLessThan(220)
    }
  })
})

describe('rate limiting', () => {
  const req = new Request('http://x', { headers: { 'cf-connecting-ip': '1.2.3.4' } })

  it('allows everything outside Cloudflare', async () => {
    expect(await isRateLimited(req, 'chat')).toBe(false)
  })

  it('blocks when either limiter says no, keyed per visitor and per route', async () => {
    const visitor = { limit: vi.fn(async () => ({ success: false })) }
    const sitewide = { limit: vi.fn(async () => ({ success: true })) }
    expect(await isRateLimited(req, 'chat', { PER_VISITOR_LIMITER: visitor, SITEWIDE_LIMITER: sitewide })).toBe(true)
    expect(visitor.limit).toHaveBeenCalledWith({ key: 'chat:1.2.3.4' })
    expect(sitewide.limit).toHaveBeenCalledWith({ key: 'chat' })
  })

  it('fails open if the limiter itself errors', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const broken = { limit: vi.fn(async () => { throw new Error('boom') }) }
    expect(await isRateLimited(req, 'chat', { PER_VISITOR_LIMITER: broken })).toBe(false)
  })
})
