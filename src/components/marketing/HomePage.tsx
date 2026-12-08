import React from 'react'
import Image from 'next/image'
import ContactForm from '@/components/ContactForm'
import OceanLife from '@/components/marketing/OceanLife'
import { AUDIT_EMAIL } from '@/lib/audit-mailto'

const tools = [
  {
    title: 'Microsoft 365',
    body: 'Copilot Studio agents in Teams and SharePoint that answer from your own documents, plus Power Automate flows that handle the handoffs.',
    lead: true,
  },
  {
    title: 'Claude',
    body: 'Read, summarize, and draft like a sharp assistant, with your rules built in.',
    lead: false,
  },
  {
    title: 'Grok Bot',
    body: 'Personal AI assistants for owners and teams that handle email, scheduling, and research.',
    lead: false,
  },
]

const steps = [
  {
    n: '01',
    title: 'Free workflow audit',
    body: 'A 30-minute call to find the busywork worth automating.',
  },
  {
    n: '02',
    title: 'One-agent pilot',
    body: 'One agent, built and live in about 30 days. Priced per project.',
  },
  {
    n: '03',
    title: 'Run and improve',
    body: 'We host it, watch it, and make it better as you grow.',
  },
]

const recentWork = [
  'Production AI agent grounded in company SharePoint content',
  'Live in Teams, SharePoint, and Microsoft 365 Copilot',
  'Salesforce, Power Platform, and Azure integrations',
]

const oceanPhoto = '/images/backgrounds/jeremiah-del-mar-0lgdsiAdg3k-unsplash.jpg'

export default function HomePage() {
  return (
    <div
      id="page-ocean"
      className="relative overflow-x-hidden bg-[linear-gradient(180deg,#02607a_0%,#015066_16%,#014058_34%,#013246_52%,#012838_70%,#002D40_86%,#001c28_100%)] text-white"
    >
      <OceanLife />
      <section className="relative min-h-[800px] overflow-hidden px-5 pb-6 pt-24 sm:min-h-[840px] md:px-8 md:pb-8 md:pt-28 min-[1700px]:min-h-[50vw]">
        <Image
          src={oceanPhoto}
          alt=""
          width={4000}
          height={3000}
          priority
          sizes="100vw"
          quality={75}
          className="pointer-events-none absolute top-0 !h-auto !max-w-none left-[-440px] !w-[1640px] sm:left-[-240px] sm:!w-[1760px] min-[1280px]:left-1/2 min-[1280px]:-translate-x-1/2 min-[1700px]:left-0 min-[1700px]:!w-full min-[1700px]:translate-x-0"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,45,64,0.84)_0%,rgba(0,45,64,0.8)_28%,rgba(0,45,64,0.5)_55%,rgba(0,45,64,0.28)_78%,rgba(0,45,64,0.2)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(ellipse_at_center,rgba(0,45,64,0.5)_0%,rgba(0,45,64,0.16)_58%,transparent_74%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-16 bg-[linear-gradient(180deg,transparent_0%,rgba(1,48,68,0.45)_42%,#013044_100%)]"
        />
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
          <Image
            src="/images/wSharkWhiteTransparentv1.svg"
            alt="Whale Shark Solutions"
            width={356}
            height={182}
            unoptimized
            loading="eager"
            className="h-16 w-auto sm:h-20"
          />
          <p className="mt-3 text-sm font-medium tracking-wide text-[#D5E6EC]">
            Gentle Giants of Software Solutions
          </p>

          <h1 className="mt-8 flex max-w-4xl flex-col items-center">
            <span className="flex items-center justify-center gap-2.5 text-[1.7rem] font-semibold leading-none text-[#02B3CE] sm:gap-3 sm:text-4xl md:text-5xl lg:text-6xl">
              <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rotate-45 bg-[#02B3CE] sm:h-3.5 sm:w-3.5" />
              AI agents that take
            </span>
            <span className="mt-4 w-fit max-w-full text-balance rounded-[2rem] border-2 border-[#02B3CE] px-4 py-3 text-[1.65rem] font-semibold leading-tight text-white sm:rounded-full sm:px-8 sm:text-4xl lg:px-10 lg:text-6xl">
              busywork off your team.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D5E6EC] sm:text-lg">
            Custom AI agents for teams on Microsoft 365, built in the tools you already use.
          </p>

          <div className="mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#02B3CE] px-6 py-3.5 text-base font-semibold text-[#002D40] transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F99F81]"
            >
              Book a free audit
            </a>
            <a
              href="#how-to-start"
              className="inline-flex items-center justify-center px-3 py-2 text-base font-semibold text-white underline decoration-[#02B3CE] decoration-2 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#02B3CE]"
            >
              See how it works
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <li>
              <span className="inline-flex rounded-full bg-[#02B3CE] px-4 py-1.5 text-sm font-semibold text-[#002D40]">
                Scheduling
              </span>
            </li>
            <li>
              <span className="inline-flex rounded-full border border-[#02B3CE] px-4 py-1.5 text-sm font-semibold text-white">
                Follow-ups
              </span>
            </li>
            <li>
              <span className="inline-flex rounded-full border border-[#02B3CE] px-4 py-1.5 text-sm font-semibold text-white">
                Paperwork
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section id="what-we-build" className="relative scroll-mt-20 bg-[linear-gradient(180deg,#013044_0%,#013044_18%,rgba(1,48,68,0)_48%)] px-5 pb-14 pt-6 md:px-8 md:pb-16 md:pt-8">
        <div className="relative mx-auto max-w-5xl">
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Agents that work inside your tools.
          </h2>
          <div className="mt-6 grid gap-4">
            {tools.filter((tool) => tool.lead).map((tool) => (
              <article key={tool.title} data-swim className="cursor-pointer rounded-3xl bg-[#02B3CE] p-6 text-[#002D40] sm:p-8">
                <h3 className="flex items-center gap-2.5 text-2xl font-semibold md:text-3xl">
                  <span aria-hidden="true" className="inline-block h-3 w-3 rotate-45 bg-[#002D40]" />
                  {tool.title}
                </h3>
                <p className="mt-3 max-w-3xl text-base leading-relaxed md:text-lg">{tool.body}</p>
              </article>
            ))}
            <div className="grid gap-4 md:grid-cols-2">
              {tools.filter((tool) => !tool.lead).map((tool) => (
                <article key={tool.title} data-swim className="cursor-pointer rounded-3xl border border-[#02B3CE]/40 bg-[#002D40]/90 p-5 sm:p-6">
                  <h3 className="flex items-center gap-2 text-lg font-semibold text-[#02B3CE]">
                    <span aria-hidden="true" className="inline-block h-2 w-2 rotate-45 bg-[#F99F81]" />
                    {tool.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#D5E6EC] sm:text-base">{tool.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="example" className="relative scroll-mt-20 px-5 py-14 md:px-8 md:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#008EB0]/10 to-[#002D40]/25"
        />
        <div className="relative mx-auto max-w-5xl">
          <p className="inline-flex rounded-full border border-[#F99F81] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F99F81]">
            Example
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Example: a dental office rescheduling agent
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article data-swim className="cursor-pointer rounded-3xl border border-[#02B3CE]/40 bg-[#002D40]/90 p-5 sm:p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#F99F81]">Before</h3>
              <p className="mt-3 text-base leading-relaxed text-white">
                The front desk spends hours calling patients to fill last-minute cancellations.
              </p>
            </article>
            <article data-swim className="cursor-pointer rounded-3xl bg-[#02B3CE] p-5 text-[#002D40] sm:p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">After</h3>
              <p className="mt-3 text-base font-medium leading-relaxed">
                The agent texts the waitlist, books the open slot, and updates the calendar. Staff just approves.
              </p>
            </article>
          </div>

          {/* Replace this panel with the walkthrough embed when the video is ready. */}
          <div
            data-demo-embed="rescheduling-agent"
            className="mt-4 flex min-h-36 flex-col justify-center rounded-3xl border border-dashed border-[#02B3CE]/70 bg-[#02B3CE]/10 px-5 py-6 sm:px-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#02B3CE]">Demo</p>
            <p className="mt-2 text-lg font-semibold text-white">Walkthrough coming soon.</p>
          </div>
        </div>
      </section>

      <section id="how-to-start" className="relative scroll-mt-20 px-5 py-14 md:px-8 md:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#008EB0]/30 via-[#008EB0]/12 to-transparent"
        />
        <div className="relative mx-auto max-w-5xl">
          <h2 className="sr-only">How to start</h2>
          <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
            {steps.map((step) => (
              <li key={step.n} data-swim className="cursor-pointer border-t-2 border-[#02B3CE] pt-4">
                <p className="text-3xl font-semibold text-[#02B3CE]">{step.n}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D5E6EC] sm:text-base">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="founder" className="scroll-mt-20 px-5 py-14 md:px-8 md:py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 md:flex-row md:items-start md:gap-12">
          <Image
            src="/images/taylor-larson.webp"
            alt="Taylor Larson, founder of Whale Shark Solutions"
            width={404}
            height={404}
            loading="eager"
            className="h-40 w-40 shrink-0 rounded-full object-cover ring-4 ring-[#02B3CE] md:h-52 md:w-52"
          />
          <div className="w-full text-left">
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">Meet the founder</h2>
            <div className="mx-auto mt-4 flex w-full max-w-xl items-center gap-4 rounded-2xl bg-[#02B3CE] px-4 py-4 text-left text-[#002D40] md:mx-0 md:max-w-none">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#002D40] text-[#F99F81]"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="8.25" />
                  <path d="M8.2 12.3l2.4 2.4 5.2-5.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <p className="text-base font-semibold leading-snug sm:text-lg">
                Claude Certified Associate, Foundations.
                <span className="mt-0.5 block text-sm font-medium sm:text-base">Anthropic, 2026.</span>
              </p>
            </div>
            <p className="mt-4 text-base leading-relaxed text-[#D5E6EC]">
              Taylor Larson spent 9 years at WorkMarket, an ADP company, as a member of the founding product team,
              leading the Find, Verify, Manage, Pay, Rate flow that made WorkMarket successful. This past year he led
              delivery of an enterprise intranet and a production AI agent on Microsoft 365, live in SharePoint, Teams,
              and Copilot for employees across international offices.
            </p>
            <div className="mt-4 text-left">
              <p className="text-sm font-semibold text-[#02B3CE]">Recent work</p>
              <ul className="mt-2 space-y-1 text-sm leading-snug text-[#D5E6EC]">
                {recentWork.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-[#F99F81]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="websites" className="scroll-mt-20 px-5 py-6 md:px-8">
        <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 px-5 py-4 md:flex md:items-baseline md:gap-4 md:py-5">
          <h2 className="text-lg font-semibold text-white">We also build websites.</h2>
          <p className="mt-1 text-sm leading-relaxed text-[#D5E6EC] md:mt-0">
            Design, build, hosting, and updates for small businesses.
          </p>
        </div>
      </section>

      <section id="contact" className="relative scroll-mt-20 overflow-hidden px-5 py-14 md:px-8 md:py-16">
        <Image
          src={oceanPhoto}
          alt=""
          fill
          sizes="100vw"
          quality={60}
          loading="eager"
          className="object-cover object-[36%_40%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#002D40]/90 via-[#002D40]/72 to-[#002D40]/84 md:bg-gradient-to-r md:from-[#002D40]/92 md:via-[#002D40]/70 md:to-[#002D40]/82"
        />
        <div className="relative mx-auto grid max-w-5xl gap-6 md:grid-cols-2 md:items-start md:gap-10">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">Book a free audit</h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-[#D5E6EC]">
              Tell us the busywork that bugs you most. We&apos;ll reply within one business day.
            </p>
            <p className="mt-3 text-base text-[#D5E6EC]">
              Or email{' '}
              <a
                href={`mailto:${AUDIT_EMAIL}`}
                className="font-semibold text-[#02B3CE] underline decoration-[#02B3CE] underline-offset-4"
              >
                {AUDIT_EMAIL}
              </a>
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  )
}
