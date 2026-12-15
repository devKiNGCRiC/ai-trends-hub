# Deploying to Cloudflare Workers

The app runs on Cloudflare Workers through the OpenNext adapter (`@opennextjs/cloudflare`). The free
Workers plan is enough: the Worker is about 1.5 MiB gzipped (the free limit is 3 MiB), and the free plan
doesn't restrict ads.

## 1. One-time setup

1. Create a free Cloudflare account.
2. Get API keys:
   - Gemini: https://aistudio.google.com/apikey
   - Hugging Face: https://huggingface.co/settings/tokens (a fine-grained token with
     **Make calls to Inference Providers** permission)
3. Copy `.env.local.example` to `.env.local` and fill in the keys and `NEXT_PUBLIC_SITE_URL`.
4. Log in from this folder:
   ```bash
   npx wrangler login
   ```

## 2. Test locally

```bash
npm run dev       # Next.js dev server, http://localhost:3000
npm run preview   # the real Worker in Cloudflare's runtime, http://localhost:8787
```

Check that the three server demos answer before deploying.

If wrangler reports that `workerd` is missing, npm skipped its install script. Run
`npm install-scripts approve workerd esbuild` and then `npm rebuild`.

## 3. Deploy

```bash
npm run deploy
```

The first deploy prints your URL, like `https://ai-trends-hub.<your-subdomain>.workers.dev`.

Then add the secrets to the live Worker. They're encrypted and never stored in the code:

```bash
npx wrangler secret put GOOGLE_GEMINI_API_KEY
npx wrangler secret put HUGGING_FACE_API_KEY
```

Secrets take effect immediately; no redeploy needed.

## 4. Rate limits

`wrangler.jsonc` declares two Workers rate limiting bindings, applied to every AI route:

| Binding | Limit |
| --- | --- |
| `PER_VISITOR_LIMITER` | 10 requests a minute per visitor (IP), per demo |
| `SITEWIDE_LIMITER` | 120 requests a minute per demo, everyone together |

Adjust the numbers in `wrangler.jsonc` and redeploy. If your Cloudflare plan doesn't support these bindings,
the deploy will say so; the app still works without them, unprotected.

## 5. Custom domain (needed for AdSense)

AdSense won't approve a `workers.dev` address. Buy a domain (Cloudflare Registrar sells at cost), then go to
**Workers & Pages → ai-trends-hub → Settings → Domains & Routes → Add → Custom domain**.

Set `NEXT_PUBLIC_SITE_URL` to that domain in `.env.local` and deploy again, so the sitemap and share cards
use it.

## 6. Turning on ads

1. Apply at https://adsense.google.com with your custom domain. Approval needs original content (the field
   notes and demo explainers), a privacy policy (`/privacy`) and usually some traffic. It can take weeks.
2. After approval, create a display ad unit and note the publisher ID (`ca-pub-…`) and slot ID.
3. Add them to `.env.local` on the machine you deploy from:
   ```
   NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
   NEXT_PUBLIC_ADSENSE_SLOT=1234567890
   ```
   `NEXT_PUBLIC_*` values are baked in at build time, so they go here, not in `wrangler secret`.
4. Run `npm run deploy` again. The AdSense script, the ad slots and `/ads.txt` switch on automatically.
   Until then they render nothing.

Ad slots appear on the home page, `/demos`, under each demo and at the end of each field note.

## Optional: deploy on every push

In the Cloudflare dashboard, open **Workers & Pages → ai-trends-hub → Settings → Build** and connect the
GitHub repo:

- Root directory: `ai-trends-hub-modern`
- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`
- Build variables: `NEXT_PUBLIC_SITE_URL` and, once approved, the two `NEXT_PUBLIC_ADSENSE_*` values
