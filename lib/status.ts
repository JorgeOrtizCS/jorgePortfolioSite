// Live data for the home page status panel. Server only: this file reads secrets
// from the environment, so never import it into a client component.
//
// Every source fails soft. If an API is down or a key is missing, that source
// returns null and the panel just leaves its row out.

export type Weather = {
  place: string
  tempF: number
  condition: string
  isDay: boolean
}

export type Track = {
  isPlaying: boolean
  title: string
  artist: string
  url: string
  /** ISO time it was last played, only set when nothing is playing right now. */
  playedAt?: string
}

export type Push = {
  verb: string
  repo: string
  url: string
  at: string
}

export type LiveStatus = {
  weather: Weather | null
  music: Track | null
  github: Push | null
  fetchedAt: string
}

const TIMEOUT_MS = 4000

/* --------------------------------------------------------------------------
   Weather (Open-Meteo, free, no key)
   Region level on purpose. These are downtown Fort Lauderdale coordinates, not
   where I live, so the panel says "South Florida" without being a location leak.
   -------------------------------------------------------------------------- */

const WEATHER_PLACE = 'South Florida'
const WEATHER_LAT = 26.12
const WEATHER_LON = -80.14

// WMO weather interpretation codes, grouped down to short labels.
function describeWeather(code: number): string {
  if (code === 0) return 'Clear'
  if (code <= 2) return 'Partly cloudy'
  if (code === 3) return 'Overcast'
  if (code === 45 || code === 48) return 'Fog'
  if (code >= 51 && code <= 57) return 'Drizzle'
  if (code >= 61 && code <= 67) return 'Rain'
  if (code >= 71 && code <= 77) return 'Snow'
  if (code >= 80 && code <= 82) return 'Showers'
  if (code >= 95) return 'Thunderstorms'
  return 'Unknown'
}

export async function getWeather(): Promise<Weather | null> {
  const url = new URL('https://api.open-meteo.com/v1/forecast')
  url.searchParams.set('latitude', String(WEATHER_LAT))
  url.searchParams.set('longitude', String(WEATHER_LON))
  url.searchParams.set('current', 'temperature_2m,weather_code,is_day')
  url.searchParams.set('temperature_unit', 'fahrenheit')
  url.searchParams.set('timezone', 'America/New_York')

  try {
    const res = await fetch(url, {
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (!res.ok) return null

    const data = (await res.json()) as {
      current?: { temperature_2m?: number; weather_code?: number; is_day?: number }
    }
    const current = data.current
    if (typeof current?.temperature_2m !== 'number') return null

    return {
      place: WEATHER_PLACE,
      tempF: Math.round(current.temperature_2m),
      condition: describeWeather(current.weather_code ?? -1),
      isDay: current.is_day === 1,
    }
  } catch {
    return null
  }
}

/* --------------------------------------------------------------------------
   Spotify (needs SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN)
   Run `node scripts/spotify-token.mjs` once to get the refresh token.
   -------------------------------------------------------------------------- */

type SpotifyItem = {
  type?: string
  name?: string
  artists?: { name: string }[]
  external_urls?: { spotify?: string }
}

function toTrack(item: SpotifyItem | null | undefined, isPlaying: boolean, playedAt?: string) {
  if (!item || item.type !== 'track' || !item.name) return null
  return {
    isPlaying,
    title: item.name,
    artist: (item.artists ?? []).map((a) => a.name).join(', '),
    url: item.external_urls?.spotify ?? 'https://open.spotify.com',
    playedAt,
  } satisfies Track
}

async function getSpotifyAccessToken(): Promise<string | null> {
  const id = process.env.SPOTIFY_CLIENT_ID
  const secret = process.env.SPOTIFY_CLIENT_SECRET
  const refresh = process.env.SPOTIFY_REFRESH_TOKEN
  if (!id || !secret || !refresh) return null

  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refresh }),
    cache: 'no-store',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) return null

  const data = (await res.json()) as { access_token?: string }
  return data.access_token ?? null
}

export async function getNowPlaying(): Promise<Track | null> {
  try {
    const token = await getSpotifyAccessToken()
    if (!token) return null
    const headers = { Authorization: `Bearer ${token}` }

    const now = await fetch('https://api.spotify.com/v1/me/player/currently-playing', {
      headers,
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })

    // 204 means nothing is playing. Podcasts come back without a track item.
    if (now.status === 200) {
      const data = (await now.json()) as { is_playing?: boolean; item?: SpotifyItem }
      const track = toTrack(data.item, Boolean(data.is_playing))
      if (track?.isPlaying) return track
    }

    const recent = await fetch('https://api.spotify.com/v1/me/player/recently-played?limit=1', {
      headers,
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (!recent.ok) return null

    const data = (await recent.json()) as {
      items?: { track?: SpotifyItem; played_at?: string }[]
    }
    const last = data.items?.[0]
    return toTrack(last?.track ? { ...last.track, type: 'track' } : null, false, last?.played_at)
  } catch {
    return null
  }
}

/* --------------------------------------------------------------------------
   GitHub (public events, no key needed; GITHUB_TOKEN only raises the rate limit)
   -------------------------------------------------------------------------- */

const GITHUB_USER = 'JorgeOrtizCS'

const GITHUB_VERBS: Record<string, string> = {
  PushEvent: 'pushed to',
  PullRequestEvent: 'PR in',
  CreateEvent: 'created',
  ReleaseEvent: 'released',
}

export async function getLastPush(): Promise<Push | null> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'jorgeortizcs.com',
  }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/events/public?per_page=30`,
      { headers, next: { revalidate: 300 }, signal: AbortSignal.timeout(TIMEOUT_MS) },
    )
    if (!res.ok) return null

    const events = (await res.json()) as {
      type: string
      created_at: string
      repo: { name: string }
    }[]
    // Only public repos show up here, so count PRs and releases too, not just pushes.
    const push = events.find((e) => e.type in GITHUB_VERBS)
    if (!push) return null

    return {
      verb: GITHUB_VERBS[push.type],
      repo: push.repo.name.split('/').pop() ?? push.repo.name,
      url: `https://github.com/${push.repo.name}`,
      at: push.created_at,
    }
  } catch {
    return null
  }
}

export async function getLiveStatus(): Promise<LiveStatus> {
  const [weather, music, github] = await Promise.all([getWeather(), getNowPlaying(), getLastPush()])
  return { weather, music, github, fetchedAt: new Date().toISOString() }
}
