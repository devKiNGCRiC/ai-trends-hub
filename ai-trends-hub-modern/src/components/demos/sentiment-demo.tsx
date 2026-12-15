'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ConfidenceBar } from '@/components/demos/confidence-bar'
import { postJson } from '@/lib/post-json'

// Chosen to show where the model works and where it breaks.
const EXAMPLES = [
  { label: 'Clear opinion', text: 'The trek to Hemkund Sahib was exhausting but completely worth it.' },
  { label: 'Negation', text: 'Honestly, the homestay food was not bad at all.' },
  { label: 'Sarcasm', text: 'Great, another landslide on the highway. Just what I needed.' },
  { label: 'No feeling', text: 'The bus to Tawang leaves at six in the morning.' },
]

export function SentimentDemo() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ label: string; score: number } | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function analyze(input = text) {
    if (!input.trim()) return
    setLoading(true)
    setError(null)
    setResult(null)
    const res = await postJson<{ label: string; score: number }>('/api/sentiment', { text: input })
    if (res.ok) setResult(res.data)
    else setError(res.error)
    setLoading(false)
  }

  const positive = result?.label === 'POSITIVE'

  return (
    <div className="space-y-5">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          analyze()
        }}
        className="space-y-3"
      >
        <label htmlFor="sentiment-text" className="block font-bold">
          Your sentence
        </label>
        <textarea
          id="sentiment-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={1000}
          rows={3}
          placeholder="Write anything: a review, a message, a complaint…"
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-base placeholder:text-muted-foreground"
        />
        <Button type="submit" disabled={loading || !text.trim()}>
          {loading && <Loader2 className="animate-spin" aria-hidden="true" />}
          Read the mood
        </Button>
      </form>

      <div>
        <p className="mb-2 text-sm text-muted-foreground">Or try one that tests the model:</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => {
                setText(ex.text)
                analyze(ex.text)
              }}
              className="rounded-full border px-3 py-1 text-sm hover:border-primary hover:text-primary"
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite">
        {error && <p className="text-destructive">{error}</p>}
        {result && (
          <div className="space-y-3 border-t pt-5">
            <p className="font-display text-2xl font-semibold">Reads as {positive ? 'positive' : 'negative'}</p>
            <ConfidenceBar label="Confidence" value={result.score} />
            <p className="text-sm text-muted-foreground">
              This model only has two answers, so even a sentence with no feeling gets pushed to one side.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
