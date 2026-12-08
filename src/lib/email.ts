import { Resend } from 'resend';
import fs from 'fs';
import path from 'path';

function getResend() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return null
  return new Resend(apiKey)
}

// Utility function to get base64 encoded logo
function getBase64Logo() {
  try {
    const logoPath = path.join(process.cwd(), 'public', 'images', 'wSharkDarkTransparentv1.svg');
    console.log('Attempting to read logo from:', logoPath);
    
    if (!fs.existsSync(logoPath)) {
      console.error('Logo file does not exist at path:', logoPath);
      return null;
    }

    const logoBuffer = fs.readFileSync(logoPath);
    console.log('Successfully read logo file, size:', logoBuffer.length, 'bytes');
    
    const base64Logo = logoBuffer.toString('base64');
    console.log('Successfully encoded logo to base64, length:', base64Logo.length);
    
    // Log a small sample of the base64 string to verify it's valid
    console.log('Base64 sample (first 50 chars):', base64Logo.substring(0, 50));
    
    const dataUrl = `data:image/svg+xml;base64,${base64Logo}`;
    console.log('Created data URL, length:', dataUrl.length);
    
    return dataUrl;
  } catch (error) {
    console.error('Error in getBase64Logo:', {
      error: error instanceof Error ? {
        name: error.name,
        message: error.message,
        stack: error.stack
      } : error,
      cwd: process.cwd(),
      logoPath: path.join(process.cwd(), 'public', 'images', 'wSharkDarkTransparentv1.svg')
    });
    return null;
  }
}

export async function sendWelcomeEmail(email: string) {
  const resend = getResend()
  if (!resend) {
    console.warn('RESEND_API_KEY is not set. Welcome email will not be sent.');
    return;
  }

  try {
    console.log('Starting welcome email process for:', email);
    const base64Logo = getBase64Logo();
    
    if (!base64Logo) {
      console.warn('Failed to load logo, sending email without logo');
    } else {
      console.log('Successfully loaded logo for email');
    }
    
    const logoHtml = base64Logo 
      ? `<img src="${base64Logo}" alt="Whale Shark Solutions Logo" style="width: 200px; margin: 20px auto; display: block;" />`
      : '';

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        ${logoHtml}
        <h1 style="color: #002D40; text-align: center; margin-top: 20px;">Welcome to Whale Shark Solutions!</h1>
        <p style="color: #333; line-height: 1.6; margin: 20px 0;">
          Thank you for your interest in Whale Shark Solutions. We're excited to have you join our community!
        </p>
        <p style="color: #333; line-height: 1.6; margin: 20px 0;">
          We'll be in touch soon with more information about our services and how we can help your business grow.
        </p>
        <p style="color: #333; line-height: 1.6; margin: 20px 0;">
          Best regards,<br>
          The Whale Shark Solutions Team
        </p>
      </div>
    `;

    console.log('Sending email with HTML length:', emailHtml.length);

    const { data, error } = await resend.emails.send({
      from: 'Taylor at Whale Shark Solutions <taylor@whalesharksolutions.com>',
      to: email,
      subject: 'Welcome to Whale Shark Solutions!',
      html: emailHtml,
    });

    if (error) {
      console.error('Failed to send welcome email:', {
        error: error instanceof Error ? {
          name: error.name,
          message: error.message
        } : error,
        email
      });
      throw new Error('Failed to send welcome email');
    }

    console.log('Welcome email sent successfully:', {
      email,
      emailId: data?.id,
      timestamp: new Date().toISOString(),
    });

    return data;
  } catch (error) {
    console.error('Error sending welcome email:', {
      error: error instanceof Error ? {
        name: error.name,
        message: error.message,
        stack: error.stack
      } : error,
      email
    });
    throw error;
  }
}

export const AUDIT_FROM = 'Taylor at Whale Shark Solutions <taylor@whalesharksolutions.com>'
export const AUDIT_TO = 'taylor@whalesharksolutions.com'

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function formatAuditTime(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(date)
}

export async function sendAuditRequestEmail(input: {
  name: string
  email: string
  note: string
  company?: string
  submittedAt: Date
}) {
  const resend = getResend()
  if (!resend) {
    throw new Error('RESEND_API_KEY is not set')
  }

  const when = formatAuditTime(input.submittedAt)
  const text = [
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    ...(input.company ? [`Company: ${input.company}`] : []),
    `Submitted: ${when}`,
    '',
    'What busywork bugs you most?',
    input.note,
  ].join('\n')

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #002D40;">
      <h1 style="font-size: 20px; margin: 0 0 16px;">New audit request</h1>
      <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(input.name)}</p>
      <p style="margin: 0 0 8px;"><strong>Email:</strong> ${escapeHtml(input.email)}</p>
      ${input.company ? `<p style="margin: 0 0 8px;"><strong>Company:</strong> ${escapeHtml(input.company)}</p>` : ''}
      <p style="margin: 0 0 16px;"><strong>Submitted:</strong> ${escapeHtml(when)}</p>
      <h2 style="font-size: 16px; margin: 0 0 8px;">What busywork bugs you most?</h2>
      <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(input.note)}</p>
    </div>
  `

  const { data, error } = await resend.emails.send({
    from: AUDIT_FROM,
    to: AUDIT_TO,
    replyTo: input.email,
    subject: `New audit request from ${input.name}`,
    html,
    text,
  })

  if (error) {
    const message = error.message || 'Resend rejected the audit email'
    console.error('Failed to send audit request:', { message, name: error.name })
    throw new Error(message)
  }

  console.log('Audit request email sent:', { emailId: data?.id, timestamp: input.submittedAt.toISOString() })
  return data
}
