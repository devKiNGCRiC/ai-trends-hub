import type { Note } from './types'
import * as gradientDescent from './gradient-descent'
import * as howComputersSee from './how-computers-see'
import * as classificationVsDetection from './classification-vs-detection'
import * as transformersPlainly from './transformers-plainly'
import * as whyChatbots from './why-chatbots-make-things-up'
import * as sentimentLimits from './sentiment-limits'
import * as onDeviceAi from './on-device-ai'
import * as trends from './ai-trends-worth-knowing'

// Order here is the order on the /notes page.
const modules = [
  gradientDescent,
  howComputersSee,
  trends,
  transformersPlainly,
  whyChatbots,
  onDeviceAi,
  classificationVsDetection,
  sentimentLimits,
]

export const NOTES: Note[] = modules.map((m) => ({ ...m.meta, Body: m.default }))

export function getNote(slug: string): Note | undefined {
  return NOTES.find((n) => n.slug === slug)
}

export type { Note, NoteMeta } from './types'
