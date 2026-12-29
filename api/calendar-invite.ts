import { buildChallengeIcs } from '../src/lib/challengeCalendar'

interface ApiRequest {
  method?: string
  body?: { email?: string; lang?: 'de' | 'en' } | string
}

interface ApiResponse {
  status: (code: number) => { json: (body: unknown) => void }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const parsed = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body ?? {})
  const email = String(parsed.email ?? '').trim()
  const lang: 'de' | 'en' = parsed.lang === 'en' ? 'en' : 'de'

  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Invalid email address' })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return res.status(503).json({
      error: 'Email provider not configured',
      fallback: 'ics',
    })
  }

  const isEn = lang === 'en'
  const ics = buildChallengeIcs(email, lang)
  const from = process.env.RESEND_FROM || 'M³ Performance <onboarding@resend.dev>'

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: isEn
        ? 'Your Calendar Invite: M³ 90-Day Challenge (Jan 4 – Mar 31, 2027)'
        : 'Deine Kalendereinladung: M³ 90-Tage-Challenge (4. Jan – 31.03.27)',
      html: isEn
        ? `<p>Hi,</p><p>Attached is your calendar invitation for the <strong>M³ 90-Day Challenge (Jan 4 – Mar 31, 2027)</strong> including the Kick-off Zoom (Sat, Jan 2 · 19:00), all 13 weekly Saturday Zooms (19:00), and the Day-90 Check-in (Mar 31).</p><p>Simply accept the invite to add all sessions to your calendar.</p><p>See you inside,<br/><strong>Michél Meier · M³ Performance</strong></p>`
        : `<p>Hallo,</p><p>im Anhang findest du deine Kalendereinladung für die <strong>M³ 90-Tage-Challenge (4. Jan – 31.03.27)</strong> inklusive Kick-off Zoom (Samstag, 2. Jan. 2027 · 19 Uhr), allen 13 wöchentlichen Samstags-Zooms (19:00 Uhr) und dem persönlichen Tag-90-Check-in (31. März).</p><p>Einfach die Einladung annehmen, um alle Termine direkt in deinen Kalender zu übernehmen.</p><p>Bis bald im Call,<br/><strong>Michél Meier · M³ Performance</strong></p>`,
      attachments: [
        {
          filename: 'm3-90-tage-challenge-2027.ics',
          content: Buffer.from(ics, 'utf-8').toString('base64'),
          content_type: 'text/calendar; charset=utf-8; method=REQUEST',
        },
      ],
    }),
  })

  if (!response.ok) {
    const detail = await response.text()
    return res.status(502).json({ error: 'Failed to send invite', detail })
  }

  return res.status(200).json({ sent: true })
}
