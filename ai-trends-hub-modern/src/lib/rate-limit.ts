// Abuse protection for the API routes, using Cloudflare's Workers rate
// limiting bindings declared in wrangler.jsonc:
//   PER_VISITOR_LIMITER: per IP address, per route
//   SITEWIDE_LIMITER:    per route, for everyone together (protects the free API quotas)
// There are no accounts on this site, so the IP is the only visitor key available.
//
// Outside Cloudflare (next dev, tests) the bindings don't exist and every
// request is allowed.
import { getCloudflareContext } from '@opennextjs/cloudflare'

interface RateLimiter {
  limit(options: { key: string }): Promise<{ success: boolean }>
}

type Env = { PER_VISITOR_LIMITER?: RateLimiter; SITEWIDE_LIMITER?: RateLimiter }

function getEnv(): Env | null {
  try {
    return getCloudflareContext().env as unknown as Env
  } catch {
    return null
  }
}

export async function isRateLimited(request: Request, route: string, env: Env | null = getEnv()): Promise<boolean> {
  if (!env) return false
  const ip = request.headers.get('cf-connecting-ip') ?? 'unknown'
  try {
    const [visitor, sitewide] = await Promise.all([
      env.PER_VISITOR_LIMITER?.limit({ key: `${route}:${ip}` }),
      env.SITEWIDE_LIMITER?.limit({ key: route }),
    ])
    return visitor?.success === false || sitewide?.success === false
  } catch (e) {
    // Never take the site down because the limiter had a problem.
    console.error('Rate limiter error:', e)
    return false
  }
}

export const RATE_LIMITED_MESSAGE = 'Too many requests. Wait a minute, then try again.'
