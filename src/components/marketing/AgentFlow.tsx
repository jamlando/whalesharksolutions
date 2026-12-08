'use client'

import React, { useEffect, useRef, useState } from 'react'

const tools = [
  { label: 'Teams', icon: 'chat' },
  { label: 'SharePoint', icon: 'doc' },
  { label: 'Outlook', icon: 'mail' },
  { label: 'CRM', icon: 'people' },
] as const

const tags = ['Reads your docs', 'Follows your rules', 'Takes action']

const work = ['Answers questions', 'Drafts replies', 'Routes approvals', 'Updates records']

function Glyph({ name }: { name: (typeof tools)[number]['icon'] }) {
  const common = {
    viewBox: '0 0 24 24',
    className: 'h-4 w-4',
    fill: 'none',
    stroke: '#02B3CE',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  if (name === 'chat') {
    return (
      <svg {...common}>
        <path d="M5 6.5h14v8.5H9.2L5 18.2V6.5z" />
      </svg>
    )
  }
  if (name === 'doc') {
    return (
      <svg {...common}>
        <path d="M7 3.5h6.5L18 8v12.5H7V3.5z" />
        <path d="M13.5 3.5V8H18" />
      </svg>
    )
  }
  if (name === 'mail') {
    return (
      <svg {...common}>
        <path d="M4.5 7.5h15v9h-15v-9z" />
        <path d="M4.5 7.5l7.5 5.5 7.5-5.5" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <circle cx="9" cy="9" r="2.2" />
      <circle cx="16" cy="10" r="1.8" />
      <path d="M5.2 17.5c.7-2 2.4-3 4.3-3s3.6 1 4.3 3" />
      <path d="M14.2 14.6c1.3-.3 2.6.1 3.4 1.4" />
    </svg>
  )
}

function FlowLink({ delay }: { delay?: string }) {
  return (
    <div className="flow-link" aria-hidden="true">
      <span className={`flow-pulse${delay ? ` ${delay}` : ''}`} />
    </div>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M5.5 12.5l4 4 9-9.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function AgentFlow() {
  const ref = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setLive(true)
        observer.disconnect()
      },
      { threshold: 0.25 },
    )
    observer.observe(el)

    const onMotion = () => {
      if (motion.matches) setLive(false)
    }
    motion.addEventListener('change', onMotion)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', onMotion)
    }
  }, [])

  return (
    <div
      ref={ref}
      data-flow-state={live ? 'live' : 'static'}
      className={`mt-4 rounded-3xl border border-[#02B3CE]/45 bg-[#002D40] px-3 py-3 sm:px-4 sm:py-4 ${live ? 'is-live' : ''}`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F99F81]">How an agent fits in</p>
      <div className="mt-3 flex flex-col items-stretch lg:flex-row lg:items-center lg:gap-1.5">
        <div className="min-w-0 lg:flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#02B3CE]">Your tools</p>
          <ul className="mt-1.5 grid grid-cols-2 gap-1.5 lg:grid-cols-1">
            {tools.map((tool) => (
              <li
                key={tool.label}
                className="flex items-center gap-2 rounded-xl border border-[#02B3CE]/35 bg-[#013044] px-2 py-1.5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#002D40]">
                  <Glyph name={tool.icon} />
                </span>
                <span className="text-sm font-medium leading-tight text-white">{tool.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <FlowLink />

        <div className="flex flex-col items-center rounded-2xl border border-[#F99F81]/80 bg-[#013044] px-3 py-3 text-center lg:w-56 lg:shrink-0">
          <span className="shark-glyph h-8 w-14" aria-hidden="true" />
          <p className="mt-1 text-sm font-semibold text-white">Your AI agent</p>
          <ul className="mt-2 flex flex-wrap justify-center gap-1">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full bg-[#02B3CE] px-2 py-0.5 text-[11px] font-semibold leading-tight text-[#002D40]">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <FlowLink delay="flow-d1" />

        <div className="min-w-0 lg:flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#02B3CE]">Work done</p>
          <ul className="mt-1.5 grid grid-cols-2 gap-1.5 lg:grid-cols-1">
            {work.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-xl border border-[#02B3CE]/35 bg-[#013044] px-2.5 py-1.5"
              >
                <span aria-hidden="true" className="inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-[#F99F81]" />
                <span className="text-sm font-medium leading-tight text-white">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <FlowLink delay="flow-d2" />

        <div className="flex items-center justify-center gap-2 rounded-2xl border border-[#F99F81]/55 bg-[#013044] px-3 py-2.5 lg:w-36 lg:shrink-0 lg:flex-col lg:py-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F99F81] text-[#002D40]">
            <Check />
          </span>
          <p className="text-sm font-semibold leading-tight text-white lg:text-center">Your team approves</p>
        </div>
      </div>
    </div>
  )
}
