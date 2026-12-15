import type { MetadataRoute } from 'next'
import { DEMOS } from '@/lib/demos'
import { NOTES } from '@/content/notes'
import { SITE } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: `${SITE.url}${path}`,
    priority,
    ...(lastModified ? { lastModified } : {}),
  })
  return [
    page('/', 1),
    page('/demos', 0.9),
    ...DEMOS.map((d) => page(`/demos/${d.slug}`, 0.8)),
    page('/notes', 0.8),
    ...NOTES.map((n) => page(`/notes/${n.slug}`, 0.7, n.published)),
    page('/about', 0.4),
    page('/privacy', 0.2),
    page('/terms', 0.2),
  ]
}
