import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, ExternalLink, MessageCircle, Phone } from 'lucide-react'
import { BackLink } from '../components/BackLink'
import { useUi } from '../copy'
import { useLocale } from '../locale'
import { useContent } from '../useContent'
import { Button } from '@/components/ui/button'
import {
  CtaBand,
  InfoCard,
  Page,
  PhotoCard,
  Section,
  SectionHeader,
  WhatsAppIcon,
} from '@/components/site/primitives'

const phoneDisplay = '+49 176 99016640'

export function Contact() {
  const t = useUi()
  const { lang } = useLocale()
  const isEn = lang === 'en'
  const { contact, wa } = useContent()

  const steps = [
    { n: '01', title: t.contactS1T, text: t.contactS1 },
    { n: '02', title: t.contactS2T, text: t.contactS2 },
    { n: '03', title: t.contactS3T, text: t.contactS3 },
  ]

  return (
    <Page>
      <div className="container-page mb-4">
        <BackLink fallback="/" home={false} />
      </div>

      {/* ─── HERO + DIRECT CHANNELS ─── */}
      <Section tight className="grid gap-5 lg:grid-cols-3">
        <PhotoCard
          src="/images/moodboard/mood-pushup.jpg"
          alt="Michél Meier Kontakt & Orientierungsgespräch"
          priority
          className="min-h-[440px] lg:col-span-2"
        >
          <h1 className="font-display max-w-2xl text-balance text-4xl font-bold uppercase leading-[0.96] tracking-[-0.01em] sm:text-6xl">
            {t.contactH}
          </h1>
          <p className="max-w-xl text-lg text-white/85">{t.contactLead}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black">
              <a href={wa.talk} target="_blank" rel="noreferrer">
                <WhatsAppIcon /> {t.contactWa}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-none border-white/35 bg-transparent px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-white/10 hover:text-white"
            >
              <a href={contact.cal} target="_blank" rel="noreferrer" data-cal-link="michelmeier/30min">
                <Calendar className="size-4" />
                {isEn ? 'Book 30-Min. Slot (Cal.com)' : '30 Min. Slot buchen (Cal.com)'} <ArrowRight />
              </a>
            </Button>
          </div>
        </PhotoCard>

        <InfoCard
          badge={isEn ? 'Direct channels' : 'Direktkontakt'}
          title={isEn ? 'Fast & Confidential' : 'Schnell & Unverbindlich'}
          footer={
            <span className="text-gold">
              {isEn ? '→ Responses usually within a few hours' : '→ Antwort meist innerhalb weniger Stunden'}
            </span>
          }
        >
          <p className="text-muted-foreground">
            {isEn
              ? 'Reach out via your preferred channel – directly with Michél Meier:'
              : 'Wähle deinen bevorzugten Kanal – direkt und persönlich mit Michél:'}
          </p>

          <div className="my-2 flex flex-col gap-3">
            <a
              href={wa.talk}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-3 border bg-muted/30 px-4 py-3.5 text-sm font-bold transition-colors hover:border-foreground/40 hover:bg-muted/60"
            >
              <span className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-[#25D366]/15 text-[#25D366]">
                  <WhatsAppIcon />
                </span>
                <span>WhatsApp: {t.footerWaTalk}</span>
              </span>
              <ExternalLink className="size-4 text-muted-foreground transition-colors group-hover:text-primary" />
            </a>

            <a
              href={`tel:+${contact.phone}`}
              className="group flex items-center justify-between gap-3 border bg-muted/30 px-4 py-3.5 text-sm font-bold transition-colors hover:border-foreground/40 hover:bg-muted/60"
            >
              <span className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                  <Phone className="size-4" />
                </span>
                <span>Telefon: {phoneDisplay}</span>
              </span>
              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
            </a>

            <a
              href={contact.instagram}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-3 border bg-muted/30 px-4 py-3.5 text-sm font-bold transition-colors hover:border-foreground/40 hover:bg-muted/60"
            >
              <span className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-m1/15 text-m1">
                  <MessageCircle className="size-4" />
                </span>
                <span>Instagram: @michelmeiermoves</span>
              </span>
              <ExternalLink className="size-4 text-muted-foreground transition-colors group-hover:text-primary" />
            </a>
          </div>
        </InfoCard>
      </Section>

      {/* ─── 3-STEP CONSULTATION FLOW ─── */}
      <Section>
        <SectionHeader
          eyebrow={isEn ? 'Process' : 'Ablauf'}
          title={t.contactHow}
          lead={
            isEn
              ? 'No sales pressure. A real 1:1 conversation on eye level to assess your capacity.'
              : 'Kein Verkaufsdruck. Ein ehrliches Gespräch auf Augenhöhe, um deine Ist-Situation zu verstehen.'
          }
        />
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="flex flex-col gap-3 border bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-gold">
                  {isEn ? `Step ${s.n}` : `Schritt ${s.n}`}
                </span>
                <span className="text-4xl font-extrabold text-foreground/10">{s.n}</span>
              </div>
              <h3 className="text-lg font-extrabold">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        image="/images/moodboard/mood-elevate.jpg"
        title={isEn ? 'Ready for your Baseline Assessment?' : 'Bereit für deine Standortbestimmung?'}
        lead={
          isEn
            ? 'Book a 30-minute intro call with Michél.'
            : 'Sichere dir dein 30-Minuten-Orientierungsgespräch mit Michél.'
        }
      >
        <Button asChild size="lg" className="h-13 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black">
          <Link to="/buchen">
            {t.bookMichel} <ArrowRight />
          </Link>
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="h-13 rounded-none border-white/35 bg-transparent px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-white/10 hover:text-white"
        >
          <a href={contact.cal} target="_blank" rel="noreferrer" data-cal-link="michelmeier/30min">
            {isEn ? 'Book 30-Min. Slot (Cal.com)' : '30 Min. Slot buchen (Cal.com)'}
          </a>
        </Button>
      </CtaBand>
    </Page>
  )
}
