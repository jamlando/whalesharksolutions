'use client'

import React, { useEffect, useState } from 'react'

type Spot = { x: number; y: number; faceRight: boolean; z: number }

function sheetLayer(target: Element) {
  const sheet = target.closest('[data-sheet]')
  const value = Number(sheet instanceof HTMLElement ? sheet.dataset.sheet : 10)
  return Number.isFinite(value) ? value + 1 : 11
}

export default function OceanLife() {
  const [spot, setSpot] = useState<Spot | null>(null)

  useEffect(() => {
    const root = document.getElementById('page-ocean')
    if (!root) return

    const measure = (target: Element, animateFrom?: Spot | null): Spot => {
      const rootRect = root.getBoundingClientRect()
      const rect = target.getBoundingClientRect()
      const x = rect.right - rootRect.left - 88
      const y = rect.top - rootRect.top - 18
      return {
        x,
        y,
        faceRight: animateFrom ? x >= animateFrom.x : true,
        z: sheetLayer(target),
      }
    }

    const first = root.querySelector('[data-swim]')
    if (first) setSpot(measure(first))

    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest('[data-swim]')
      if (!target || !root.contains(target)) return
      setSpot((current) => measure(target, current))
    }

    root.addEventListener('click', onClick)
    return () => root.removeEventListener('click', onClick)
  }, [])

  return (
    <span
      aria-hidden="true"
      className={`shark-glyph pointer-events-none absolute motion-safe:transition-[left,top,transform] motion-safe:duration-[1200ms] motion-safe:ease-in-out h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20 ${
        spot?.faceRight ? '-scale-x-100' : 'scale-x-100'
      }`}
      style={{
        left: spot ? spot.x : -120,
        top: spot ? spot.y : 320,
        zIndex: spot ? spot.z : 11,
        opacity: spot ? 1 : 0,
        filter: 'drop-shadow(0 2px 3px rgba(0, 20, 32, 0.45))',
      }}
    />
  )
}
