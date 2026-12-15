'use client'

import { useEffect, useRef, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { postJson } from '@/lib/post-json'

type Msg = { role: 'user' | 'model'; content: string }

const STARTERS = [
  'Explain gradient descent like I am new to ML',
  'What is the difference between AI, ML and deep learning?',
  'Why do chatbots sometimes make things up?',
]

export function ChatDemo() {
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, loading])

  async function send(text = input) {
    const message = text.trim()
    if (!message || loading) return
    setInput('')
    setError(null)
    const history = messages
    setMessages([...history, { role: 'user', content: message }])
    setLoading(true)
    const res = await postJson<{ reply: string }>('/api/chat', { message, history })
    if (res.ok) {
      setMessages((m) => [...m, { role: 'model', content: res.data.reply }])
    } else {
      setError(res.error)
      // Put the unanswered question back so it can be resent.
      setMessages(history)
      setInput(message)
    }
    setLoading(false)
  }

  return (
    <div className="flex h-[min(620px,75vh)] flex-col">
      <div ref={logRef} className="-mx-1 flex-1 space-y-5 overflow-y-auto px-1 pb-4" aria-live="polite">
        {messages.length === 0 && (
          <div className="space-y-3">
            <p className="text-muted-foreground">Ask anything about AI and machine learning, or start with one of these:</p>
            <div className="flex flex-col items-start gap-2">
              {STARTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-md border px-3 py-1.5 text-left text-sm hover:border-primary hover:text-primary"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} className="ml-auto max-w-[85%] rounded-lg bg-primary px-4 py-2.5 text-primary-foreground">
              <span className="sr-only">You: </span>
              <p className="whitespace-pre-wrap">{m.content}</p>
            </div>
          ) : (
            <div key={i} className="max-w-[92%] border-l-[3px] border-blaze pl-4">
              <span className="sr-only">Gemini: </span>
              <p className="whitespace-pre-wrap leading-relaxed">{m.content}</p>
            </div>
          )
        )}
        {loading && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Gemini is writing…
          </p>
        )}
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>

      <form
        className="flex gap-2 border-t pt-4"
        onSubmit={(e) => {
          e.preventDefault()
          send()
        }}
      >
        <label htmlFor="chat-input" className="sr-only">
          Your question
        </label>
        <input
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={2000}
          placeholder="Ask about AI or ML…"
          autoComplete="off"
          className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-base placeholder:text-muted-foreground"
        />
        <Button type="submit" disabled={loading || !input.trim()}>
          Send
        </Button>
      </form>
      {messages.length > 0 && (
        <button
          type="button"
          onClick={() => {
            setMessages([])
            setError(null)
          }}
          className="mt-2 self-start text-sm text-muted-foreground underline hover:text-foreground"
        >
          Start a new conversation
        </button>
      )}
    </div>
  )
}
