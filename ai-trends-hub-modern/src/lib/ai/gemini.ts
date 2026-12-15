// Server-only Gemini helpers. Uses the REST API directly (plain fetch) so the
// Cloudflare Worker bundle stays small and nothing depends on Node-only SDKs.
// Call these from route handlers only: the API key must never reach the browser.

export const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash'

export interface ChatMessage {
  role: 'user' | 'model'
  content: string
}

export interface GeminiResponse {
  text: string
  error?: string
  /** HTTP status to return to the client when there is an error. */
  status?: number
}

const CHAT_SYSTEM_PROMPT =
  'You are the assistant on AI Trends Hub, a site that teaches AI and machine learning to students and curious beginners. ' +
  'Answer clearly and briefly, in plain language, with a short concrete example when it helps. Use plain text, not Markdown headings. ' +
  'If you are not sure of a fact, say so. If a question has nothing to do with technology, answer in one or two sentences and offer to get back to AI.'

export async function callGemini(
  contents: unknown,
  { system, generationConfig }: { system: string; generationConfig?: Record<string, unknown> }
): Promise<GeminiResponse> {
  const apiKey = process.env.GOOGLE_GEMINI_API_KEY
  if (!apiKey) {
    console.error('GOOGLE_GEMINI_API_KEY is not set')
    return { text: '', error: 'This demo is not configured yet.', status: 503 }
  }

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents,
          generationConfig: { maxOutputTokens: 900, ...generationConfig },
        }),
      }
    )

    if (!res.ok) {
      console.error('Gemini API error:', res.status, await res.text())
      if (res.status === 429) {
        return { text: '', error: "The site's free Gemini quota is used up for now. Try again in a minute.", status: 429 }
      }
      return { text: '', error: 'Gemini did not answer. Try again in a moment.', status: 502 }
    }

    const data: any = await res.json()
    const text: string =
      data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('') ?? ''
    if (!text) {
      const blocked = data?.promptFeedback?.blockReason || data?.candidates?.[0]?.finishReason === 'SAFETY'
      return {
        text: '',
        error: blocked ? 'Gemini declined to answer that. Try rephrasing.' : 'Gemini returned an empty answer. Try again.',
        status: 502,
      }
    }
    return { text }
  } catch (error) {
    console.error('Gemini API error:', error)
    return { text: '', error: 'Could not reach Gemini. Try again in a moment.', status: 502 }
  }
}

// Multi-turn chat. REST is stateless, so the recent history is sent each time.
export function chatWithAI(history: ChatMessage[], newMessage: string): Promise<GeminiResponse> {
  return callGemini(
    [
      ...history.map((m) => ({ role: m.role, parts: [{ text: m.content }] })),
      { role: 'user', parts: [{ text: newMessage }] },
    ],
    { system: CHAT_SYSTEM_PROMPT }
  )
}
