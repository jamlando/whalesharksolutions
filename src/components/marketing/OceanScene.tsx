'use client'

import React, { useEffect, useRef } from 'react'

const fish = [
  { place: 'left-[64%] top-[78vh] w-10 md:left-[58%] md:top-[54vh] md:w-14', duration: '26s', delay: '-6s', opacity: 0.38, flip: true, depth: '0.045', optional: false },
  { place: 'left-[82%] top-[86vh] w-7 md:left-[82%] md:top-[60vh] md:w-9', duration: '22s', delay: '-12s', opacity: 0.28, flip: true, depth: '0.07', optional: false },
  { place: 'right-[8%] top-[112vh] w-12 md:right-[6%] md:top-[92vh]', duration: '34s', delay: '-18s', opacity: 0.28, flip: true, depth: '0.05', optional: false },
  { place: 'left-[6%] top-[148vh] w-10', duration: '28s', delay: '-9s', opacity: 0.24, flip: false, depth: '0.06', optional: true },
  { place: 'right-[9%] top-[188vh] w-14', duration: '36s', delay: '-15s', opacity: 0.22, flip: true, depth: '0.04', optional: true },
  { place: 'left-[10%] top-[228vh] w-8', duration: '24s', delay: '-4s', opacity: 0.2, flip: false, depth: '0.08', optional: true },
]

const bubbles = [
  { place: 'left-[70%] top-[68vh] md:left-[78%] md:top-[18vh]', size: 'h-2 w-2', duration: '14s', delay: '-2s', optional: false },
  { place: 'left-[84%] top-[76vh] md:left-[88%] md:top-[30vh]', size: 'h-3 w-3', duration: '18s', delay: '-8s', optional: false },
  { place: 'left-[62%] top-[88vh] md:left-[68%] md:top-[52vh]', size: 'h-1.5 w-1.5', duration: '12s', delay: '-5s', optional: false },
  { place: 'right-[8%] top-[128vh]', size: 'h-2 w-2', duration: '16s', delay: '-11s', optional: true },
  { place: 'left-[8%] top-[168vh]', size: 'h-1.5 w-1.5', duration: '15s', delay: '-7s', optional: true },
  { place: 'right-[14%] top-[206vh]', size: 'h-2.5 w-2.5', duration: '19s', delay: '-3s', optional: true },
]

const motes = [
  { place: 'left-[66%] top-[64vh] md:left-[72%] md:top-[20vh]', optional: false },
  { place: 'left-[86%] top-[78vh] md:left-[90%] md:top-[40vh]', optional: false },
  { place: 'right-[12%] top-[104vh]', optional: false },
  { place: 'left-[16%] top-[136vh]', optional: true },
  { place: 'right-[18%] top-[172vh]', optional: true },
  { place: 'left-[22%] top-[214vh]', optional: true },
]

function WhaleShark() {
  return (
    <svg viewBox="0 0 900 340" className="h-auto w-full" aria-hidden="true">
      <defs>
        <pattern id="whale-spots" width="32" height="28" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="8" r="2.8" fill="#e7f6fb" />
          <circle cx="21" cy="18" r="1.8" fill="#d5f1f8" />
          <circle cx="13" cy="24" r="1.15" fill="#f4fcfe" />
        </pattern>
        <clipPath id="whale-body">
          <path d="M52 164C38 132 62 104 112 96 190 84 300 90 420 102 560 116 680 132 760 150 790 158 804 166 790 174 770 184 720 200 640 212 520 228 380 232 260 220 160 208 90 192 60 176 46 168 48 164 52 164Z" />
        </clipPath>
      </defs>
      <path
        fill="#08384c"
        d="M52 164C38 132 62 104 112 96 190 84 300 90 420 102 560 116 680 132 760 150 790 158 804 166 790 174 770 184 720 200 640 212 520 228 380 232 260 220 160 208 90 192 60 176 46 168 48 164 52 164Z"
      />
      <path
        fill="#0e5168"
        d="M120 176C180 206 300 222 440 218 560 214 660 198 730 180 700 196 620 214 500 222 360 230 220 220 140 198 110 188 96 180 120 176Z"
        opacity="0.9"
      />
      <g clipPath="url(#whale-body)">
        <rect x="70" y="70" width="700" height="180" fill="url(#whale-spots)" opacity="0.78" />
        <path d="M210 92c10 36 8 78 2 112" stroke="#d7f3fa" strokeWidth="9" opacity="0.32" fill="none" />
        <path d="M252 94c12 34 8 74 2 108" stroke="#d7f3fa" strokeWidth="7" opacity="0.26" fill="none" />
        <path d="M292 98c10 30 6 66 2 96" stroke="#d7f3fa" strokeWidth="5" opacity="0.2" fill="none" />
      </g>
      <path fill="#08384c" d="M214 168c-8 54 36 112 118 116 6-36-10-74-36-102-18-12-58-16-82-14z" />
      <path fill="#08384c" d="M430 104c22-58 86-64 112 2-36 2-78 6-112-2z" />
      <path fill="#08384c" d="M300 206c8 28 36 40 62 34-6-16-18-28-34-34-10-2-20-2-28 0z" />
      <path
        fill="#08384c"
        d="M748 156c62-22 112-62 148-108 2 36-16 58-40 74 28 8 46 32 58 62-48-8-78-4-108 2-14 22-30 42-40 58-8-28-16-52-18-88z"
      />
      <path d="M58 150c-16 16-8 40 22 46" stroke="#b7e4f0" strokeWidth="2.4" opacity="0.55" fill="none" />
      <path d="M148 118c8 18 6 38-2 54M170 116c7 16 5 36-2 50M190 118c6 14 4 30-1 42M208 122c5 12 3 26-1 36" stroke="#8ecbda" strokeWidth="1.7" opacity="0.45" fill="none" />
      <circle cx="108" cy="132" r="7.5" fill="#e9f7fb" />
      <circle cx="106" cy="132" r="3.3" fill="#002D40" />
    </svg>
  )
}

function FishMark({ flip }: { flip: boolean }) {
  return (
    <svg viewBox="0 0 64 28" className={`h-auto w-full ${flip ? '-scale-x-100' : ''}`} aria-hidden="true">
      <path fill="currentColor" d="M8 14c7-7 20-8 34-3 3 1 7 2 9 3-2 1-6 2-9 3-14 5-27 4-34-3z" />
      <path fill="currentColor" d="M46 14l12-7-2 7 2 7-12-7z" />
      <circle cx="18" cy="13.2" r="1.1" fill="#002D40" opacity="0.55" />
    </svg>
  )
}

export default function OceanScene() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const creatures = () => Array.from(root.querySelectorAll<HTMLElement>('[data-creature]'))

    const onScreen = new WeakMap<Element, boolean>()

    const apply = (node: HTMLElement) => {
      const visible = onScreen.get(node) !== false
      node.classList.toggle('is-paused', media.matches || document.hidden || !visible)
    }

    const sync = () => {
      root.classList.toggle('sea-paused', media.matches || document.hidden)
      creatures().forEach(apply)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          onScreen.set(entry.target, entry.isIntersecting)
          apply(entry.target as HTMLElement)
        })
      },
      { rootMargin: '140px 0px' }
    )

    creatures().forEach((node) => observer.observe(node))
    document.addEventListener('visibilitychange', sync)
    media.addEventListener('change', sync)
    sync()

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      media.removeEventListener('change', sync)
    }
  }, [])

  return (
    <div ref={rootRef} className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div data-depth="0.12" className="absolute inset-x-0 top-0">
        <div className="absolute left-1/2 top-0 h-[78vh] w-[140vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(140,226,236,0.34),rgba(2,179,206,0.08)_42%,transparent_70%)]" />
      </div>
      <div data-depth="0.08" className="absolute inset-x-0 top-0 h-[110vh]">
        <div data-creature className="ocean-rays sea-rays" />
      </div>
      <div data-depth="0.05" className="absolute inset-x-0 top-0 h-[90vh]">
        <div data-creature className="ocean-caustics" />
      </div>

      <div data-creature data-depth="0.05" className="sea-shark absolute right-2 top-[70vh] w-[min(82vw,340px)] md:right-[-6%] md:top-[62vh] md:w-[min(48vw,480px)] xl:right-[2%] xl:top-[20vh] xl:w-[min(32vw,480px)]">
        <div className="sea-swim sea-shark-glide">
          <WhaleShark />
        </div>
      </div>

      {fish.map((item) => (
        <div
          key={item.place}
          data-creature
          data-depth={item.depth}
          className={`absolute text-[#c5eef6] ${item.place} ${item.optional ? 'sea-optional' : ''}`}
          style={{ opacity: item.opacity }}
        >
          <div className="sea-swim" style={{ animationDuration: item.duration, animationDelay: item.delay }}>
            <FishMark flip={item.flip} />
          </div>
        </div>
      ))}

      {bubbles.map((item) => (
        <div
          key={item.place}
          data-creature
          data-depth="-0.03"
          className={`absolute ${item.place} ${item.optional ? 'sea-optional' : ''}`}
        >
          <span
            className={`sea-bubble block rounded-full border border-white/35 ${item.size}`}
            style={{ animationDuration: item.duration, animationDelay: item.delay }}
          />
        </div>
      ))}

      {motes.map((item) => (
        <div
          key={item.place}
          data-creature
          data-depth="0.02"
          className={`absolute ${item.place} ${item.optional ? 'sea-optional' : ''}`}
        >
          <span className="sea-mote block h-1 w-1 rounded-full bg-[#d7f4fb]/50" />
        </div>
      ))}
    </div>
  )
}
