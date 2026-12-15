// Site-wide facts. NEXT_PUBLIC_SITE_URL is baked in at build time; set it to
// your custom domain before the production build so canonical URLs, the
// sitemap and social cards point at the right place.
export const SITE = {
  name: 'AI Trends Hub',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  description:
    'Try real AI models in your browser, from image recognition to a Gemini chatbot, with plain-language explanations of how each one works.',
  author: 'Raj Roy',
  authorUrl: 'https://rajroy.pages.dev',
  github: 'https://github.com/devKiNGCRiC',
  x: 'https://x.com/KiNGCRiC28',
  repo: 'https://github.com/devKiNGCRiC/ai-trends-hub',
} as const
