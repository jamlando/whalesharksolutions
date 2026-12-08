'use client'

import React, { useEffect, useRef, useState } from 'react'

type Phase = 'idle' | 'user-typing' | 'user' | 'agent-typing' | 'agent' | 'done'

const sequence: [number, Phase][] = [
  [700, 'user'],
  [1400, 'agent-typing'],
  [2200, 'agent'],
  [3100, 'done'],
]

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1 rounded-2xl bg-[#014058] px-3 py-2.5" aria-hidden="true">
      <span className="example-dot" />
      <span className="example-dot [animation-delay:150ms]" />
      <span className="example-dot [animation-delay:300ms]" />
    </span>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M5.5 12.5l4 4 9-9.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function AgentExample() {
  const ref = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>('idle')

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timers: number[] = []
    let played = false

    const clear = () => {
      timers.forEach((id) => window.clearTimeout(id))
      timers = []
    }

    const finish = () => {
      clear()
      setPhase('done')
    }

    const play = () => {
      clear()
      setPhase('user-typing')
      timers = sequence.map(([delay, next]) => window.setTimeout(() => setPhase(next), delay))
    }

    if (motion.matches) finish()

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (motion.matches) {
          finish()
          return
        }
        if (entry.isIntersecting && !played) {
          played = true
          play()
        } else if (!entry.isIntersecting) {
          played = false
          clear()
          setPhase('idle')
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(el)

    const onMotion = () => {
      if (motion.matches) finish()
    }
    motion.addEventListener('change', onMotion)

    return () => {
      clear()
      observer.disconnect()
      motion.removeEventListener('change', onMotion)
    }
  }, [])

  const showUser = phase === 'user' || phase === 'agent-typing' || phase === 'agent' || phase === 'done'
  const showAgent = phase === 'agent' || phase === 'done'
  const showFlow = phase === 'done'

  return (
    <div
      ref={ref}
      data-example-state={phase}
      className="mt-4 rounded-3xl border border-[#02B3CE]/45 bg-[#002D40] px-4 py-4 sm:px-5 sm:py-5"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F99F81]">Example</p>
      <div className="mt-3 rounded-2xl bg-[#001c28] px-3 py-3 sm:px-4 sm:py-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rotate-45 bg-[#02B3CE]" />
          <p className="text-sm font-semibold text-white">Teams</p>
        </div>

        <div className="mt-3 space-y-3" aria-live="polite">
          {phase === 'user-typing' ? <TypingDots /> : null}

          {showUser ? (
            <div className="example-pop max-w-lg">
              <p className="text-xs font-semibold text-[#02B3CE]">Employee</p>
              <p className="mt-1 rounded-2xl rounded-tl-md bg-[#014058] px-3 py-2 text-sm leading-relaxed text-white">
                What&apos;s our PTO carryover policy?
              </p>
            </div>
          ) : null}

          {phase === 'agent-typing' ? <TypingDots /> : null}

          {showAgent ? (
            <div className="example-pop max-w-lg">
              <p className="text-xs font-semibold text-[#02B3CE]">Agent</p>
              <div className="mt-1 rounded-2xl rounded-tl-md bg-[#02B3CE] px-3 py-2 text-sm leading-relaxed text-[#002D40]">
                <p>
                  Unused PTO carries into the next year, up to the limit in the handbook. Hours past that limit are
                  paid out.
                </p>
                <p className="mt-2 inline-flex rounded-full bg-[#002D40] px-2.5 py-1 text-xs font-semibold text-white">
                  Source: HR Handbook.pdf (SharePoint)
                </p>
              </div>
            </div>
          ) : null}

          {showFlow ? (
            <div className="example-pop flex items-center gap-3 rounded-2xl border border-[#F99F81]/50 bg-[#013044] px-3 py-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F99F81] text-[#002D40]">
                <Check />
              </span>
              <p className="text-sm leading-snug text-white">
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#02B3CE]">
                  Power Automate
                </span>
                Request routed to manager for approval
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
