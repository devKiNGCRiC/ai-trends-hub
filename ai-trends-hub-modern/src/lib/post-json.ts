// Client helper: POST JSON to one of our API routes and turn every failure
// into a sentence a visitor can act on.
export type PostResult<T> = { ok: true; data: T } | { ok: false; error: string }

export async function postJson<T>(url: string, body: unknown): Promise<PostResult<T>> {
  let res: Response
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  } catch {
    return { ok: false, error: 'No connection. Check your internet and try again.' }
  }

  let data: any = null
  try {
    data = await res.json()
  } catch {
    // fall through to the status-based message
  }

  if (res.ok && data) return { ok: true, data: data as T }
  if (res.status === 429) {
    return { ok: false, error: data?.error || 'Too many requests. Wait a minute, then try again.' }
  }
  return { ok: false, error: data?.error || `The server returned an error (${res.status}). Try again shortly.` }
}
