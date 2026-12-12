'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'

const ParticleField = dynamic(() => import('./ParticleField'), { ssr: false })

function SharkPoster({ hidden }: { hidden: boolean }) {
  return (
    <svg
      viewBox="0 0 640 280"
      className={`absolute inset-0 m-auto h-[78%] w-[88%] transition-opacity duration-700 ${hidden ? 'opacity-0' : 'opacity-80'}`}
      aria-hidden="true"
    >
      <path
        fill="#008EB0"
        d="M78 150c-8-24 16-52 58-62 70-18 160-16 250-4 78 10 140 28 176 42 16 6 24 12 20 18-4 8-16 12-24 14 8 4 16 12 20 20-36 16-96 34-168 44-96 14-186 10-258-8-46-12-70-36-74-64z"
      />
      <path fill="#02B3CE" d="M150 96c22-40 70-48 96-8-30 4-66 8-96 8z" opacity="0.85" />
      <path fill="#008EB0" d="M168 156c-4 36 24 70 64 72 4-22-6-48-20-64-12-8-32-10-44-8z" />
      <path fill="#008EB0" d="M520 140c40-14 78-40 104-72 2 22-8 38-24 50 18 6 30 22 38 42-30-6-50-4-70 0-12 16-22 28-28 40-6-18-14-36-20-60z" />
      <circle cx="118" cy="132" r="5" fill="#d7f4fb" />
    </svg>
  )
}

export default function ParticleShark() {
  const [ready, setReady] = useState(false)

  return (
    <div className="shark-stage pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[44vh] md:inset-y-0 md:left-auto md:right-0 md:h-auto md:w-[56%]" aria-hidden="true">
      <SharkPoster hidden={ready} />
      <ParticleField onReady={() => setReady(true)} />
    </div>
  )
}
