'use client'

import React, { useEffect, useState } from 'react'

type Spot = { x: number; y: number; faceRight: boolean }

export default function OceanLife() {
  const [spot, setSpot] = useState<Spot | null>(null)

  useEffect(() => {
    const root = document.getElementById('page-ocean')
    if (!root) return

    const place = (target: Element, animateFrom?: Spot | null) => {
      const rootRect = root.getBoundingClientRect()
      const rect = target.getBoundingClientRect()
      const x = rect.right - rootRect.left - 88
      const y = rect.top - rootRect.top - 18
      const faceRight = animateFrom ? x >= animateFrom.x : true
      setSpot({ x, y, faceRight })
    }

    const first = root.querySelector('[data-swim]')
    if (first) place(first)

    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest('[data-swim]')
      if (!target || !root.contains(target)) return
      setSpot((current) => {
        const rootRect = root.getBoundingClientRect()
        const rect = target.getBoundingClientRect()
        const x = rect.right - rootRect.left - 88
        const y = rect.top - rootRect.top - 18
        return { x, y, faceRight: current ? x >= current.x : true }
      })
    }

    root.addEventListener('click', onClick)
    return () => root.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="shark-glyph drift-shark drift-a" />
        <span className="shark-glyph drift-shark drift-b" />
        <span className="shark-glyph drift-shark drift-c" />
      </div>
      <span
        aria-hidden="true"
        className={`shark-glyph pointer-events-none absolute z-30 h-12 w-12 motion-safe:transition-[left,top,transform] motion-safe:duration-[1200ms] motion-safe:ease-in-out sm:h-16 sm:w-16 md:h-20 md:w-20 ${
          spot?.faceRight ? '-scale-x-100' : 'scale-x-100'
        }`}
        style={{
          left: spot ? spot.x : -120,
          top: spot ? spot.y : 320,
          opacity: spot ? 1 : 0,
          filter: 'drop-shadow(0 0 10px rgba(249,159,129,0.85))',
        }}
      />
    </>
  )
}
