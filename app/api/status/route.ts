import { NextResponse } from 'next/server'
import { getLiveStatus } from '@/lib/status'

export const dynamic = 'force-dynamic'

// Vercel's CDN holds each response for 30 seconds, so a traffic spike hits
// Spotify and GitHub at most twice a minute no matter how many people visit.
export async function GET() {
  const status = await getLiveStatus()

  return NextResponse.json(status, {
    headers: {
      'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
    },
  })
}
