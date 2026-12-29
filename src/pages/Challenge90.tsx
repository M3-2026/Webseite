import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  Compass,
  Download,
  Dumbbell,
  Footprints,
  HelpCircle,
  Loader2,
  Mail,
  MessageSquare,
  Repeat,
  ShieldCheck,
  Utensils,
  Video,
  type LucideIcon,
} from 'lucide-react'
import { Img } from '../components/Img'
import { ChallengeCalendar } from '../components/ChallengeCalendar'
import { PaymentLogos } from '../components/PaymentLogos'
import { useLocale } from '../locale'
import { useContent } from '../useContent'
import { downloadChallengeIcs, googleCalendarUrl } from '@/lib/challengeCalendar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ModuleTile, type Pillar } from '@/components/site/primitives'
import { Reveal } from '@/components/site/Reveal'

export function Challenge90() {
  const { lang } = useLocale()
  const isEn = lang === 'en'
  const { contact, posts } = useContent()
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteState, setInviteState] = useState<'idle' | 'sending' | 'emailed' | 'downloaded'>('idle')

  // Pick 1 featured article from each pillar (M¹, M², M³)
  const featuredPosts = (['m1', 'm2', 'm3'] as Pillar[])
    .map((pid) => posts.find((p) => p.pillar === pid))
    .filter((p): p is (typeof posts)[number] => Boolean(p))

  const waHref = contact.wa(
    isEn
      ? 'Hi Michél, I want to join the 90-Day Challenge (Jan 4 – Mar 31, 2027 · €99/month).'
      : 'Hallo Michél, ich möchte bei der 90-Tage-Challenge (4. Jan – 31.03.27 · 99 €/Monat) dabei sein.',
  )

  const handleCalendarInvite = async (e: FormEvent) => {
    e.preventDefault()
    const email = inviteEmail.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error(isEn ? 'Please enter a valid email address.' : 'Bitte gib eine gültige E-Mail-Adresse ein.')
      return
    }
    setInviteState('sending')
    try {
      const res = await fetch('/api/calendar-invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, lang }),
      })
      if (res.ok) {
        setInviteState('emailed')
        toast.success(
          isEn
            ? `Calendar invite sent to ${email}.`
            : `Kalendereinladung wurde an ${email} gesendet.`,
        )
        return
      }
    } catch {
      // Local dev server or offline — fall back to direct .ics download below
    }
    downloadChallengeIcs(email, lang)
    setInviteState('downloaded')
    toast.success(
      isEn
        ? 'Calendar file (.ics) downloaded — open it to add all 90-day sessions.'
        : 'Kalenderdatei (.ics) geladen — öffnen, um alle 90-Tage-Termine direkt einzutragen.',
    )
  }

  const pillars: { num: string; tag: string; title: string; body: string; icon: LucideIcon }[] = isEn
    ? [
        {
          num: '01',
          tag: 'FOOD · NUTRITION & SUPPLEMENTS',
          title: 'Modular Plan. Zero Dogma.',
          body: 'Build a realistic weekly framework around protein, vegetables/fruit, and satisfying sides — keeping favorite meals and social events in mind. Targeted LifePlus supplementation explained clearly. Weekly weight averages, zero group comparison.',
          icon: Utensils,
        },
        {
          num: '02',
          tag: 'MOVE · TRAINING & DAILY MOTION',
          title: 'Dose Smart. Stay Consistent.',
          body: '2 sessions/week as a strong baseline, 3 as the target, 4 optional. Full-body or 2-day split (gym, home, or class) with clean progression, realistic fallback plans, and daily steps instead of mandatory cardio.',
          icon: Dumbbell,
        },
        {
          num: '03',
          tag: 'REPEAT · CHECK-INS & ACCOUNTABILITY',
          title: 'Built for a Normal Tuesday.',
          body: 'Short weekly check-ins covering training, nutrition, sleep/energy, and one concrete next step. Measured strictly against your own starting point. A missed day is a pause — never a quit.',
          icon: Repeat,
        },
      ]
    : [
        {
          num: '01',
          tag: 'FOOD · ERNÄHRUNG & SUPPLEMENTIERUNG',
          title: 'Baukasten statt Einheitsplan.',
          body: 'Ein einfacher Wochenbaukasten aus Protein, Gemüse/Obst und sättigenden Beilagen — Lieblingsgerichte und soziale Anlässe bleiben Teil des Plans. Sinnvolle LifePlus-Supplementierung klar eingeordnet. Fortschritt im Wochenmittel, ohne Gruppenvergleich.',
          icon: Utensils,
        },
        {
          num: '02',
          tag: 'MOVE · TRAINING & ALLTAGSBEWEGUNG',
          title: 'Passend dosieren. Dranbleiben.',
          body: '2 Einheiten als starker Mindeststandard, 3 als empfohlenes Ziel, 4 optional. Ganzkörper oder 2er-Split (Studio, Zuhause oder Kurs) mit sauberer Progression, Ausweichplan statt Nachhol-Stress und realistischer Alltagsbewegung.',
          icon: Dumbbell,
        },
        {
          num: '03',
          tag: 'REPEAT · CHECK-INS & VERBINDLICHKEIT',
          title: 'Für einen ganz normalen Dienstag.',
          body: 'Kurzer Wochencheck zu Training, Ernährung, Bewegung/Schlaf und einem konkreten nächsten Schritt. Fortschritt wird allein am eigenen Ausgangspunkt gemessen. Ein verpasster Tag ist eine Unterbrechung, kein Abbruch.',
          icon: Repeat,
        },
      ]

  const transformations = isEn
    ? [
        {
          img: 'https://images.unsplash.com/photo-1637579674775-7f868ee3c92d?auto=format&fit=crop&w=900&q=85',
          alt: 'Smiling athletic woman after gym session',
          tag: 'ENERGY · M¹ FOOD',
          title: 'Steady Energy All Day',
          detail: 'No afternoon crash. Clear meal structure that fits a real Tuesday.',
        },
        {
          img: 'https://images.unsplash.com/photo-1694712301331-1088f9dacb1a?auto=format&fit=crop&w=900&q=85',
          alt: 'Confident smiling man after strength workout',
          tag: 'STRENGTH · M² MOVE',
          title: 'Visible Strength & Posture',
          detail: '3×/week smart progression instead of burnout workouts.',
        },
        {
          img: 'https://images.unsplash.com/photo-1732139775274-b241f8ee98de?auto=format&fit=crop&w=900&q=85',
          alt: 'Smiling runner outdoors with high energy',
          tag: 'MOMENTUM · M³ REPEAT',
          title: 'Results That Stay',
          detail: 'Built over 90 days so your new level holds well beyond March 31.',
        },
      ]
    : [
        {
          img: 'https://images.unsplash.com/photo-1637579674775-7f868ee3c92d?auto=format&fit=crop&w=900&q=85',
          alt: 'Lächelnde Sportlerin nach dem Training',
          tag: 'ENERGIE · M¹ FOOD',
          title: 'Konstante Tagesenergie',
          detail: 'Kein Nachmittagstief. Ein Wochenbaukasten, der im echten Alltag trägt.',
        },
        {
          img: 'https://images.unsplash.com/photo-1694712301331-1088f9dacb1a?auto=format&fit=crop&w=900&q=85',
          alt: 'Selbstbewusster Sportler mit breitem Lächeln nach dem Krafttraining',
          tag: 'KRAFT · M² MOVE',
          title: 'Spürbare Kraft & Haltung',
          detail: '3×/Woche saubere Progression statt planlosem Auspowern.',
        },
        {
          img: 'https://images.unsplash.com/photo-1732139775274-b241f8ee98de?auto=format&fit=crop&w=900&q=85',
          alt: 'Lächelnder Läufer voller Energie im Freien',
          tag: 'DRANBLEIBEN · M³ REPEAT',
          title: 'Fortschritt, der bleibt',
          detail: '90 Tage sauber aufgebaut — für ein Niveau, das auch nach dem 31. März hält.',
        },
      ]

  const timeline = isEn
    ? [
        {
          day: 'DAY 14',
          phase: 'WEEK 01–02 · FOUNDATION',
          title: 'Calm Energy. Clear Rhythm.',
          body: 'Blood sugar stabilizes, afternoon crashes fade, and your first 2–3 weekly workouts sit reliably in your real calendar.',
          progress: 'w-1/3',
        },
        {
          day: 'DAY 45',
          phase: 'WEEK 03–06 · MOMENTUM',
          title: 'Noticeable Strength & Posture.',
          body: 'Clean technique pays off: measurable progression in your training log, calmer digestion, deeper sleep, and visible body recomposition.',
          progress: 'w-2/3',
        },
        {
          day: 'DAY 90',
          phase: 'WEEK 07–12 · NEW STANDARD',
          title: 'Autopilot — Not Willpower.',
          body: 'No diet mindset, no yo-yo rebound. You leave March 31 with a repeatable system that holds through busy work weeks and travel.',
          progress: 'w-full',
        },
      ]
    : [
        {
          day: 'TAG 14',
          phase: 'WOCHE 01–02 · FUNDAMENT',
          title: 'Ruhige Energie. Fester Rhythmus.',
          body: 'Der Blutzucker beruhigt sich, das Nachmittagstief verschwindet und deine ersten 2–3 Trainingseinheiten sitzen verlässlich im Kalender.',
          progress: 'w-1/3',
        },
        {
          day: 'TAG 45',
          phase: 'WOCHE 03–06 · DYNAMIK',
          title: 'Spürbare Kraft & Haltung.',
          body: 'Saubere Technik zahlt sich aus: messbare Steigerung im Trainingslog, ruhigere Verdauung, tieferer Schlaf und sichtbare Körperkomposition.',
          progress: 'w-2/3',
        },
        {
          day: 'TAG 90',
          phase: 'WOCHE 07–12 · NEUER STANDARD',
          title: 'Autopilot statt Willenskraft.',
          body: 'Kein Diät-Kopf mehr, kein Jo-Jo. Du gehst am 31. März mit einem System raus, das auch in engen Arbeitswochen stabil trägt.',
          progress: 'w-full',
        },
      ]

  const checkins: { k: string; v: string; icon: LucideIcon }[] = isEn
    ? [
        { k: 'Training', v: 'Planned vs. completed sessions plus a brief performance note.', icon: Dumbbell },
        { k: 'Nutrition', v: 'One self-chosen routine, e.g. meal prep or planning a protein anchor.', icon: Utensils },
        { k: 'Movement & Sleep', v: 'Quick read on daily movement focus, sleep, and energy.', icon: Footprints },
        { k: 'Next Step', v: 'One concrete action that makes next week easier and more reliable.', icon: Compass },
      ]
    : [
        { k: 'Training', v: 'Geplante und absolvierte Einheiten sowie eine kurze Notiz zur Leistung.', icon: Dumbbell },
        { k: 'Ernährung', v: 'Eine selbst gewählte Routine, z. B. Mahlzeiten vorbereiten oder Proteinquelle einplanen.', icon: Utensils },
        { k: 'Bewegung', v: 'Bewegungsfokus sowie Schlaf oder Energie kurz einschätzen.', icon: Footprints },
        { k: 'Nächster Schritt', v: 'Eine konkrete Sache benennen, die die nächste Woche leichter und verlässlicher macht.', icon: Compass },
      ]

  const rules = isEn
    ? [
        'Progress is measured strictly against your own starting point.',
        'We speak respectfully about bodies, food, and health.',
        'Personal health data is shared only with explicit consent.',
        'A missed day is an interruption — never a reason to quit.',
        'Dedicated sports group exclusively for the 90-Day Challenge.',
        'Only LifePlus products are discussed for supplementation.',
        'Provided sheets, PDFs, Excel files, and training plans are for personal use only (no third-party sharing).',
      ]
    : [
        'Fortschritt wird am eigenen Ausgangspunkt gemessen.',
        'Wir sprechen respektvoll über Körper, Essen und Gesundheit.',
        'Persönliche Gesundheitsdaten werden nur mit Einverständnis geteilt.',
        'Ein verpasster Tag ist eine Unterbrechung, kein Abbruch.',
        'Eine eigene Sportgruppe exklusiv für die 90-Tage-Challenge.',
        'Ausschließlich Produkte von LifePlus werden besprochen.',
        'Bereitgestellte Tabellen, PDFs, Exceltabellen und Trainingspläne ohne Weitergabe an Dritte nutzen.',
      ]

  const pricingIncludes: { title: string; detail: string; icon: LucideIcon }[] = isEn
    ? [
        {
          title: 'Calorie Calculator',
          detail: 'Your realistic daily target based on goal, activity, and everyday life — adjusted in small steps over 90 days.',
          icon: Calculator,
        },
        {
          title: 'Personal Training Plan',
          detail: 'Tailored to your level, schedule (2–4×/week), and equipment — gym, home, or hybrid.',
          icon: Dumbbell,
        },
        {
          title: 'WhatsApp Group Consultation Whenever Needed',
          detail: 'Direct group support via WhatsApp whenever questions, tight weeks, or dips come up — so everyone stays connected and motivated.',
          icon: MessageSquare,
        },
      ]
    : [
        {
          title: 'Kalorienrechner',
          detail: 'Dein realistischer Startwert passend zu Ziel und Alltag — über die 90 Tage anhand echter Trends feinjustiert.',
          icon: Calculator,
        },
        {
          title: 'Persönlicher Trainingsplan',
          detail: 'Abgestimmt auf dein Level, deine Zeit (2–4×/Woche) und deinen Trainingsort — Studio, Zuhause oder kombiniert.',
          icon: Dumbbell,
        },
        {
          title: 'Gruppenberatung per WhatsApp, wann immer es nötig ist',
          detail: 'Direkter Austausch in der WhatsApp-Gruppe bei Fragen, Technik-Checks oder engen Wochen — damit alle verbunden bleiben und motiviert dranbleiben.',
          icon: MessageSquare,
        },
      ]

  const faqs = isEn
    ? [
        {
          q: 'What is the exact challenge timeframe?',
          a: 'January 4 through March 31, 2027. Kick-off Zoom takes place Saturday, Jan 2, 2027 (19:00), followed by weekly Saturday Zooms (19:00) and the Day-90 Check-in on Mar 31.',
        },
        {
          q: 'How does the €99/month pricing work?',
          a: '€99 per month across the 3 months (January, February, March). Includes all Zoom calls, training & nutrition blueprints, group access, and trackers.',
        },
        {
          q: 'Do I have to count calories?',
          a: 'No. In the Prep Zoom we decide individually whether calorie tracking or structured portion sizes and routines fit your goal and daily life better.',
        },
        {
          q: 'How many workouts per week are required?',
          a: 'Two sessions per week are a strong minimum standard, three are the recommended target, and four remain optional for experienced lifters.',
        },
        {
          q: 'Are weight, photos, or body measurements shared in the group?',
          a: 'No. Weight, measurements, and photos are completely voluntary and stay private. No leaderboards and no body comparisons.',
        },
        {
          q: 'Who needs individual medical or specialist clearance first?',
          a: 'Group Zooms do not replace a medical examination. New or painful symptoms must be cleared medically. Minors, pregnant participants, or anyone with eating disorders or relevant medical conditions require individual specialist guidance rather than general challenge protocols.',
        },
      ]
    : [
        {
          q: 'Wann genau läuft die Challenge?',
          a: 'Vom 4. Januar bis einschließlich 31.03.27. Der Kick-off Zoom findet am Samstag, 2. Jan. 2027 um 19:00 Uhr statt, danach treffen wir uns jeden Samstag um 19:00 Uhr bis zum Abschluss am 31. März.',
        },
        {
          q: 'Wie funktioniert die Investition von 99 €/Monat?',
          a: '99 € pro Monat über die 3 Challenge-Monate (Januar, Februar, März) — inklusive aller Zooms, Trainings- & Ernährungsbaukästen, eigener Sportgruppe sowie PDF- & Excel-Vorlagen.',
        },
        {
          q: 'Muss ich zwingend Kalorien zählen?',
          a: 'Nein. Im Vorbereitungszoom klären wir individuell, ob Kalorientracking oder strukturierte Portionsgrößen und Routinen besser zu deinem Ziel und Alltag passen.',
        },
        {
          q: 'Wie oft pro Woche wird trainiert?',
          a: 'Zwei Einheiten sind ein starker Mindeststandard, drei das empfohlene Ziel für die meisten Teilnehmenden. Vier Einheiten bleiben eine Option für Erfahrene — kein Muss.',
        },
        {
          q: 'Werden Gewicht, Maße oder Fotos in der Gruppe geteilt?',
          a: 'Nein. Gewicht, Fotos und Umfänge sind freiwillig und bleiben privat. Es gibt keine Ranglisten und keinen Körpervergleich in der Gruppe.',
        },
        {
          q: 'Wichtiger Hinweis zu Beschwerden & individueller Begleitung',
          a: 'Gruppen-Zooms ersetzen keine medizinische Untersuchung — neue oder schmerzhafte Beschwerden müssen abgeklärt werden. Für Jugendliche, Schwangerschaft, Essstörungen oder relevante Erkrankungen braucht es individuelle fachliche Begleitung statt pauschaler Challenge-Vorgaben.',
        },
      ]

  return (
    <main className="bg-background text-foreground">
      {/* ─── 1. FULL-BLEED CINEMATIC HERO (exact above-the-fold fit) ─── */}
      <section className="relative isolate flex min-h-[calc(100svh-3.5rem)] flex-col justify-between overflow-hidden bg-neutral-950 text-white sm:min-h-[calc(100svh-4rem)]">
        <div className="absolute inset-0 -z-10 [&_img]:editorial-img [&_img]:size-full [&_img]:object-cover [&_img]:object-center">
          <Img src="/images/moodboard/mood-pushup.jpg" alt="90 Tage Challenge — LifePlus Sportgruppe mit Michél" priority />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/92 via-black/75 to-black/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-transparent to-black/35" />

        <div className="container-page flex flex-1 flex-col justify-center py-8 sm:py-12">
          <div className="max-w-3xl">
            <h1 className="font-display text-balance text-[clamp(2.85rem,6.4vw,5.25rem)] font-bold uppercase leading-[0.94] tracking-[-0.01em]">
              {isEn ? (
                <>
                  90 DAYS.
                  <br />
                  <span className="text-white/60">CLEAR PLAN.</span>
                </>
              ) : (
                <>
                  90 TAGE.
                  <br />
                  <span className="text-white/60">KLARER PLAN.</span>
                </>
              )}
            </h1>
            <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-white/85 sm:mt-5 sm:text-lg">
              {isEn
                ? 'Food. Move. Repeat. Don’t start perfect — start with a plan that actually works on a normal Tuesday.'
                : 'Food. Move. Repeat. Nicht perfekt starten — sondern mit einem Plan, der auch an einem ganz normalen Dienstag funktioniert.'}
            </p>

            {/* Hero Email → Calendar Invite Form */}
            <form onSubmit={handleCalendarInvite} className="mt-6 max-w-xl sm:mt-7" noValidate>
              <label htmlFor="hero-calendar-email" className="mb-2.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white/75">
                <CalendarPlus className="size-3.5 text-primary" strokeWidth={1.75} />
                {isEn
                  ? 'Get all 90-Day Zoom dates sent straight to your calendar'
                  : 'Alle 90-Tage-Termine direkt als Kalendereinladung per E-Mail erhalten'}
              </label>

              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/45" strokeWidth={1.75} />
                  <Input
                    id="hero-calendar-email"
                    type="email"
                    required
                    value={inviteEmail}
                    onChange={(e) => {
                      setInviteEmail(e.target.value)
                      if (inviteState !== 'idle') setInviteState('idle')
                    }}
                    placeholder={isEn ? 'Enter your email address' : 'Deine E-Mail-Adresse'}
                    className="h-14 rounded-none border-white/25 bg-black/55 pl-11 text-sm text-white placeholder:text-white/45 backdrop-blur-sm focus-visible:border-primary"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={inviteState === 'sending'}
                  className="h-14 shrink-0 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black"
                >
                  {inviteState === 'sending' ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      {isEn ? 'Sending…' : 'Wird gesendet…'}
                    </>
                  ) : (
                    <>
                      {isEn ? 'Send Calendar Invite' : 'Einladung senden'}
                      <ArrowRight className="ml-2 size-4" />
                    </>
                  )}
                </Button>
              </div>

              {inviteState === 'emailed' || inviteState === 'downloaded' ? (
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border border-primary/40 bg-black/65 px-4 py-3 text-xs text-white/85 backdrop-blur-sm">
                  <span className="inline-flex items-center gap-1.5 font-bold text-primary">
                    <Check className="size-3.5" />
                    {inviteState === 'emailed'
                      ? isEn
                        ? `Invite sent to ${inviteEmail}`
                        : `Einladung an ${inviteEmail} gesendet`
                      : isEn
                        ? 'Calendar invite (.ics) ready'
                        : 'Kalenderdatei (.ics) heruntergeladen'}
                  </span>
                  <a
                    href={googleCalendarUrl(lang)}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 hover:text-primary"
                  >
                    {isEn ? 'Add to Google Calendar' : 'In Google Kalender öffnen'}
                  </a>
                  <button
                    type="button"
                    onClick={() => downloadChallengeIcs(inviteEmail, lang)}
                    className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-primary"
                  >
                    <Download className="size-3" />
                    .ics
                  </button>
                </div>
              ) : (
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold uppercase tracking-[0.16em] text-white/65">
                  <a href="#pricing" className="inline-flex items-center gap-1.5 text-white hover:text-primary">
                    {isEn ? 'See Membership — €99/mo' : 'Konditionen — 99 €/Monat'}
                    <ArrowRight className="size-3.5" />
                  </a>
                  <a href="#schedule" className="hover:text-white">
                    {isEn ? 'Weekly Planner' : 'Wochenplan testen'}
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Architectural Spec Strip — clean 2x2 on mobile, 4x1 on desktop */}
        <div className="border-t border-white/15 bg-black/65 backdrop-blur-md">
          <div className="container-page px-0 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
              {[
                { k: isEn ? 'TIMEFRAME' : 'ZEITRAUM', v: isEn ? 'Jan 4 – Mar 31, 2027' : '4. Jan – 31.03.27', Icon: Calendar },
                { k: isEn ? 'KICK-OFF ZOOM' : 'KICK-OFF ZOOM', v: isEn ? 'Sat, Jan 2 · 19:00' : 'Sa, 2. Jan. 2027 · 19 Uhr', Icon: Video },
                { k: isEn ? 'WEEKLY CALLS' : 'WÖCHENTLICH', v: isEn ? 'Saturdays · 19:00' : 'Samstag · 19 Uhr', Icon: Clock },
                { k: isEn ? 'MEMBERSHIP' : 'INVESTITION', v: isEn ? '€99 / Month' : '99 € / Monat', Icon: Award },
              ].map(({ k, v, Icon }) => (
                <div key={k} className="bg-black/75 px-4 py-3.5 sm:px-5 sm:py-5">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
                    <Icon className="size-3.5 shrink-0 text-primary" strokeWidth={1.75} />
                    <span className="truncate">{k}</span>
                  </div>
                  <div className="mt-1 text-xs font-extrabold tracking-tight sm:text-base">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. ZIEL, LEITIDEE & FOOD. MOVE. REPEAT. ─── */}
      <section className="border-b py-14 sm:py-24">
        <Reveal className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
                {isEn ? 'THE PRINCIPLE' : 'ZIEL & LEITIDEE'}
              </p>
              <h2 className="font-display mt-3 text-balance text-3xl font-bold uppercase tracking-[-0.01em] sm:text-5xl">
                {isEn
                  ? 'Clear framework. Individual execution.'
                  : 'Klarer Rahmen. Individuelle Umsetzung.'}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {isEn
                  ? 'Every participant picks one primary goal — fat loss, strength, fitness, or consistent habits. No crash diets, no rigid template, and zero comparison between bodies.'
                  : 'Jede Person wählt ihr eigenes Hauptziel: Körperfett reduzieren, Kraft aufbauen, fitter werden oder wieder regelmäßig trainieren. Keine Crash-Diät, kein Pflichtprogramm und kein Vergleich der Körper untereinander.'}
              </p>
            </div>
            <a
              href="#pricing"
              className="group inline-flex w-fit shrink-0 items-center gap-2 border-b border-foreground pb-1 text-xs font-extrabold uppercase tracking-[0.18em] transition-colors hover:border-primary hover:text-gold"
            >
              {isEn ? 'See Pricing' : 'Konditionen ansehen'}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="mt-14 grid divide-y border-y md:grid-cols-3 md:divide-x md:divide-y-0">
            {pillars.map((p) => {
              const Icon = p.icon
              return (
                <div key={p.num} className="flex flex-col gap-4 py-8 md:px-8 md:first:pl-0 md:last:pr-0">
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center border border-border text-gold">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </span>
                    <span className="font-display text-lg font-bold tracking-[0.06em] text-muted-foreground/70">{p.num}</span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    {p.tag}
                  </span>
                  <h3 className="text-2xl font-extrabold tracking-tight">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              )
            })}
          </div>
        </Reveal>
      </section>

      {/* ─── EDITORIAL STATEMENT BAND (warm-stone contrast break) ─── */}
      <section className="border-b bg-stone-surface py-14 sm:py-20">
        <Reveal className="container-page max-w-4xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-gold">
            {isEn ? 'THE PHILOSOPHY' : 'DIE HALTUNG'}
          </p>
          <blockquote className="font-display mt-4 text-balance text-2xl font-bold uppercase leading-[1.12] tracking-[-0.01em] sm:text-4xl lg:text-5xl">
            {isEn
              ? '“Don’t start perfect. Start with a plan that still works on an ordinary Tuesday.”'
              : '„Nicht perfekt starten. Sondern mit einem Plan, der auch an einem ganz normalen Dienstag funktioniert.“'}
          </blockquote>
        </Reveal>
      </section>

      {/* ─── 2B. TRANSFORMATION & ENERGY GALLERY (horizontal snap-scroll on mobile) ─── */}
      <section className="border-b py-14 sm:py-24">
        <Reveal className="container-page">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
                {isEn ? 'THE TRANSFORMATION' : 'DIE TRANSFORMATION'}
              </p>
              <h2 className="font-display mt-3 text-balance text-3xl font-bold uppercase tracking-[-0.01em] sm:text-5xl">
                {isEn ? 'Energy you feel. Results you see.' : 'Energie, die man spürt. Resultate, die man sieht.'}
              </h2>
            </div>
            <a
              href="#schedule"
              className="group inline-flex w-fit shrink-0 items-center gap-2 border-b border-foreground pb-1 text-xs font-extrabold uppercase tracking-[0.18em] transition-colors hover:border-primary hover:text-gold"
            >
              {isEn ? 'Plan Your Week' : 'Deine Woche planen'}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0">
            {transformations.map((item) => (
              <article
                key={item.title}
                className="group relative isolate flex aspect-[3/4] w-[78vw] shrink-0 snap-start flex-col justify-end overflow-hidden bg-neutral-950 p-5 text-white ring-1 ring-inset ring-white/10 sm:w-auto sm:p-6"
              >
                <img
                  src={item.img}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="editorial-img absolute inset-0 -z-10 size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/92 via-black/35 to-black/5" />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-primary">
                  {item.tag}
                </span>
                <h3 className="mt-1.5 text-xl font-extrabold tracking-tight">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/80">{item.detail}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ─── 2C. 90-TAGE-ERGEBNIS-TIMELINE (TAG 14 → TAG 45 → TAG 90) ─── */}
      <section className="border-b bg-stone-surface py-14 sm:py-24">
        <Reveal className="container-page">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
                {isEn ? 'THE 90-DAY PROGRESSION' : 'WAS SICH IN 90 TAGEN VERÄNDERT'}
              </p>
              <h2 className="font-display mt-3 text-balance text-3xl font-bold uppercase tracking-[-0.01em] sm:text-5xl">
                {isEn ? 'From Day 14 to a permanent standard.' : 'Von Tag 14 zum neuen Standard.'}
              </h2>
            </div>
            <a
              href="#pricing"
              className="group inline-flex w-fit shrink-0 items-center gap-2 border-b border-foreground pb-1 text-xs font-extrabold uppercase tracking-[0.18em] transition-colors hover:border-primary hover:text-gold"
            >
              {isEn ? 'Start Jan 4' : 'Am 4. Jan starten'}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="mt-12 grid gap-px border bg-border md:grid-cols-3">
            {timeline.map((step) => (
              <div key={step.day} className="flex flex-col justify-between gap-6 bg-background p-6 sm:p-8">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-4xl font-bold tracking-[-0.02em] text-foreground sm:text-5xl">
                      {step.day}
                    </span>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-gold">
                      {step.phase}
                    </span>
                  </div>

                  {/* Minimal Progress Indicator */}
                  <div className="mt-5 h-0.5 w-full bg-border">
                    <div className={`h-full bg-primary ${step.progress}`} />
                  </div>

                  <h3 className="mt-6 text-xl font-extrabold tracking-tight">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ─── 3. MINIMALISTISCHER INTERAKTIVER 90-TAGE-KALENDER (#schedule) ─── */}
      <section id="schedule" className="border-b py-14 sm:py-24">
        <Reveal className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
                <Calendar className="size-4" strokeWidth={1.75} />
                {isEn ? '90-DAY INTERACTIVE CALENDAR' : 'DEIN 90-TAGE-KALENDER'}
              </p>
              <h2 className="font-display mt-3 text-balance text-3xl font-bold uppercase tracking-[-0.01em] sm:text-5xl">
                {isEn ? 'Fit the 90 days into your week.' : 'Pass die 90 Tage an deinen Alltag an.'}
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                {isEn
                  ? 'Add workouts with +, drag them onto your days, and pick your exact time — then export your 90-day plan directly into your calendar.'
                  : 'Füge Trainings mit + hinzu, ziehe sie auf deine Tage und wähle deine Uhrzeit — dann exportiere deinen 90-Tage-Plan direkt in deinen Kalender.'}
              </p>
            </div>
            <a
              href="#pricing"
              className="group inline-flex w-fit shrink-0 items-center gap-2 border-b border-foreground pb-1 text-xs font-extrabold uppercase tracking-[0.18em] transition-colors hover:border-primary hover:text-gold"
            >
              {isEn ? '€99 / Month' : '99 € / Monat'}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="mt-10">
            <ChallengeCalendar isEn={isEn} />
          </div>
        </Reveal>
      </section>

      {/* ─── 3B. CLEAN SINGLE-TIER PRICING SECTION (#pricing) ─── */}
      <section id="pricing" className="border-b bg-stone-surface py-14 sm:py-24">
        <Reveal className="container-page">
          <div className="mx-auto max-w-5xl border border-t-2 border-t-primary bg-card">
            <div className="grid divide-y lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Left: Clear Single Price + Primary CTA */}
              <div className="flex flex-col justify-between gap-7 bg-stone-surface p-6 sm:p-12 lg:col-span-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
                    {isEn ? 'ALL-INCLUSIVE MEMBERSHIP' : 'EIN PREIS · ALLES DRIN'}
                  </p>
                  <h2 className="font-display mt-3 text-3xl font-bold uppercase tracking-[-0.01em] sm:text-4xl">
                    {isEn ? '90-Day Challenge.' : '90-Tage-Challenge.'}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {isEn ? 'Jan 4 – Mar 31, 2027 · 3 Months' : '4. Jan – 31.03.27 · 3 Monate'}
                  </p>

                  <div className="mt-8 flex items-baseline gap-2">
                    <span className="font-display text-6xl font-bold tracking-[-0.02em] sm:text-7xl">99 €</span>
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-muted-foreground">
                      {isEn ? '/ Month' : '/ Monat'}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-muted-foreground">
                    {isEn ? 'No hidden fees · Cancel-free 3-month cohort' : 'Keine versteckten Kosten · Klarer 3-Monats-Rahmen'}
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="h-14 w-full rounded-none bg-foreground text-xs font-extrabold uppercase tracking-[0.16em] text-background hover:bg-primary hover:text-black"
                  >
                    <a href={waHref} target="_blank" rel="noreferrer">
                      {isEn ? 'Start Now — €99/Month' : 'Jetzt Platz sichern — 99 €/Monat'}
                      <ArrowRight className="ml-2 size-4" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-12 w-full rounded-none text-xs font-extrabold uppercase tracking-[0.16em]"
                  >
                    <a href={contact.cal} target="_blank" rel="noreferrer" data-cal-link="michelmeier/30min">
                      <Calendar className="mr-2 size-4" strokeWidth={1.75} />
                      {isEn ? 'Book Free Intro Call' : 'Kostenloses Vorgespräch buchen'}
                    </a>
                  </Button>
                </div>
              </div>

              {/* Right: The 3 Core Deliverables + Group Extras */}
              <div className="flex flex-col justify-between p-6 sm:p-12 lg:col-span-7">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-muted-foreground">
                    {isEn ? 'WHAT’S INCLUDED' : 'IM PREIS ENTHALTEN'}
                  </p>

                  <ul className="mt-6 divide-y border-y">
                    {pricingIncludes.map((item) => {
                      const Icon = item.icon
                      return (
                        <li key={item.title} className="flex items-start gap-4 py-5">
                          <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center border border-border text-gold">
                            <Icon className="size-5" strokeWidth={1.6} />
                          </span>
                          <div>
                            <h3 className="text-base font-extrabold tracking-tight">{item.title}</h3>
                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                          </div>
                        </li>
                      )
                    })}
                  </ul>

                  <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                    <Check className="size-4 shrink-0 text-gold" />
                    {isEn
                      ? 'Plus: Kick-off Zoom (Sat, Jan 2 · 19:00), weekly Saturday Zooms, dedicated sports group & Day-90 review.'
                      : 'Inklusive: Kick-off Zoom (Sa, 2. Jan. · 19 Uhr), alle wöchentlichen Samstags-Zooms, eigene Sportgruppe & Tag-90-Auswertung.'}
                  </p>
                </div>

                <div className="mt-8 border-t pt-6">
                  <PaymentLogos />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ─── 4. CHECK-INS & SPIELREGELN (SWISS EDITORIAL SPREAD) ─── */}
      <section className="border-b py-14 sm:py-24">
        <Reveal className="container-page grid items-start gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Left: Weekly Check-ins */}
          <div className="flex flex-col gap-5 lg:col-span-5 lg:pr-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
              {isEn ? 'WEEKLY CHECK-IN' : 'CHECK-INS: KURZ & HILFREICH'}
            </p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[-0.01em] sm:text-4xl">
              {isEn ? 'Four lines. Full clarity.' : 'Vier Punkte. Volle Klarheit.'}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {isEn
                ? 'Weight, photos, and measurements stay voluntary and private. For the group, three sentences are enough: what worked, what was tough, and what you test next week.'
                : 'Gewicht, Fotos und Umfänge sind freiwillig und bleiben privat. Für die Gruppe reicht: „Das lief gut / Das war schwierig / Das probiere ich nächste Woche.“'}
            </p>
            <div className="mt-2 divide-y border-y">
              {checkins.map((c) => {
                const Icon = c.icon
                return (
                  <div key={c.k} className="flex items-start gap-3.5 py-4">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center border border-border text-gold">
                      <Icon className="size-4" strokeWidth={1.6} />
                    </span>
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-foreground">{c.k}</div>
                      <p className="mt-1 text-sm text-muted-foreground">{c.v}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right: Ground Rules */}
          <div className="flex flex-col gap-5 lg:col-span-7 lg:border-l lg:pl-12">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
              <ShieldCheck className="size-4" strokeWidth={1.75} />
              {isEn ? 'THE CODE' : 'SPIELREGELN'}
            </p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[-0.01em] sm:text-4xl">
              {isEn ? 'Clear basics. No detox theater.' : 'Klare Basics. Kein Detox-Theater.'}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {isEn
                ? 'Food. Move. Repeat. Honest feedback, no punishment workouts, and no all-or-nothing mindset.'
                : 'Food. Move. Repeat. Ehrliche Rückmeldungen, keine Straf-Workouts und kein Alles-oder-nichts-Denken.'}
            </p>
            <ol className="mt-2 divide-y border-y">
              {rules.map((rule, idx) => (
                <li key={rule} className="flex items-baseline gap-4 py-4">
                  <span className="font-display text-sm font-bold text-gold">0{idx + 1}</span>
                  <span className="text-sm font-medium">{rule}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* ─── 4B. BLOG / M³ JOURNAL MARKETING SECTION ─── */}
      {featuredPosts.length > 0 && (
        <section className="border-b bg-stone-surface py-14 sm:py-24">
          <Reveal className="container-page">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
                  <BookOpen className="size-4" strokeWidth={1.75} />
                  {isEn ? 'M³ JOURNAL · READ BEFORE DAY ONE' : 'M³ JOURNAL · WISSEN VOR DEM START'}
                </p>
                <h2 className="font-display mt-3 text-balance text-3xl font-bold uppercase tracking-[-0.01em] sm:text-5xl">
                  {isEn
                    ? 'Go deeper. Understand the system.'
                    : 'Tiefer einsteigen. Verstehen, warum es wirkt.'}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {isEn
                    ? 'No hype — pure physiology. Read Michél’s essays on metabolism, clean biomechanics, and lasting habits directly in the M³ Journal.'
                    : 'Kein Hype — reine Physiologie. Lies im M³ Journal kompakt nach, wie Stoffwechsel, saubere Biomechanik und echte Alltagsroutinen zusammenspielen.'}
                </p>
              </div>
              <Link
                to="/blog"
                className="group inline-flex w-fit shrink-0 items-center gap-2 border-b border-foreground pb-1 text-xs font-extrabold uppercase tracking-[0.18em] transition-colors hover:border-primary hover:text-gold"
              >
                {isEn ? 'Explore All Articles' : 'Alle Artikel im Blog'}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {featuredPosts.map((post) => (
                <ModuleTile
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  image={post.image}
                  title={post.title}
                  kicker={post.excerpt}
                  meta={`${post.minutes} Min.`}
                  cta={isEn ? 'Read Article' : 'Artikel lesen'}
                  accent={post.pillar as Pillar}
                />
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* ─── 5. PRECISION FAQ ─── */}
      <section className="py-14 sm:py-24">
        <Reveal className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
              <HelpCircle className="size-4" strokeWidth={1.75} />
              FAQ
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold uppercase tracking-[-0.01em] sm:text-4xl">
              {isEn ? 'Key Details.' : 'Wichtige Fragen.'}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              {isEn ? 'Direct answers. No fine print.' : 'Klare Antworten. Kein Kleingedrucktes.'}
            </p>
          </div>

          <Accordion type="single" collapsible className="border-t lg:col-span-8">
            {faqs.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="py-5 text-left text-base font-bold transition-colors hover:text-gold hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>
    </main>
  )
}
