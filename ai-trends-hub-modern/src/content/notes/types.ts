import type { ComponentType } from 'react'

export type NoteMeta = {
  slug: string
  title: string
  /** One-sentence summary shown in lists and as the meta description. */
  dek: string
  minutes: number
  /** ISO date, YYYY-MM-DD */
  published: string
  /** Demo slug this note pairs with, if any. */
  demo?: string
}

export type Note = NoteMeta & { Body: ComponentType }
