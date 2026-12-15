'use client'

import { useEffect, useRef, useState } from 'react'
import { ImagePlus, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ConfidenceBar } from '@/components/demos/confidence-bar'

type Classification = { className: string; probability: number }
type Detection = { class: string; score: number; bbox: [number, number, number, number] }
type Status = 'idle' | 'loading-model' | 'running' | 'done' | 'error'

// Both vision demos. TensorFlow.js is imported on demand, so it never ships
// in the server bundle and doesn't slow down any other page.
export function ImageDemo({ mode }: { mode: 'classify' | 'detect' }) {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [classes, setClasses] = useState<Classification[]>([])
  const [detections, setDetections] = useState<Detection[]>([])
  const [size, setSize] = useState({ w: 1, h: 1 })
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl)
  }, [imageUrl])

  async function run(img: HTMLImageElement) {
    try {
      setStatus('loading-model')
      const tf = await import('@/lib/ai/tensorflow')
      if (mode === 'classify') await tf.loadImageClassificationModel()
      else await tf.loadObjectDetectionModel()

      setStatus('running')
      if (mode === 'classify') {
        setClasses(await tf.classifyImage(img))
      } else {
        setSize({ w: img.naturalWidth, h: img.naturalHeight })
        setDetections((await tf.detectObjects(img)) as Detection[])
      }
      setStatus('done')
    } catch (e) {
      console.error(e)
      setStatus('error')
    }
  }

  function onFile(file: File | undefined) {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setStatus('error')
      return
    }
    setClasses([])
    setDetections([])
    setStatus('idle')
    setImageUrl(URL.createObjectURL(file))
  }

  const busy = status === 'loading-model' || status === 'running'

  return (
    <div className="space-y-6">
      <label
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          onFile(e.dataTransfer.files?.[0])
        }}
        className={
          'flex cursor-pointer items-center gap-4 rounded-lg border-2 border-dashed p-5 transition-colors focus-within:border-ring hover:border-primary ' +
          (dragging ? 'border-primary bg-primary/5' : 'border-input')
        }
      >
        <ImagePlus className="h-7 w-7 shrink-0 text-primary" aria-hidden="true" />
        <span>
          <span className="block font-bold">{imageUrl ? 'Choose another photo' : 'Choose a photo'}</span>
          <span className="block text-sm text-muted-foreground">Or drop one here. On a phone you can use the camera.</span>
        </span>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
      </label>

      {status === 'error' && !imageUrl && <p className="text-destructive">That file isn&apos;t an image. Choose a JPG, PNG or WebP photo.</p>}

      {imageUrl && (
        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="relative overflow-hidden rounded-lg border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt="The photo you chose" className="block h-auto w-full" onLoad={(e) => run(e.currentTarget)} />
            {mode === 'detect' &&
              detections.map((d, i) => {
                const [x, y, w, h] = d.bbox
                return (
                  <div
                    key={i}
                    className="absolute border-[3px] border-blaze shadow-[0_0_0_1px_rgba(31,42,46,0.8)]"
                    style={{
                      left: `${(x / size.w) * 100}%`,
                      top: `${(y / size.h) * 100}%`,
                      width: `${(w / size.w) * 100}%`,
                      height: `${(h / size.h) * 100}%`,
                    }}
                  >
                    <span className="absolute left-[-3px] top-[-3px] -translate-y-full whitespace-nowrap bg-blaze px-1.5 py-0.5 text-xs font-bold text-[#1F2A2E]">
                      {d.class} {Math.round(d.score * 100)}%
                    </span>
                  </div>
                )
              })}
          </div>

          <div aria-live="polite" className="space-y-4">
            {busy && (
              <p className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                {status === 'loading-model' ? 'Downloading the model. This only happens the first time.' : 'Looking at your photo…'}
              </p>
            )}
            {status === 'error' && (
              <p className="text-destructive">The model couldn&apos;t read this photo. Try a different JPG or PNG.</p>
            )}

            {mode === 'classify' && classes.length > 0 && (
              <>
                <h2 className="font-display text-xl font-semibold">Its best guesses</h2>
                <ol className="space-y-4">
                  {classes.map((c) => (
                    <li key={c.className}>
                      <ConfidenceBar label={c.className.split(',')[0]} value={c.probability} />
                    </li>
                  ))}
                </ol>
              </>
            )}

            {mode === 'detect' && status === 'done' && (
              <>
                <h2 className="font-display text-xl font-semibold">
                  {detections.length
                    ? `Found ${detections.length} object${detections.length > 1 ? 's' : ''}`
                    : 'Found nothing it knows'}
                </h2>
                {detections.length > 0 ? (
                  <ul className="space-y-4">
                    {detections.map((d, i) => (
                      <li key={i}>
                        <ConfidenceBar label={d.class} value={d.score} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted-foreground">
                    COCO-SSD only knows 80 everyday things, like people, animals, vehicles, cups and phones. Try a
                    street scene or a photo with people in it.
                  </p>
                )}
              </>
            )}

            {status === 'done' && (
              <Button variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
                Try another photo
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
