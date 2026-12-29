import { ArrowRight, Calendar, Check, Sparkles } from 'lucide-react'
import { BackLink } from '../components/BackLink'
import { PaymentLogos } from '../components/PaymentLogos'
import { useLocale } from '../locale'
import { useContent } from '../useContent'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  CardBadge,
  InfoCard,
  Page,
  Section,
  SectionHeader,
  WhatsAppIcon,
} from '@/components/site/primitives'

export function Booking() {
  const { lang } = useLocale()
  const isEn = lang === 'en'
  const { contact } = useContent()

  const waHref = contact.wa(
    isEn
      ? "Hi Michél, I'm interested in the 30-day mentoring at €150/day."
      : 'Hallo Michél, ich interessiere mich für die 30-Tage Begleitung für 150€/Tag.',
  )

  const includes = isEn
    ? [
        { title: '360° Baseline & Diagnostics', sub: 'Lab, metabolism & movement audit' },
        { title: 'Daily Direct Access & Check-ins', sub: 'Daily voice/chat fine-tuning with Michél' },
        { title: 'Weekly Cal.com Strategy Calls', sub: 'Detailed adjustments & progression review' },
      ]
    : [
        { title: '360° Diagnostik & Kickoff', sub: 'Blutbild, Stoffwechsel- & Bewegungsanalyse' },
        { title: 'Täglicher 1:1 Direktdraht', sub: 'Tägliche Feedback-Schleife via WhatsApp & Voice' },
        { title: 'Wöchentliche Strategy Calls', sub: 'Deep-Dive Video-Calls zur Progression' },
      ]

  const roadmap = isEn
    ? [
        { day: 'Day 01', title: '360° Baseline & Goal Definition', sub: 'Comprehensive anamnesis, movement & lifestyle analysis.' },
        { day: 'Day 02–07', title: 'Acute Reset & Bottleneck Removal', sub: 'Immediate relief of the primary energy leak.' },
        { day: 'Day 08–21', title: 'Progressive Adaptation & Consolidation', sub: 'Daily fine-tuning of nutrition, stimuli, and recovery.' },
        { day: 'Day 22–30', title: 'Performance Stabilization & Future Plan', sub: 'Fixed anchoring in your calendar and transition into autonomy.' },
      ]
    : [
        { day: 'Tag 01', title: '360° Baseline & Zieldefinition', sub: 'Ausführliche Anamnese, Bewegungs- & Lebensstilanalyse.' },
        { day: 'Tag 02–07', title: 'Akuter Reset & Engpass-Beseitigung', sub: 'Sofortige Entlastung des primären Energie-Lecks.' },
        { day: 'Tag 08–21', title: 'Progressive Adaption & Festigung', sub: 'Tägliches Finetuning von Ernährung, Reizen und Regeneration.' },
        { day: 'Tag 22–30', title: 'Leistungs-Stabilisierung & Zukunfts-Plan', sub: 'Feste Verankerung im Kalender und Übergang in Autonomie.' },
      ]

  const faqs = isEn
    ? [
        {
          q: 'Why is 30 days the minimum booking period?',
          a: 'Biological adaptation across metabolism, fascial chains, and nervous system pathways requires at least 3 to 4 weeks of consistent stimulus. Shorter durations produce temporary relief, not lasting physiological transformation.',
        },
        {
          q: 'Can the mentoring be extended after 30 days?',
          a: 'Yes. Many clients extend into a 60- or 90-day phase or transition to the flexible M³ System Hold retainer.',
        },
        {
          q: 'How does daily communication work?',
          a: 'Direct WhatsApp channel with voice notes and rapid feedback loops, combined with scheduled Cal.com video strategy calls.',
        },
      ]
    : [
        {
          q: 'Warum beträgt die Mindestabnahme 30 Tage?',
          a: 'Biologische Adaptionsprozesse (Zellstoffwechsel, Gelenk-Gewebe, Neuroplastizität) benötigen mindestens 3 bis 4 Wochen konsistenter Reize. Alles darunter ist Symptombekämpfung, keine nachhaltige Transformation.',
        },
        {
          q: 'Kann die Begleitung nach 30 Tagen verlängert werden?',
          a: 'Ja. Viele Klienten verlängern im 30-Tage-Takt oder wechseln im Anschluss in den flexiblen M³ System Hold Modus zur langfristigen Absicherung.',
        },
        {
          q: 'Wie läuft die tägliche Kommunikation ab?',
          a: 'Über einen direkten, priorisierten WhatsApp-Kanal mit schnellen Feedback-Schleifen und Sprachnachrichten, ergänzt durch geplante Video-Deep-Dives via Cal.com.',
        },
      ]

  return (
    <Page>
      <div className="container-page mb-4">
        <BackLink fallback="/" />
      </div>

      {/* ─── HERO ─── */}
      <Section tight>
        <div className="relative isolate overflow-hidden bg-neutral-950 px-6 py-14 text-white sm:px-14 sm:py-20">
          <div className="max-w-3xl">
            <Badge className="mb-5 gap-1.5 rounded-none border border-primary/40 bg-primary/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-primary hover:bg-primary/15">
              <Sparkles className="size-3.5" />
              {isEn ? 'Exclusive 1:1 Mentoring · Michél Meier' : 'Exklusive 1:1 Begleitung · Michél Meier'}
            </Badge>
            <h1 className="font-display text-balance text-4xl font-bold uppercase leading-[0.96] tracking-[-0.01em] sm:text-6xl lg:text-7xl">
              {isEn ? (
                <>
                  High-Performance Mentoring. <span className="text-primary">Daily 1:1 Access.</span>
                </>
              ) : (
                <>
                  1:1 High-Performance Begleitung. <span className="text-primary">Täglicher Zugriff.</span>
                </>
              )}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/80">
              {isEn
                ? 'Daily direct access to Michél Meier. No generic templates or delegated coaching. A holistic biological acceleration across metabolism, biomechanics, and nervous system regulation.'
                : 'Täglicher direkter Zugriff auf Michél Meier. Kein Standard-Trainingsplan und keine distanzierte Betreuung. Ein ganzheitlich synchronisiertes System über Stoffwechsel, Biomechanik und neuronale Regeneration.'}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-13 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black">
                <a href={waHref} target="_blank" rel="noreferrer">
                  <WhatsAppIcon /> {isEn ? 'Message me' : 'Schreib mir'}
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-13 rounded-none border-white/30 bg-transparent px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-white/10 hover:text-white"
              >
                <a href={contact.cal} target="_blank" rel="noreferrer" data-cal-link="michelmeier/30min">
                  <Calendar className="size-4" />
                  {isEn ? 'Book 30-Min. Slot' : '30 Min. Slot buchen'} <ArrowRight />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* ─── INVESTMENT + ROADMAP ─── */}
      <Section className="grid gap-6 lg:grid-cols-2">
        <InfoCard
          badge={isEn ? 'The investment' : 'Die Konditionen'}
          className="border-primary/40 ring-1 ring-primary/20"
        >
          <div className="mt-1">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extrabold tracking-tight sm:text-6xl">150 €</span>
              <span className="text-lg font-semibold text-muted-foreground">{isEn ? '/ day' : '/ Tag'}</span>
            </div>
            <p className="mt-2 text-sm font-bold text-gold">
              {isEn ? 'Minimum duration: 30 days (4,500 €)' : 'Mindestabnahme: 30 Tage (4.500 €)'}
            </p>
          </div>

          <p className="text-muted-foreground">
            {isEn
              ? 'Dedicated high-touch performance mentoring. Strictly capped at 3 simultaneous clients for unmatched focus and execution.'
              : 'Feste Limitierung auf maximal 3 Klienten parallel, um kompromisslose Betreuungsqualität und messbare Resultate zu garantieren.'}
          </p>

          <ul className="mt-2 flex flex-col gap-4">
            {includes.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-3.5" />
                </span>
                <div>
                  <strong className="block text-sm font-bold">{item.title}</strong>
                  <span className="text-xs text-muted-foreground">{item.sub}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-4">
            <Button asChild size="lg" className="h-13 w-full rounded-none bg-foreground text-xs font-extrabold uppercase tracking-[0.16em] text-background hover:bg-primary hover:text-black">
              <a href={waHref} target="_blank" rel="noreferrer">
                <WhatsAppIcon /> {isEn ? 'Request 1:1 Mentoring' : '1:1 Begleitung anfragen'}
              </a>
            </Button>
          </div>
        </InfoCard>

        <InfoCard
          badge={isEn ? 'The roadmap' : 'Der 30-Tage-Ablauf'}
          title={isEn ? 'Structured Protocol, Zero Guesswork' : 'Strukturierter Fahrplan, null Raten'}
        >
          <p className="text-muted-foreground">
            {isEn
              ? 'Every day is accounted for with intentional progression:'
              : 'Jeder Tag hat ein klares Ziel – von der Diagnostik bis zur gefestigten Routine:'}
          </p>
          <ol className="relative mt-2 flex flex-col gap-5 border-l-2 border-primary/30 pl-6">
            {roadmap.map((step) => (
              <li key={step.day} className="relative">
                <span className="absolute -left-[31px] top-1 size-3.5 rounded-full border-2 border-background bg-primary" />
                <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-gold">{step.day}</span>
                <strong className="mt-0.5 block text-sm font-extrabold">{step.title}</strong>
                <p className="mt-0.5 text-sm text-muted-foreground">{step.sub}</p>
              </li>
            ))}
          </ol>
        </InfoCard>
      </Section>

      {/* ─── FAQ ─── */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          <SectionHeader
            eyebrow={isEn ? 'FAQ & Details' : 'Häufige Fragen'}
            title={isEn ? 'Everything You Need to Know' : 'Wichtige Rahmenbedingungen'}
            className="lg:sticky lg:top-24 lg:self-start"
          />
          <Accordion type="single" collapsible className="border-t lg:col-span-2">
            {faqs.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="text-base font-bold">{item.q}</AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      {/* ─── PAYMENT TRUST ─── */}
      <Section tight>
        <div className="border bg-muted/40 p-6 sm:p-8">
          <CardBadge>{isEn ? 'Secure Checkout' : 'Sicher bezahlen'}</CardBadge>
          <div className="mt-4">
            <PaymentLogos />
          </div>
        </div>
      </Section>
    </Page>
  )
}
