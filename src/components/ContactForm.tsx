'use client'

import React, { useState } from 'react'
import { AUDIT_EMAIL } from '@/lib/audit-mailto'
import { trackAuditRequest } from '@/types/gtm'

const inputClass =
  'w-full rounded-[10px] border border-[#002D40]/15 bg-white px-4 py-3 text-base text-[#002D40] outline-none transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus:border-[#02B3CE] focus:ring-2 focus:ring-[#02B3CE]'

const SUCCESS_MESSAGE = "I'll get back to you within one business day."

export default function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [busywork, setBusywork] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string; busywork?: string }>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState('')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: { name?: string; email?: string; busywork?: string } = {}
    if (!name.trim()) nextErrors.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = 'Enter a valid email.'
    if (!busywork.trim()) nextErrors.busywork = 'Tell us the busywork that bugs you most.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle')
      setServerError('')
      return
    }

    setStatus('loading')
    setServerError('')

    const fax = String(new FormData(event.currentTarget).get('fax') || '')

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          note: busywork.trim(),
          fax,
        }),
      })

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null
        setServerError(body?.error || 'We could not send your note just now.')
        setStatus('error')
        return
      }

      trackAuditRequest()
      setStatus('success')
    } catch {
      setServerError('We could not send your note just now.')
      setStatus('error')
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="relative rounded-2xl bg-white p-6 text-[#002D40] shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
      <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="audit-fax">Fax</label>
        <input id="audit-fax" name="fax" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid gap-4">
        <div>
          <label htmlFor="audit-name" className="mb-2 block text-sm font-medium">
            Name
          </label>
          <input
            id="audit-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={200}
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'audit-name-error' : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p id="audit-name-error" className="mt-2 text-sm font-medium text-[#9B1C1C]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="audit-email" className="mb-2 block text-sm font-medium">
            Email
          </label>
          <input
            id="audit-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'audit-email-error' : undefined}
            className={inputClass}
          />
          {errors.email && (
            <p id="audit-email-error" className="mt-2 text-sm font-medium text-[#9B1C1C]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="audit-busywork" className="mb-2 block text-sm font-medium">
            What busywork bugs you most?
          </label>
          <textarea
            id="audit-busywork"
            name="busywork"
            rows={4}
            maxLength={5000}
            value={busywork}
            onChange={(event) => setBusywork(event.target.value)}
            aria-invalid={errors.busywork ? true : undefined}
            aria-describedby={errors.busywork ? 'audit-busywork-error' : undefined}
            className={inputClass}
          />
          {errors.busywork && (
            <p id="audit-busywork-error" className="mt-2 text-sm font-medium text-[#9B1C1C]">
              {errors.busywork}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        aria-busy={status === 'loading'}
        className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-[10px] bg-[#02B3CE] px-5 text-base font-semibold text-[#002D40] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#02A3BA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F99F81] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === 'loading' ? 'Sending...' : 'Book my audit'}
      </button>

      {status === 'success' && (
        <p className="mt-4 text-sm font-medium leading-relaxed text-[#002D40]" role="status">
          {SUCCESS_MESSAGE}
        </p>
      )}

      {status === 'error' && (
        <p className="mt-4 text-sm leading-relaxed text-[#9B1C1C]" role="alert">
          {serverError} Or email{' '}
          <a href={`mailto:${AUDIT_EMAIL}`} className="font-semibold underline underline-offset-2">
            {AUDIT_EMAIL}
          </a>
          .
        </p>
      )}
    </form>
  )
}
