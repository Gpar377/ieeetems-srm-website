import { crossSite, rateLimited, sheetSafe, str } from './_lib.js'

const TOPICS = new Set(['Sponsorship', 'Collaboration', 'Speaking at an event', 'Press or media', 'Something else'])

/**
 * POST /api/contact
 * Validates a message and forwards it to the same JOIN_WEBHOOK_URL as applications,
 * tagged type: "contact" so the Apps Script files it in a separate Messages tab.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Use POST.' })
  }
  if (crossSite(req)) return res.status(403).json({ error: 'Messages can only be sent from the chapter site.' })
  if (rateLimited(req, 'contact', 5, 10 * 60_000)) {
    return res.status(429).json({ error: 'Too many messages from this connection. Try again in ten minutes.' })
  }

  const b = typeof req.body === 'object' && req.body ? req.body : {}
  if (str(b.company, 100)) return res.status(200).json({ ok: true }) // honeypot

  const msg = {
    name: str(b.name, 80),
    email: str(b.email, 120).toLowerCase(),
    org: str(b.org, 100),
    topic: TOPICS.has(b.topic) ? b.topic : 'Something else',
    message: str(b.message, 1500),
  }
  if (msg.name.length < 2) return res.status(400).json({ error: 'Add your name.' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(msg.email)) return res.status(400).json({ error: 'Add an email address we can reply to.' })
  if (msg.message.length < 10) return res.status(400).json({ error: 'Add a little more to your message so we know how to help.' })

  // Two delivery routes; either is enough. Email (Resend) reaches the board straight away;
  // the Google Sheet keeps a log. If both are set, both run.
  const routes = []
  if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL_TO && process.env.CONTACT_EMAIL_FROM) routes.push(['email', () => sendEmail(msg)])
  if (process.env.JOIN_WEBHOOK_URL) routes.push(['sheet', () => logToSheet(msg)])
  if (routes.length === 0) {
    console.error('contact: no delivery configured (set RESEND_* / CONTACT_EMAIL_* and/or JOIN_WEBHOOK_URL)')
    return res.status(503).json({ error: 'The contact form is off on this deployment. Message us on Instagram instead.' })
  }

  const results = await Promise.allSettled(routes.map(([, run]) => run()))
  results.forEach((r, i) => r.status === 'rejected' && console.error(`contact: ${routes[i][0]} failed`, r.reason))
  if (results.some((r) => r.status === 'fulfilled')) return res.status(200).json({ ok: true })
  return res.status(502).json({ error: 'Your message could not be sent. Try again in a minute, or message us on Instagram.' })
}

const oneLine = (v) => v.replace(/[\r\n]+/g, ' ').trim()
const html = (v) =>
  v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

/** Emails the board through Resend. Replying to the email goes straight to the sender. */
async function sendEmail(msg) {
  const to = process.env.CONTACT_EMAIL_TO.split(',').map((x) => x.trim()).filter(Boolean)
  const rows = [
    ['From', `${msg.name} <${msg.email}>`],
    ['Organisation', msg.org || '-'],
    ['Topic', msg.topic],
  ]
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_EMAIL_FROM,
      to,
      reply_to: msg.email,
      subject: oneLine(`[TEMS site] ${msg.topic}: ${msg.name}${msg.org ? ` (${msg.org})` : ''}`).slice(0, 180),
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${msg.message}\n\nReply to this email to answer ${msg.name} directly.`,
      html:
        `<table style="font:14px/1.5 sans-serif;border-collapse:collapse">${rows
          .map(([k, v]) => `<tr><td style="padding:2px 12px 2px 0;color:#667"><b>${k}</b></td><td>${html(v)}</td></tr>`)
          .join('')}</table>` +
        `<p style="font:15px/1.6 sans-serif;white-space:pre-wrap;margin-top:16px">${html(msg.message)}</p>` +
        `<p style="font:12px sans-serif;color:#889">Reply to this email to answer ${html(msg.name)} directly.</p>`,
    }),
    signal: AbortSignal.timeout(10_000),
  })
  if (!r.ok) throw new Error(`resend ${r.status}: ${(await r.text()).slice(0, 300)}`)
}

/** Appends the message to the "Messages" tab of the Google Sheet. */
async function logToSheet(msg) {
  const r = await fetch(process.env.JOIN_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type: 'contact',
      secret: process.env.JOIN_WEBHOOK_SECRET || '',
      submittedAt: new Date().toISOString(),
      name: sheetSafe(msg.name),
      email: msg.email,
      org: sheetSafe(msg.org),
      topic: msg.topic,
      message: sheetSafe(msg.message),
    }),
    signal: AbortSignal.timeout(10_000),
  })
  const text = await r.text()
  if (!r.ok || !text.includes('"ok":true')) throw new Error(`webhook ${r.status}: ${text.slice(0, 200)}`)
}
