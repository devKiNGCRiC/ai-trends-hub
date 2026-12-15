// Server-only Hugging Face helper. Call from route handlers, never from client code.
// The old api-inference.huggingface.co host is retired; HF Inference now lives
// behind the Inference Providers router.

export const SENTIMENT_MODEL = 'distilbert/distilbert-base-uncased-finetuned-sst-2-english'

type Score = { label: string; score: number }

export type SentimentResult = {
  label: 'POSITIVE' | 'NEGATIVE'
  score: number
  error?: undefined
  status?: undefined
}
export type SentimentError = { error: string; status: number; label?: undefined; score?: undefined }

/** Text classification may come back as [{...}] or [[{...}]]; return the top label. */
export function topLabel(result: unknown): Score | null {
  const list = Array.isArray(result) && Array.isArray(result[0]) ? result[0] : result
  if (!Array.isArray(list)) return null
  const valid = list.filter((s): s is Score => typeof s?.label === 'string' && typeof s?.score === 'number')
  return valid.sort((a, b) => b.score - a.score)[0] ?? null
}

export async function analyzeSentiment(text: string): Promise<SentimentResult | SentimentError> {
  const apiKey = process.env.HUGGING_FACE_API_KEY
  if (!apiKey) {
    console.error('HUGGING_FACE_API_KEY is not set')
    return { error: 'This demo is not configured yet.', status: 503 }
  }

  try {
    const res = await fetch(`https://router.huggingface.co/hf-inference/models/${SENTIMENT_MODEL}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ inputs: text }),
    })

    if (!res.ok) {
      console.error('Hugging Face error:', res.status, await res.text())
      if (res.status === 503) return { error: 'The model is waking up. Try again in about 20 seconds.', status: 503 }
      if (res.status === 429) return { error: "The site's free Hugging Face quota is used up for now. Try again later.", status: 429 }
      return { error: 'The sentiment model did not answer. Try again in a moment.', status: 502 }
    }

    const top = topLabel(await res.json())
    if (!top || (top.label !== 'POSITIVE' && top.label !== 'NEGATIVE')) {
      return { error: 'The model gave an answer this page could not read.', status: 502 }
    }
    return { label: top.label, score: top.score }
  } catch (error) {
    console.error('Hugging Face error:', error)
    return { error: 'Could not reach the sentiment model. Try again in a moment.', status: 502 }
  }
}
