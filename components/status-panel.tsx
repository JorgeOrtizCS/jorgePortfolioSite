'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { LiveStatus } from '@/lib/status'

type Props = {
  latestPost: { title: string; href: string } | null
  lastOp: { name: string; result: string; href?: string } | null
}

const POLL_MS = 60_000

function ago(iso: string): string {
  const seconds = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000)
  if (seconds < 90) return 'just now'
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.round(minutes / 60)
  if (hours < 36) return `${hours}h ago`
  return `${Math.round(hours / 24)}d ago`
}

function clock(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/New_York',
  }).format(new Date(iso))
}

export function StatusPanel({ latestPost, lastOp }: Props) {
  const [status, setStatus] = useState<LiveStatus | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let alive = true

    const load = async () => {
      try {
        const res = await fetch('/api/status')
        if (!res.ok) throw new Error(String(res.status))
        const data = (await res.json()) as LiveStatus
        if (alive) {
          setStatus(data)
          setFailed(false)
        }
      } catch {
        if (alive) setFailed(true)
      }
    }

    load()
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') load()
    }, POLL_MS)

    return () => {
      alive = false
      window.clearInterval(timer)
    }
  }, [])

  const loading = !status && !failed

  return (
    <section className="status" aria-label="Live status">
      <header className="status-head">
        <span className={`status-dot ${failed ? 'is-down' : ''}`} aria-hidden="true" />
        <span>status.live</span>
        <span className="status-time">
          {status ? `updated ${clock(status.fetchedAt)} ET` : failed ? 'feed offline' : 'connecting'}
        </span>
      </header>

      <dl className="status-rows">
        {loading || status?.weather ? (
          <div className="status-row">
            <dt>wx</dt>
            <dd>
              {status?.weather ? (
                <>
                  {status.weather.place} <span className="status-sep">/</span>{' '}
                  <strong>{status.weather.tempF}&deg;F</strong>{' '}
                  <span className="status-sep">/</span> {status.weather.condition}
                </>
              ) : (
                <span className="status-skel" />
              )}
            </dd>
          </div>
        ) : null}

        {loading || status?.music ? (
          <div className="status-row">
            <dt>{status?.music && !status.music.isPlaying ? 'last' : 'now'}</dt>
            <dd>
              {status?.music ? (
                <a href={status.music.url} target="_blank" rel="noreferrer noopener">
                  {status.music.isPlaying ? (
                    <span className="eq" aria-label="Playing now">
                      <i />
                      <i />
                      <i />
                    </span>
                  ) : null}
                  <strong>{status.music.title}</strong>
                  <span className="status-dim"> by {status.music.artist}</span>
                  {!status.music.isPlaying && status.music.playedAt ? (
                    <span className="status-dim"> &middot; {ago(status.music.playedAt)}</span>
                  ) : null}
                </a>
              ) : (
                <span className="status-skel" />
              )}
            </dd>
          </div>
        ) : null}

        {loading || status?.github ? (
          <div className="status-row">
            <dt>git</dt>
            <dd>
              {status?.github ? (
                <a href={status.github.url} target="_blank" rel="noreferrer noopener">
                  {status.github.verb} <strong>{status.github.repo}</strong>
                  <span className="status-dim"> &middot; {ago(status.github.at)}</span>
                </a>
              ) : (
                <span className="status-skel" />
              )}
            </dd>
          </div>
        ) : null}

        {latestPost ? (
          <div className="status-row">
            <dt>log</dt>
            <dd>
              <Link href={latestPost.href}>
                <strong>{latestPost.title}</strong>
              </Link>
            </dd>
          </div>
        ) : null}

        {lastOp ? (
          <div className="status-row">
            <dt>op</dt>
            <dd>
              {lastOp.href ? (
                <Link href={lastOp.href}>
                  {lastOp.name} <span className="status-sep">/</span>{' '}
                  <strong>{lastOp.result}</strong>
                </Link>
              ) : (
                <>
                  {lastOp.name} <span className="status-sep">/</span> <strong>{lastOp.result}</strong>
                </>
              )}
            </dd>
          </div>
        ) : null}
      </dl>
    </section>
  )
}
