// Serves /ads.txt, which AdSense requires, from NEXT_PUBLIC_ADSENSE_CLIENT.
// f08c47fec0942fa0 is Google's fixed certification authority ID.
export const dynamic = 'force-static'

export function GET() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT // ca-pub-XXXX
  const body = client
    ? `google.com, ${client.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`
    : '# AdSense not configured yet\n'
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } })
}
