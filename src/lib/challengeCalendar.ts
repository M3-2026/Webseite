/**
 * Generates an RFC-5545 .ics calendar invitation for the
 * M³ Performance 90-Day Challenge (Jan 1 – Mar 31, 2027).
 */
export function buildChallengeIcs(attendeeEmail: string, lang: 'de' | 'en' = 'de'): string {
  const isEn = lang === 'en'
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  const cleanEmail = attendeeEmail.trim()

  const attendeeLine = cleanEmail
    ? `ATTENDEE;CN=${cleanEmail};RSVP=TRUE:mailto:${cleanEmail}`
    : ''

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//M3 Performance//90 Tage Challenge 2027//DE',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    `X-WR-CALNAME:${isEn ? 'M³ 90-Day Challenge 2027' : 'M³ 90-Tage-Challenge 2027'}`,
    'X-WR-TIMEZONE:Europe/Berlin',

    // 1. Prep Zoom — Tue Dec 29, 2026 19:00–20:30 CET
    'BEGIN:VEVENT',
    'UID:m3-challenge-2027-prep@m3performance.de',
    `DTSTAMP:${stamp}`,
    'DTSTART;TZID=Europe/Berlin:20261229T190000',
    'DTEND;TZID=Europe/Berlin:20261229T203000',
    `SUMMARY:${isEn ? 'M³ 90-Day Challenge — Prep Zoom' : 'M³ 90-Tage-Challenge — Vorbereitungszoom'}`,
    `DESCRIPTION:${
      isEn
        ? 'Turn resolutions into a concrete Week-1 plan: baseline, primary & process goals, nutrition & training setup.'
        : 'Aus Vorsätzen wird ein konkreter Startplan für Woche 1: Ausgangslage, Haupt- & Prozessziele, Ernährung & Trainingsoptionen.'
    }`,
    'LOCATION:Zoom (Link via LifePlus Sportgruppe)',
    'ORGANIZER;CN=M³ Performance:mailto:challenge@m3performance.de',
    ...(attendeeLine ? [attendeeLine] : []),
    'END:VEVENT',

    // 2. Kick-off + 13 Weekly Saturday Zooms — Sat Jan 2 to Sat Mar 27, 2027 19:00–20:30 CET
    'BEGIN:VEVENT',
    'UID:m3-challenge-2027-saturdays@m3performance.de',
    `DTSTAMP:${stamp}`,
    'DTSTART;TZID=Europe/Berlin:20270102T190000',
    'DTEND;TZID=Europe/Berlin:20270102T203000',
    'RRULE:FREQ=WEEKLY;COUNT=13',
    `SUMMARY:${isEn ? 'M³ 90-Day Challenge — Weekly Saturday Zoom' : 'M³ 90-Tage-Challenge — Samstags-Zoom (Kick-off / Thema / Fragerunde)'}`,
    `DESCRIPTION:${
      isEn
        ? 'Kick-off (Sat, Jan 2 · 19:00) and weekly Saturday Zooms alternating focused topics and open Q&A.'
        : 'Kick-off (Sa, 2. Jan. 2027 · 19:00 Uhr) und alle wöchentlichen Samstags-Zooms im Wechsel: Schwerpunktthema & offene Fragerunde.'
    }`,
    'LOCATION:Zoom (Link via LifePlus Sportgruppe)',
    'ORGANIZER;CN=M³ Performance:mailto:challenge@m3performance.de',
    ...(attendeeLine ? [attendeeLine] : []),
    'END:VEVENT',

    // 3. Personal Day-90 Check-in — Wed Mar 31, 2027 19:00–19:30 CEST
    'BEGIN:VEVENT',
    'UID:m3-challenge-2027-day90@m3performance.de',
    `DTSTAMP:${stamp}`,
    'DTSTART;TZID=Europe/Berlin:20270331T190000',
    'DTEND;TZID=Europe/Berlin:20270331T193000',
    `SUMMARY:${isEn ? 'M³ 90-Day Challenge — Personal Day-90 Check-in' : 'M³ 90-Tage-Challenge — Persönlicher Tag-90-Check-in'}`,
    `DESCRIPTION:${
      isEn
        ? 'Closing metrics, personal review, and your concrete plan for the next 30 days.'
        : 'Abschlussdaten, eigene Bilanz und dein konkreter Anschlussplan für die nächsten 30 Tage.'
    }`,
    'ORGANIZER;CN=M³ Performance:mailto:challenge@m3performance.de',
    ...(attendeeLine ? [attendeeLine] : []),
    'END:VEVENT',

    'END:VCALENDAR',
  ]

  return lines.join('\r\n')
}

/** Triggers a browser download of the .ics file so users can import immediately. */
export function downloadChallengeIcs(email: string, lang: 'de' | 'en' = 'de') {
  const ics = buildChallengeIcs(email, lang)
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'm3-90-tage-challenge-2027.ics'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

/** Google Calendar quick-add URL for the Kick-off + 13 weekly Sunday Zooms. */
export function googleCalendarUrl(lang: 'de' | 'en' = 'de') {
  const isEn = lang === 'en'
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: isEn ? 'M³ 90-Day Challenge — Weekly Saturday Zoom' : 'M³ 90-Tage-Challenge — Samstags-Zoom',
    dates: '20270102T180000Z/20270102T193000Z',
    recur: 'RRULE:FREQ=WEEKLY;COUNT=13',
    details: isEn
      ? 'Kick-off (Sat, Jan 2 · 19:00) and weekly Saturday Zooms (19:00 CET).'
      : 'Kick-off (Sa, 2. Jan. 2027 · 19 Uhr) und alle wöchentlichen Samstags-Zooms (19:00 Uhr).',
    location: 'Zoom (M³ 90-Tage-Challenge)',
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export interface PlannerBlockExport {
  id: string
  title: string
  dayIndex: number // 0=Mon .. 6=Sun
  hour: number
  minute?: number
  durationMin: number
}

/** Downloads an .ics containing both the fixed Challenge Zooms and the user's custom weekly blocks (13 weeks). */
export function downloadCustomPlanIcs(blocks: PlannerBlockExport[], lang: 'de' | 'en' = 'de') {
  const base = buildChallengeIcs('', lang).replace(/\r\nEND:VCALENDAR$/, '')
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  // Week 1 Monday is Jan 4, 2027 (Jan 4 + dayIndex)
  const extra = blocks.flatMap((b) => {
    const dayNum = 4 + b.dayIndex // 4..10 Jan 2027
    const dd = String(dayNum).padStart(2, '0')
    const startMin = b.minute ?? 0
    const startH = String(b.hour).padStart(2, '0')
    const startM = String(startMin).padStart(2, '0')
    const endTotalMin = b.hour * 60 + startMin + b.durationMin
    const endH = String(Math.floor(endTotalMin / 60)).padStart(2, '0')
    const endM = String(endTotalMin % 60).padStart(2, '0')
    return [
      'BEGIN:VEVENT',
      `UID:m3-challenge-2027-${b.id}@m3performance.de`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Europe/Berlin:202701${dd}T${startH}${startM}00`,
      `DTEND;TZID=Europe/Berlin:202701${dd}T${endH}${endM}00`,
      'RRULE:FREQ=WEEKLY;COUNT=13',
      `SUMMARY:M³ 90-Tage · ${b.title}`,
      'END:VEVENT',
    ]
  })
  const full = [base, ...extra, 'END:VCALENDAR'].join('\r\n')
  const blob = new Blob([full], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'mein-m3-90-tage-plan-2027.ics'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
