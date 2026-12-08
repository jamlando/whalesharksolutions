export const AUDIT_EMAIL = 'taylor@whalesharksolutions.com'

export function buildAuditMailto(name: string, email: string, busywork: string): string {
  const subject = 'Free workflow audit'
  const body = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    '',
    'What busywork bugs you most?',
    busywork.trim(),
  ].join('\n')

  return `mailto:${AUDIT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
