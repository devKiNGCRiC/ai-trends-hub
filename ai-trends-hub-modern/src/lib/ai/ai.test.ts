import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { analyzeSentiment, topLabel } from './huggingface'
import { callGemini, chatWithAI } from './gemini'
import { describePhoto, parseDataUrl, parseLensJson, MAX_IMAGE_CHARS } from './lens'

const fetchMock = vi.fn()

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock)
  vi.spyOn(console, 'error').mockImplementation(() => {})
  process.env.HUGGING_FACE_API_KEY = 'hf_test'
  process.env.GOOGLE_GEMINI_API_KEY = 'gem_test'
})
afterEach(() => {
  fetchMock.mockReset()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

describe('Hugging Face sentiment', () => {
  it('reads both the nested and flat response shapes', () => {
    const scores = [
      { label: 'NEGATIVE', score: 0.1 },
      { label: 'POSITIVE', score: 0.9 },
    ]
    expect(topLabel(scores)?.label).toBe('POSITIVE')
    expect(topLabel([scores])?.label).toBe('POSITIVE')
    expect(topLabel({ error: 'x' })).toBeNull()
  })

  it('returns the top label on success', async () => {
    fetchMock.mockResolvedValue(json([[{ label: 'POSITIVE', score: 0.98 }, { label: 'NEGATIVE', score: 0.02 }]]))
    const r = await analyzeSentiment('great trek')
    expect(r).toEqual({ label: 'POSITIVE', score: 0.98 })
    expect(fetchMock.mock.calls[0][0]).toContain('router.huggingface.co/hf-inference/models/')
  })

  it('explains a cold-starting model instead of failing vaguely', async () => {
    fetchMock.mockResolvedValue(new Response('loading', { status: 503 }))
    const r = await analyzeSentiment('hi')
    expect(r.status).toBe(503)
    expect(r.error).toMatch(/waking up/)
  })

  it('reports a missing key as not configured', async () => {
    delete process.env.HUGGING_FACE_API_KEY
    const r = await analyzeSentiment('hi')
    expect(r.status).toBe(503)
    expect(fetchMock).not.toHaveBeenCalled()
  })
})

describe('Gemini', () => {
  it('sends the key in a header, never in the URL', async () => {
    fetchMock.mockResolvedValue(json({ candidates: [{ content: { parts: [{ text: 'Hi' }] } }] }))
    await chatWithAI([{ role: 'user', content: 'a' }, { role: 'model', content: 'b' }], 'c')
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).not.toContain('gem_test')
    expect(init.headers['x-goog-api-key']).toBe('gem_test')
    const body = JSON.parse(init.body)
    expect(body.contents).toHaveLength(3)
    expect(body.contents[2]).toEqual({ role: 'user', parts: [{ text: 'c' }] })
  })

  it('joins multi-part answers', async () => {
    fetchMock.mockResolvedValue(json({ candidates: [{ content: { parts: [{ text: 'Hello ' }, { text: 'there' }] } }] }))
    expect((await callGemini([], { system: 's' })).text).toBe('Hello there')
  })

  it('maps quota errors to 429 with a readable message', async () => {
    fetchMock.mockResolvedValue(new Response('quota', { status: 429 }))
    const r = await callGemini([], { system: 's' })
    expect(r.status).toBe(429)
    expect(r.error).toMatch(/quota/)
  })

  it('explains a safety block', async () => {
    fetchMock.mockResolvedValue(json({ promptFeedback: { blockReason: 'SAFETY' } }))
    expect((await callGemini([], { system: 's' })).error).toMatch(/declined/)
  })
})

describe('Trail Lens', () => {
  it('accepts only small JPEG/PNG/WebP data URLs', () => {
    expect(parseDataUrl('data:image/jpeg;base64,AAAA')).toEqual({ mimeType: 'image/jpeg', data: 'AAAA' })
    expect(parseDataUrl('data:image/svg+xml;base64,AAAA')).toBeNull()
    expect(parseDataUrl('data:text/html;base64,AAAA')).toBeNull()
    expect(parseDataUrl('https://example.com/x.jpg')).toBeNull()
    expect(parseDataUrl(42)).toBeNull()
    expect(parseDataUrl('data:image/png;base64,' + 'A'.repeat(MAX_IMAGE_CHARS))).toBeNull()
  })

  it('cleans up the model JSON', () => {
    const r = parseLensJson(JSON.stringify({ subject: 'Rhododendron', details: 'd', possibleLocation: '', confidence: 'certain', caption: 'c' }))
    expect(r?.confidence).toBe('low')
    expect(parseLensJson('not json')).toBeNull()
    expect(parseLensJson('{"details":"no subject"}')).toBeNull()
  })

  it('asks Gemini for structured JSON with the image inline', async () => {
    const answer = { subject: 'Tea garden', details: 'Rows of tea bushes.', possibleLocation: 'Assam', confidence: 'medium', caption: 'Green for miles.' }
    fetchMock.mockResolvedValue(json({ candidates: [{ content: { parts: [{ text: JSON.stringify(answer) }] } }] }))
    const r = await describePhoto({ mimeType: 'image/jpeg', data: 'AAAA' })
    expect(r.result).toEqual(answer)
    const body = JSON.parse(fetchMock.mock.calls[0][1].body)
    expect(body.generationConfig.responseMimeType).toBe('application/json')
    expect(body.contents[0].parts[0].inlineData).toEqual({ mimeType: 'image/jpeg', data: 'AAAA' })
  })
})
