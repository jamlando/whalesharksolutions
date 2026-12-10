import React from 'react'

const tools = [
  { label: 'Teams', icon: 'chat' },
  { label: 'SharePoint', icon: 'doc' },
  { label: 'Outlook', icon: 'mail' },
  { label: 'CRM', icon: 'people' },
] as const

const work = ['Answers questions', 'Drafts replies', 'Routes approvals', 'Updates records']

function Glyph({ name }: { name: (typeof tools)[number]['icon'] }) {
  const common = {
    viewBox: '0 0 24 24',
    className: 'h-4 w-4',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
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

function FlowLink() {
  return <div className="flow-link" aria-hidden="true" />
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M5.5 12.5l4 4 9-9.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const rowClass =
  'flex items-center gap-2 rounded-lg border border-white/10 bg-[#013044] px-3 py-2'

export default function AgentFlow() {
  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-[#002D40] p-4 sm:p-5">
      <p className="text-xs font-medium text-[#9BB8C4]">How an agent fits in</p>
      <div className="mt-4 flex flex-col items-stretch lg:flex-row lg:items-center lg:gap-2">
        <div className="min-w-0 lg:flex-1">
          <p className="text-xs font-medium text-[#D5E6EC]">Your tools</p>
          <ul className="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-1">
            {tools.map((tool) => (
              <li key={tool.label} className={rowClass}>
                <span className="flex h-4 w-4 shrink-0 items-center justify-center text-[#D5E6EC]">
                  <Glyph name={tool.icon} />
                </span>
                <span className="text-sm font-medium leading-5 text-white">{tool.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <FlowLink />

        <div className="flex flex-col items-center rounded-lg border border-white/10 bg-[#013044] px-4 py-4 text-center lg:w-56 lg:shrink-0">
          <span className="shark-glyph h-8 w-14" aria-hidden="true" />
          <p className="mt-2 text-sm font-medium text-white">Your AI agent</p>
          <p className="mt-2 text-xs leading-5 text-[#D5E6EC]">
            Reads your docs, follows your rules, takes action
          </p>
        </div>

        <FlowLink />

        <div className="min-w-0 lg:flex-1">
          <p className="text-xs font-medium text-[#D5E6EC]">Work done</p>
          <ul className="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-1">
            {work.map((item) => (
              <li key={item} className={rowClass}>
                <span className="text-sm font-medium leading-5 text-white">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <FlowLink />

        <div className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#013044] px-4 py-4 text-[#D5E6EC] lg:w-36 lg:shrink-0 lg:flex-col">
          <Check />
          <p className="text-sm font-medium leading-5 text-white lg:text-center">Your team approves</p>
        </div>
      </div>
    </div>
  )
}
