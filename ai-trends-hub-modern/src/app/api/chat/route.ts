import { NextResponse } from 'next/server'
import { chatWithAI, type ChatMessage } from '@/lib/ai/gemini'
import { isRateLimited, RATE_LIMITED_MESSAGE } from '@/lib/rate-limit'

const MAX_MESSAGE_CHARS = 2000
const MAX_HISTORY = 12

export async function POST(request: Request) {
  if (await isRateLimited(request, 'chat')) {
    return NextResponse.json({ error: RATE_LIMITED_MESSAGE }, { status: 429 })
  }

  let body: { message?: unknown; history?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'The request was not valid JSON.' }, { status: 400 })
  }

  const message = typeof body.message === 'string' ? body.message.trim() : ''
  if (!message) return NextResponse.json({ error: 'Type a question first.' }, { status: 400 })
  if (message.length > MAX_MESSAGE_CHARS) {
    return NextResponse.json({ error: `Keep questions under ${MAX_MESSAGE_CHARS} characters.` }, { status: 400 })
  }

  // Only well-formed turns, and only the most recent ones, to cap cost.
  const history: ChatMessage[] = (Array.isArray(body.history) ? body.history : [])
    .filter(
      (m: any): m is ChatMessage =>
        (m?.role === 'user' || m?.role === 'model') && typeof m?.content === 'string'
    )
    .slice(-MAX_HISTORY)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_CHARS) }))

  const result = await chatWithAI(history, message)
  if (result.error) return NextResponse.json({ error: result.error }, { status: result.status ?? 502 })
  return NextResponse.json({ reply: result.text })
}
