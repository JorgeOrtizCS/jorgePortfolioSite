'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

type Shot = { src: string; alt: string; caption: string }

// Click any image inside a post to open it big over the page. Click the dark
// area around it, press Esc, or hit the X to close and land right back where
// you were. Arrow keys (or the side buttons) move between images in the post.
export function Lightbox({ scope = '.prose' }: { scope?: string }) {
  const [shots, setShots] = useState<Shot[]>([])
  const [index, setIndex] = useState<number | null>(null)
  const lastFocus = useRef<HTMLElement | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => {
    setIndex(null)
    lastFocus.current?.focus()
  }, [])

  const step = useCallback(
    (dir: number) => {
      setIndex((i) => (i === null || shots.length < 2 ? i : (i + dir + shots.length) % shots.length))
    },
    [shots.length],
  )

  // Catch clicks on post images (and the links wrapped around them).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
      const img = (e.target as HTMLElement).closest(`${scope} img`) as HTMLImageElement | null
      if (!img) return

      e.preventDefault()

      const all = Array.from(document.querySelectorAll<HTMLImageElement>(`${scope} img`))
      const list = all.map((el) => {
        const link = el.closest('a')
        const href = link?.getAttribute('href') ?? ''
        const full = /\.(jpe?g|png|webp|gif|svg)$/i.test(href) ? href : el.currentSrc || el.src
        const caption = el.closest('figure')?.querySelector('figcaption')?.textContent?.trim() ?? ''
        return { src: full, alt: el.alt, caption }
      })

      lastFocus.current = (img.closest('a') as HTMLElement) ?? img
      setShots(list)
      setIndex(Math.max(0, all.indexOf(img)))
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [scope])

  // Keyboard, scroll lock, and focus while open.
  useEffect(() => {
    if (index === null) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [index, close, step])

  if (index === null || !shots[index]) return null
  const shot = shots[index]
  const many = shots.length > 1

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={shot.alt || 'Image viewer'}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <button ref={closeRef} type="button" className="lightbox-btn lightbox-close" onClick={close} aria-label="Close">
        <X size={22} aria-hidden="true" />
      </button>

      {many ? (
        <button type="button" className="lightbox-btn lightbox-prev" onClick={() => step(-1)} aria-label="Previous image">
          <ChevronLeft size={26} aria-hidden="true" />
        </button>
      ) : null}

      <figure className="lightbox-figure" onClick={(e) => e.target === e.currentTarget && close()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot.src} alt={shot.alt} />
        {shot.caption || many ? (
          <figcaption>
            {shot.caption}
            {many ? (
              <span className="lightbox-count">
                {index + 1} / {shots.length}
              </span>
            ) : null}
          </figcaption>
        ) : null}
      </figure>

      {many ? (
        <button type="button" className="lightbox-btn lightbox-next" onClick={() => step(1)} aria-label="Next image">
          <ChevronRight size={26} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  )
}
