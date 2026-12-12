import React from 'react'
import Image from 'next/image'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'
import AgentFlow from '@/components/marketing/AgentFlow'
import Reveal, { RevealList } from '@/components/marketing/Reveal'
import ParticleShark from '@/components/marketing/shark/ParticleShark'
import { AUDIT_EMAIL } from '@/lib/audit-mailto'

const tools = [
  {
    title: 'Microsoft 365',
    body: 'Copilot Studio agents in Teams and SharePoint that answer from your own documents, plus Power Automate flows that handle the handoffs.',
    lead: true,
  },
  {
    title: 'Claude',
    body: 'Reads, summarizes, and drafts with your rules built in.',
    lead: false,
  },
  {
    title: 'Grok Bot',
    body: 'Handles email, scheduling, and research for owners and teams.',
    lead: false,
  },
]

const steps = [
  {
    n: '1',
    title: 'Free workflow audit',
    body: 'A 30-minute call to find the busywork worth automating.',
  },
  {
    n: '2',
    title: 'One-agent pilot',
    body: 'One agent, built and live in about 30 days. Priced per project.',
  },
  {
    n: '3',
    title: 'Run and improve',
    body: 'We host it, watch it, and make it better as you grow.',
  },
]

const recentWork = [
  'Production AI agent grounded in company SharePoint content',
  'Live in Teams, SharePoint, and Microsoft 365 Copilot',
  'Salesforce, Power Platform, and Azure integrations',
]

const primaryButtonClass =
  'cta-glow inline-flex h-12 items-center justify-center rounded-[10px] bg-[#02B3CE] px-5 text-base font-semibold text-[#002D40] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#02A3BA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F99F81] active:scale-[0.98]'

export default function HomePage() {
  return (
    <div className="bg-[#002D40] text-white">
      <section className="relative min-h-[100svh] overflow-hidden px-6 pb-10 pt-24 md:px-8 md:pt-28">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute right-[-4%] top-[56%] z-0 select-none text-[28vw] font-semibold uppercase leading-[0.84] tracking-[-0.05em] text-white/[0.07] md:top-[20%] md:text-[11vw]"
        >
          Whale
          <br />
          Shark
        </p>
        <ParticleShark />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
          <div className="glass-panel glass-pop absolute bottom-[46%] left-3 w-[44%] md:bottom-auto md:left-auto md:right-[12%] md:top-[26%] md:w-52" style={{ animationDelay: '0.35s' }}>
            <p className="text-sm font-medium text-white">Request triaged</p>
          </div>
          <div className="glass-panel glass-pop absolute bottom-1 right-3 w-[48%] md:bottom-auto md:left-[52%] md:right-auto md:top-[66%] md:w-56" style={{ animationDelay: '0.6s' }}>
            <p className="text-sm font-medium text-white">Routed to human review</p>
          </div>
          <div className="glass-panel glass-pop absolute bottom-auto right-[5%] top-[64%] hidden w-44 md:block" style={{ animationDelay: '0.85s' }}>
            <svg viewBox="0 0 96 28" className="h-7 w-full" fill="none" aria-hidden="true">
              <path d="M1 22 L16 18 L28 20 L42 11 L54 14 L70 6 L84 9 L95 3" stroke="#02B3CE" strokeWidth="1.6" />
              <circle cx="95" cy="3" r="2.2" fill="#F99F81" />
            </svg>
            <p className="mt-1 text-xs font-medium text-white/85">Hours saved</p>
            <p className="text-[10px] uppercase tracking-[0.14em] text-white/45">Example</p>
          </div>
        </div>
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-start text-left">
          <p className="text-sm font-medium text-[#D5E6EC]">Gentle Giants of Software Solutions</p>

          <h1 className="mt-4 text-[1.7rem] font-medium leading-[1.05] text-white sm:text-4xl md:text-5xl md:tracking-[-0.02em] lg:text-6xl">
            AI agents that take
            <br />
            busywork off your team
          </h1>

          <p className="mt-5 max-w-xl text-lg font-normal leading-7 text-[#D5E6EC]">
            Built for teams in Microsoft 365 first, then Claude, then Grok Bot
          </p>

          <div className="mt-8 flex w-full max-w-md flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:items-center">
            <a href="#contact" className={primaryButtonClass}>
              Book a free audit
            </a>
            <a
              href="#how-to-start"
              className="inline-flex h-12 items-center justify-center px-3 text-base font-medium text-white underline decoration-white/40 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#02B3CE]"
            >
              See how it works
            </a>
          </div>
        </div>
      </section>

      <section id="what-we-build" className="relative scroll-mt-20 bg-[#002D40] px-6 pb-16 pt-8 md:px-8">
        <div className="relative mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-3xl font-medium tracking-tight text-white md:text-4xl">
              Agents that work inside your tools
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-4">
            {tools.filter((tool) => tool.lead).map((tool) => (
              <Reveal key={tool.title} delay={80}>
                <article className="rounded-2xl bg-[#02B3CE] p-6 text-[#002D40]">
                  <h3 className="text-2xl font-medium md:text-3xl">{tool.title}</h3>
                  <p className="mt-3 max-w-3xl text-base leading-6 md:text-lg md:leading-7">{tool.body}</p>
                </article>
              </Reveal>
            ))}
            <div className="grid gap-4 md:grid-cols-2">
              {tools.filter((tool) => !tool.lead).map((tool, index) => (
                <Reveal key={tool.title} delay={140 + index * 90}>
                  <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                    <h3 className="text-lg font-medium text-white">{tool.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#D5E6EC] sm:text-base">{tool.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="example" className="relative scroll-mt-20 bg-[#002D40] px-6 py-16 md:px-8">
        <div className="relative mx-auto max-w-5xl">
          <Reveal>
            <p className="text-sm font-medium text-[#9BB8C4]">Example</p>
            <h2 className="mt-2 max-w-3xl text-3xl font-medium tracking-tight text-white md:text-4xl">
              A dental office rescheduling agent
            </h2>
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Reveal delay={80}>
              <article className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <h3 className="text-sm font-medium text-[#9BB8C4]">Before</h3>
                <p className="mt-3 text-base leading-6 text-white">
                  The front desk spends hours calling patients to fill last-minute cancellations.
                </p>
              </article>
            </Reveal>
            <Reveal delay={160}>
              <article className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <h3 className="text-sm font-medium text-[#02B3CE]">After</h3>
                <p className="mt-3 text-base leading-6 text-white">
                  The agent texts the waitlist, books the open slot, and updates the calendar. Staff just approves.
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <AgentFlow />
          </Reveal>
        </div>
      </section>

      <section id="how-to-start" className="relative scroll-mt-20 bg-[#002D40] px-6 py-16 md:px-8">
        <div className="relative mx-auto max-w-5xl">
          <h2 className="sr-only">How to start</h2>
          <RevealList className="grid gap-8 md:grid-cols-3 md:gap-6">
            {steps.map((step) => (
              <li key={step.n} className="border-t border-white/10 pt-4">
                <p className="text-2xl font-medium tabular-nums text-white">{step.n}</p>
                <h3 className="mt-2 text-lg font-medium text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#D5E6EC] sm:text-base">{step.body}</p>
              </li>
            ))}
          </RevealList>
        </div>
      </section>

      <section id="founder" className="scroll-mt-20 bg-[#002D40] px-6 py-16 md:px-8">
        <Reveal className="mx-auto flex max-w-5xl flex-col items-start gap-8 md:flex-row md:gap-12">
          <div className="flex shrink-0 flex-col items-start">
            <Image
              src="/images/taylor-larson.webp"
              alt="Taylor Larson, founder of Whale Shark Solutions"
              width={404}
              height={404}
              loading="eager"
              className="h-40 w-40 rounded-full object-cover ring-1 ring-white/20 md:h-52 md:w-52"
            />
            <Image
              src="/images/wSharkWhiteTransparentv1.svg"
              alt="Whale Shark Solutions"
              width={356}
              height={182}
              unoptimized
              loading="eager"
              className="mt-4 h-auto w-36 md:mt-5 md:w-48"
            />
          </div>
          <div className="w-full text-left">
            <h2 className="text-3xl font-medium tracking-tight text-white md:text-4xl">Meet the founder</h2>
            <p className="mt-4 text-base font-medium leading-6 text-white">
              Claude Certified Associate, Foundations
            </p>
            <p className="mt-1 text-sm leading-5 text-[#9BB8C4]">Anthropic, 2026</p>
            <div className="mt-4 space-y-4 text-base leading-7 text-[#D5E6EC]">
              <p>I build AI agents that do real work inside the tools your team already uses.</p>
              <p>
                This year I led delivery of a production Microsoft 365 AI agent used across international offices.
                It&apos;s live in SharePoint, Teams and Copilot, and connects to Salesforce and a custom intranet. I
                also build Claude automations and agents for everyday workflows, and I&apos;m a Claude Certified
                Associate.
              </p>
              <p>
                Before that, I spent 11 years at WorkMarket (acquired by ADP) as a member of the founding product team.
                I led the Find, Verify, Manage, Pay, Rate flow that made WorkMarket successful.
              </p>
              <p>Now I help small teams find the workflows worth automating, then build the agents to run them.</p>
            </div>
            <div className="mt-6 text-left">
              <p className="text-sm font-medium text-[#9BB8C4]">Recent work</p>
              <ul className="mt-2 space-y-2 text-sm leading-5 text-[#D5E6EC]">
                {recentWork.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#9BB8C4]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="websites" className="scroll-mt-20 bg-[#002D40] px-6 md:px-8">
        <Reveal className="mx-auto max-w-5xl rounded-2xl border border-white/10 px-6 py-4 md:flex md:items-baseline md:gap-4">
          <h2 className="text-lg font-medium text-white">We also build websites</h2>
          <p className="mt-1 text-sm leading-6 text-[#D5E6EC] md:mt-0">
            Design, build, hosting, and updates for small businesses.
          </p>
        </Reveal>
      </section>

      <section id="contact" className="relative scroll-mt-20 bg-[#002D40] px-6 py-16 md:px-8">
        <Reveal className="relative mx-auto grid max-w-5xl gap-8 md:grid-cols-2 md:items-start md:gap-12">
          <div>
            <h2 className="text-3xl font-medium tracking-tight text-white md:text-4xl">Book a free audit</h2>
            <p className="mt-3 max-w-md text-base leading-7 text-[#D5E6EC]">
              Tell us the busywork that bugs you most. We&apos;ll reply within one business day.
            </p>
            <p className="mt-3 text-base text-[#D5E6EC]">
              Or email{' '}
              <a
                href={`mailto:${AUDIT_EMAIL}`}
                className="font-medium text-[#02B3CE] underline decoration-[#02B3CE] underline-offset-4"
              >
                {AUDIT_EMAIL}
              </a>
            </p>
          </div>
          <ContactForm />
        </Reveal>
      </section>
      <Footer />
    </div>
  )
}
