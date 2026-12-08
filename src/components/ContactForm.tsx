'use client'

import React, { useState } from 'react'
import { buildAuditMailto } from '@/lib/audit-mailto'
import { trackAuditRequest } from '@/types/gtm'

const inputClass =
  'w-full rounded-xl border border-[#002D40]/15 bg-white px-4 py-3 text-base text-[#002D40] outline-none transition focus:border-[#02B3CE] focus:ring-2 focus:ring-[#02B3CE]'

export default function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [busywork, setBusywork] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string; busywork?: string }>({})
  const [draftHref, setDraftHref] = useState<string | null>(null)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: { name?: string; email?: string; busywork?: string } = {}
    if (!name.trim()) nextErrors.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = 'Enter a valid email.'
    if (!busywork.trim()) nextErrors.busywork = 'Tell us the busywork that bugs you most.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setDraftHref(null)
      return
    }

    const href = buildAuditMailto(name, email, busywork)
    setDraftHref(href)
    trackAuditRequest()
    window.location.href = href
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-3xl bg-white p-5 text-[#002D40] shadow-xl sm:p-7">
      <div className="grid gap-4">
        <div>
          <label htmlFor="audit-name" className="mb-1.5 block text-sm font-semibold">
            Name
          </label>
          <input
            id="audit-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'audit-name-error' : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p id="audit-name-error" className="mt-1.5 text-sm font-medium text-[#9B1C1C]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="audit-email" className="mb-1.5 block text-sm font-semibold">
            Email
          </label>
          <input
            id="audit-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'audit-email-error' : undefined}
            className={inputClass}
          />
          {errors.email && (
            <p id="audit-email-error" className="mt-1.5 text-sm font-medium text-[#9B1C1C]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="audit-busywork" className="mb-1.5 block text-sm font-semibold">
            What busywork bugs you most?
          </label>
          <textarea
            id="audit-busywork"
            name="busywork"
            rows={4}
            value={busywork}
            onChange={(event) => setBusywork(event.target.value)}
            aria-invalid={errors.busywork ? true : undefined}
            aria-describedby={errors.busywork ? 'audit-busywork-error' : undefined}
            className={inputClass}
          />
          {errors.busywork && (
            <p id="audit-busywork-error" className="mt-1.5 text-sm font-medium text-[#9B1C1C]">
              {errors.busywork}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#02B3CE] px-6 py-3.5 text-base font-semibold text-[#002D40] transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F99F81]"
      >
        Book my audit
      </button>

      {draftHref && (
        <p className="mt-4 text-sm leading-relaxed text-[#002D40]" role="status">
          Your email draft is ready. Send it and we will reply within one business day.{' '}
          <a href={draftHref} data-audit-draft className="font-semibold text-[#008EB0] underline underline-offset-2">
            Open the email draft
          </a>
        </p>
      )}
    </form>
  )
}
