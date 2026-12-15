import { NextResponse } from 'next/server'
import { analyzeSentiment } from '@/lib/ai/huggingface'
import { isRateLimited, RATE_LIMITED_MESSAGE } from '@/lib/rate-limit'

const MAX_CHARS = 1000

export async function POST(request: Request) {
  if (await isRateLimited(request, 'sentiment')) {
    return NextResponse.json({ error: RATE_LIMITED_MESSAGE }, { status: 429 })
  }

  let body: { text?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'The request was not valid JSON.' }, { status: 400 })
  }

  const text = typeof body.text === 'string' ? body.text.trim() : ''
  if (!text) return NextResponse.json({ error: 'Write a sentence first.' }, { status: 400 })
  if (text.length > MAX_CHARS) {
    return NextResponse.json({ error: `Keep it under ${MAX_CHARS} characters.` }, { status: 400 })
  }

  const result = await analyzeSentiment(text)
  if (result.error) return NextResponse.json({ error: result.error }, { status: result.status ?? 502 })
  return NextResponse.json({ label: result.label, score: result.score })
}
