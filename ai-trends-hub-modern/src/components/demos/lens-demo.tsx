'use client'

import { useState } from 'react'
import { Copy, ImagePlus, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { postJson } from '@/lib/post-json'
import type { LensResult } from '@/lib/ai/lens'

const MAX_SIDE = 1024

// Shrink the photo in the browser before upload: faster, cheaper, and strips
// EXIF data such as GPS coordinates, because only the pixels are redrawn.
async function toSmallJpeg(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  return canvas.toDataURL('image/jpeg', 0.82)
}

const CONFIDENCE_TEXT: Record<LensResult['confidence'], string> = {
  high: 'Gemini is fairly sure about this.',
  medium: 'A reasonable guess. Check the details.',
  low: 'A rough guess. Treat it as a starting point.',
}

export function LensDemo() {
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<LensResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  async function onFile(file: File | undefined) {
    if (!file) return
    setResult(null)
    setError(null)
    setCopied(false)
    if (!file.type.startsWith('image/')) {
      setError("That file isn't an image. Choose a JPG, PNG or WebP photo.")
      return
    }
    let dataUrl: string
    try {
      dataUrl = await toSmallJpeg(file)
    } catch {
      setError("This browser couldn't open that photo. Try a JPG or PNG.")
      return
    }
    setPreview(dataUrl)
    setLoading(true)
    const res = await postJson<LensResult>('/api/lens', { image: dataUrl })
    if (res.ok) setResult(res.data)
    else setError(res.error)
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      <label className="flex cursor-pointer items-center gap-4 rounded-lg border-2 border-dashed border-input p-5 focus-within:border-ring hover:border-primary">
        <ImagePlus className="h-7 w-7 shrink-0 text-primary" aria-hidden="true" />
        <span>
          <span className="block font-bold">{preview ? 'Choose another travel photo' : 'Choose a travel photo'}</span>
          <span className="block text-sm text-muted-foreground">
            A view, a plant, a dish, a building. It&apos;s resized and stripped of location data before upload.
          </span>
        </span>
        <input type="file" accept="image/*" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
      </label>

      {preview && (
        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="The photo you chose" className="w-full rounded-lg border" />

          <div aria-live="polite" className="space-y-4">
            {loading && (
              <p className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Gemini is looking at your photo…
              </p>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {result && (
              <>
                <h2 className="font-display text-2xl font-semibold">{result.subject}</h2>
                <p>{result.details}</p>
                {result.possibleLocation && (
                  <p>
                    <span className="font-bold">Possibly: </span>
                    {result.possibleLocation}
                  </p>
                )}
                <p className="text-sm text-muted-foreground">{CONFIDENCE_TEXT[result.confidence]}</p>
                <figure className="border-l-[3px] border-blaze pl-4">
                  <figcaption className="text-sm font-bold">A caption for your post</figcaption>
                  <blockquote className="mt-1 italic">{result.caption}</blockquote>
                  <button
                    type="button"
                    onClick={async () => {
                      await navigator.clipboard.writeText(result.caption)
                      setCopied(true)
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 text-sm text-primary underline"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    {copied ? 'Copied' : 'Copy caption'}
                  </button>
                </figure>
              </>
            )}
            {!loading && (result || error) && (
              <Button variant="outline" size="sm" onClick={() => setPreview(null)}>
                Clear
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
