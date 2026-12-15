// Single source of truth for the demos: home page, /demos, footer, sitemap.
export type DemoInfo = {
  slug: string
  title: string
  /** One plain sentence: what you do and what you get. */
  summary: string
  runsOn: 'device' | 'server'
  model: string
  trainedOn: string
  /** Approximate download the browser makes the first time (device demos only). */
  download?: string
  /** Field note that explains the idea behind this demo. */
  note: string
}

export const DEMOS: DemoInfo[] = [
  {
    slug: 'image-classification',
    title: 'Name a photo',
    summary: 'Give it a picture and it tells you what it thinks the main subject is, with how sure it is.',
    runsOn: 'device',
    model: 'MobileNet v1 via TensorFlow.js',
    trainedOn: 'ImageNet, about 1.2 million photos in 1,000 categories',
    download: 'a few megabytes, the first time only',
    note: 'how-computers-see',
  },
  {
    slug: 'object-detection',
    title: 'Find objects in a photo',
    summary: 'It draws a box around every person, animal and everyday object it can spot.',
    runsOn: 'device',
    model: 'COCO-SSD (lite MobileNet v2) via TensorFlow.js',
    trainedOn: 'COCO, everyday scenes labelled with 80 kinds of object',
    download: 'a few megabytes, the first time only',
    note: 'classification-vs-detection',
  },
  {
    slug: 'trail-lens',
    title: 'Trail Lens',
    summary: 'Upload a travel photo and Gemini describes the place, plant or dish, then writes a caption.',
    runsOn: 'server',
    model: 'Google Gemini Flash (vision)',
    trainedOn: 'Large mixed collections of images and text (Google has not published the details)',
    note: 'ai-trends-worth-knowing',
  },
  {
    slug: 'sentiment-analysis',
    title: 'Read the mood of a sentence',
    summary: 'Type a sentence and it decides whether it reads as positive or negative.',
    runsOn: 'server',
    model: 'DistilBERT fine-tuned on SST-2, via Hugging Face',
    trainedOn: 'About 67,000 movie-review phrases labelled positive or negative',
    note: 'sentiment-limits',
  },
  {
    slug: 'chatbot',
    title: 'Ask an AI about AI',
    summary: 'A Gemini chatbot set up to explain machine learning in plain language.',
    runsOn: 'server',
    model: 'Google Gemini Flash',
    trainedOn: 'Large text and code collections (Google has not published the details)',
    note: 'why-chatbots-make-things-up',
  },
]

export function getDemo(slug: string): DemoInfo {
  const d = DEMOS.find((x) => x.slug === slug)
  if (!d) throw new Error(`Unknown demo: ${slug}`)
  return d
}

export const RUNS_ON_LABEL = {
  device: 'Runs on your device',
  server: 'Runs on our server',
} as const
