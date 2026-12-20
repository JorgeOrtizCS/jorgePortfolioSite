// One-time helper to get a Spotify refresh token for the status panel.
//
// 1. Create an app at https://developer.spotify.com/dashboard
//    Redirect URI: http://127.0.0.1:8888/callback
// 2. Run:  SPOTIFY_CLIENT_ID=... SPOTIFY_CLIENT_SECRET=... node scripts/spotify-token.mjs
//    (PowerShell: $env:SPOTIFY_CLIENT_ID="..."; $env:SPOTIFY_CLIENT_SECRET="..."; node scripts/spotify-token.mjs)
// 3. Open the printed URL, approve, and copy the refresh token it prints into
//    SPOTIFY_REFRESH_TOKEN in .env.local and in the Vercel project settings.
//
// Scopes are read-only: what is playing now and what played last. Nothing else.

import http from 'node:http'

const id = process.env.SPOTIFY_CLIENT_ID
const secret = process.env.SPOTIFY_CLIENT_SECRET
if (!id || !secret) {
  console.error('Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET first.')
  process.exit(1)
}

const redirect = 'http://127.0.0.1:8888/callback'
const scopes = 'user-read-currently-playing user-read-recently-played'
const auth = new URL('https://accounts.spotify.com/authorize')
auth.searchParams.set('client_id', id)
auth.searchParams.set('response_type', 'code')
auth.searchParams.set('redirect_uri', redirect)
auth.searchParams.set('scope', scopes)

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', redirect)
  if (url.pathname !== '/callback') return res.end()

  const code = url.searchParams.get('code')
  if (!code) {
    res.end('No code in the callback.')
    return
  }

  const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: redirect }),
  })
  const data = await tokenRes.json()

  if (data.refresh_token) {
    console.log('\nSPOTIFY_REFRESH_TOKEN=' + data.refresh_token + '\n')
    res.end('Done. The refresh token is in your terminal. You can close this tab.')
  } else {
    console.error(data)
    res.end('Something went wrong. Check the terminal.')
  }
  server.close()
})

server.listen(8888, '127.0.0.1', () => {
  console.log('Open this URL and approve:\n\n' + auth.toString() + '\n')
})
