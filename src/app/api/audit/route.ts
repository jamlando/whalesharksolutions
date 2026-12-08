import { NextResponse } from 'next/server'
import { sendAuditRequestEmail } from '@/lib/email'

const NOTE_LIMIT = 5000
const NAME_LIMIT = 200
const EMAIL_LIMIT = 254
const COMPANY_LIMIT = 200
const WINDOW_MS = 15 * 60 * 1000
const MAX_REQUESTS = 5

const hits = new Map<string, number[]>()

function clientIp(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    const ip = forwarded.split(',')[0]?.trim()
    if (ip) return ip
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown'
}

function allowRequest(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((time) => now - time < WINDOW_MS)
  if (recent.length >= MAX_REQUESTS) {
    hits.set(ip, recent)
    return false
  }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 1000) {
    hits.forEach((times, key) => {
      const fresh = times.filter((time) => now - time < WINDOW_MS)
      if (fresh.length === 0) hits.delete(key)
      else hits.set(key, fresh)
    })
  }
  return true
}

function oneLine(value: string) {
  return value.replace(/[\u0000-\u001F\u007F]+/g, ' ').replace(/\s+/g, ' ').trim()
}

function readString(value: unknown) {
  return typeof value === 'string' ? value : ''
}

export async function POST(request: Request) {
  if (!allowRequest(clientIp(request))) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a few minutes and try again.' },
      { status: 429 },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Send the form as JSON.' }, { status: 400 })
  }

  const payload = body && typeof body === 'object' ? (body as Record<string, unknown>) : {}

  if (readString(payload.fax).trim()) {
    return NextResponse.json({ ok: true })
  }

  const name = oneLine(readString(payload.name))
  const email = oneLine(readString(payload.email)).toLowerCase()
  const note = readString(payload.note ?? payload.busywork).trim()
  const company = oneLine(readString(payload.company))

  if (!name) {
    return NextResponse.json({ error: 'Enter your name.' }, { status: 400 })
  }
  if (name.length > NAME_LIMIT) {
    return NextResponse.json({ error: 'Name is too long.' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > EMAIL_LIMIT) {
    return NextResponse.json({ error: 'Enter a valid email.' }, { status: 400 })
  }
  if (!note) {
    return NextResponse.json({ error: 'Tell us the busywork that bugs you most.' }, { status: 400 })
  }
  if (note.length > NOTE_LIMIT) {
    return NextResponse.json({ error: 'Please shorten your note to 5000 characters.' }, { status: 400 })
  }
  if (company.length > COMPANY_LIMIT) {
    return NextResponse.json({ error: 'Company name is too long.' }, { status: 400 })
  }

  try {
    await sendAuditRequestEmail({
      name,
      email,
      note,
      company: company || undefined,
      submittedAt: new Date(),
    })
  } catch (error) {
    console.error('Audit email failed:', error instanceof Error ? error.message : error)
    return NextResponse.json(
      { error: 'We could not send your note just now.' },
      { status: 503 },
    )
  }

  return NextResponse.json({ ok: true })
}
