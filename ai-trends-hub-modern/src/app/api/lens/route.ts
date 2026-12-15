import { NextResponse } from 'next/server'
import { describePhoto, parseDataUrl } from '@/lib/ai/lens'
import { isRateLimited, RATE_LIMITED_MESSAGE } from '@/lib/rate-limit'

export async function POST(request: Request) {
  if (await isRateLimited(request, 'lens')) {
    return NextResponse.json({ error: RATE_LIMITED_MESSAGE }, { status: 429 })
  }

  let body: { image?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'The request was not valid JSON.' }, { status: 400 })
  }

  const image = parseDataUrl(body.image)
  if (!image) {
    return NextResponse.json(
      { error: 'Send a JPG, PNG or WebP photo, under about 1.5 MB after resizing.' },
      { status: 400 }
    )
  }

  const { result, error, status } = await describePhoto(image)
  if (error) return NextResponse.json({ error }, { status: status ?? 502 })
  return NextResponse.json(result)
}
