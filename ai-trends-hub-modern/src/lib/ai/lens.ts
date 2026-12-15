// Trail Lens: describe a travel photo with Gemini's vision ability. Server-only.
import { callGemini } from './gemini'

export type LensResult = {
  subject: string
  details: string
  possibleLocation: string
  confidence: 'low' | 'medium' | 'high'
  caption: string
}

const SYSTEM =
  'You help travellers understand their photos. Identify the main subject: a landscape, landmark, plant, animal, dish or object. ' +
  'Be honest about uncertainty and never invent a specific place name you cannot justify from what is visible. ' +
  'If the photo shows identifiable people, describe the scene, not who they are.'

const PROMPT =
  'Describe this travel photo. subject: a short name for what it shows (max 8 words). ' +
  'details: 2 to 3 sentences on what it is and anything interesting about it. ' +
  'possibleLocation: the region or type of place it might be, or an empty string if you cannot tell. ' +
  'confidence: low, medium or high. caption: one warm, specific social media caption under 140 characters, no hashtags.'

const SCHEMA = {
  type: 'OBJECT',
  properties: {
    subject: { type: 'STRING' },
    details: { type: 'STRING' },
    possibleLocation: { type: 'STRING' },
    confidence: { type: 'STRING', enum: ['low', 'medium', 'high'] },
    caption: { type: 'STRING' },
  },
  required: ['subject', 'details', 'possibleLocation', 'confidence', 'caption'],
}

const DATA_URL = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/

/** ~1.5 MB of base64. The client sends a ~1024px JPEG, typically 100–300 KB. */
export const MAX_IMAGE_CHARS = 2_000_000

export function parseDataUrl(image: unknown): { mimeType: string; data: string } | null {
  if (typeof image !== 'string' || image.length > MAX_IMAGE_CHARS) return null
  const m = DATA_URL.exec(image)
  return m ? { mimeType: m[1], data: m[2] } : null
}

export function parseLensJson(text: string): LensResult | null {
  try {
    const o = JSON.parse(text)
    if (typeof o?.subject !== 'string' || typeof o?.caption !== 'string') return null
    const confidence = ['low', 'medium', 'high'].includes(o.confidence) ? o.confidence : 'low'
    return {
      subject: o.subject.slice(0, 120),
      details: String(o.details ?? '').slice(0, 800),
      possibleLocation: String(o.possibleLocation ?? '').slice(0, 160),
      confidence,
      caption: o.caption.slice(0, 200),
    }
  } catch {
    return null
  }
}

export async function describePhoto(
  image: { mimeType: string; data: string }
): Promise<{ result?: LensResult; error?: string; status?: number }> {
  const res = await callGemini(
    [{ role: 'user', parts: [{ inlineData: image }, { text: PROMPT }] }],
    { system: SYSTEM, generationConfig: { responseMimeType: 'application/json', responseSchema: SCHEMA } }
  )
  if (res.error) return { error: res.error, status: res.status }
  const result = parseLensJson(res.text)
  return result ? { result } : { error: 'Gemini gave an answer this page could not read. Try again.', status: 502 }
}
