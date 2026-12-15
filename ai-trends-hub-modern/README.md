# AI Trends Hub

Try real AI models in the browser, then read how they work.

Five demos run actual models: two entirely on the visitor's device with TensorFlow.js, three through
server routes that call Google Gemini and Hugging Face. Eight plain-language field notes explain the ideas
behind them. The home page draws a live loss landscape and runs gradient descent on it, so the first thing a
visitor sees is a model learning.

| Demo | Model | Runs on |
| --- | --- | --- |
| Name a photo | MobileNet v1 (TensorFlow.js) | Visitor's device |
| Find objects in a photo | COCO-SSD (TensorFlow.js) | Visitor's device |
| Trail Lens | Gemini Flash, vision + structured JSON output | Server |
| Read the mood of a sentence | DistilBERT SST-2 (Hugging Face) | Server |
| Ask an AI about AI | Gemini Flash | Server |

## Stack

- Next.js 15 (App Router), TypeScript, Tailwind CSS
- Cloudflare Workers via [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare)
- TensorFlow.js, loaded on demand so it never enters the server bundle or slows other pages
- Gemini and Hugging Face called with plain `fetch` from route handlers; keys never reach the browser
- Workers rate limiting bindings on every AI route (per visitor and site-wide)
- d3-contour for the hero map; Vitest for tests; GitHub Actions CI

## Run it

```bash
npm install
cp .env.local.example .env.local   # add your Gemini and Hugging Face keys
npm run dev                        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Next.js dev server |
| `npm test` | Unit and route tests |
| `npm run type-check` | TypeScript |
| `npm run lint` | ESLint |
| `npm run preview` | Build the Worker and run it locally in Cloudflare's runtime |
| `npm run deploy` | Build and deploy to Cloudflare |
| `npm run og` | Regenerate the social share image |

Deploying, secrets, custom domain and AdSense: see [DEPLOY_CLOUDFLARE.md](DEPLOY_CLOUDFLARE.md).

## Layout

```
src/
  app/                 pages, API routes, sitemap, robots, ads.txt
    api/chat|sentiment|lens/route.ts
    demos/<demo>/page.tsx
    notes/[slug]/page.tsx
  components/
    home/loss-map.tsx  the hero: contour map + gradient descent
    demos/             demo widgets and the shared demo page layout
  content/notes/       the field notes, one file each
  lib/
    ai/                server-only model calls (Gemini, Hugging Face, Trail Lens)
    landscape.ts       the loss function and gradient descent, shared by hero and tests
    rate-limit.ts      Cloudflare rate limiting
    demos.ts           demo registry
```

## Design

A survey-map palette (cool map paper, slate ink, contour umber, glacier blue) with trail-blaze yellow reserved
for model output, so wherever yellow appears, a model produced it. Type is Bricolage Grotesque for headings
and Atkinson Hyperlegible for body text.

## Licence

MIT. Built by [Raj Roy](https://rajroy.pages.dev).
