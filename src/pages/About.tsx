import { Link } from 'react-router-dom'
import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { BackLink } from '../components/BackLink'
import { MichelShow } from '../components/MichelShow'
import { ValueIcon } from '../components/ValueIcon'
import { useUi } from '../copy'
import { useLocale } from '../locale'
import { useContent } from '../useContent'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CtaBand, Eyebrow, Page, PhotoCard, Section, SectionHeader } from '@/components/site/primitives'

export function About() {
  const t = useUi()
  const { lang } = useLocale()
  const isEn = lang === 'en'
  const { about, contact, wa } = useContent()

  const proofs = isEn
    ? ['Breakdance World Champion (Battle of the Year)', 'C6/C7 cervical disc herniation recovery', 'Solo fatherhood & high-performance balance']
    : ['Breakdance Weltmeister (Battle of the Year)', 'C6/C7 Bandscheibenvorfall erfolgreich überwunden', 'Alleinerziehender Vater im High-Performance-Alltag']

  return (
    <Page>
      <div className="container-page mb-4">
        <BackLink fallback="/" home={false} />
      </div>

      {/* ─── HERO + PROFILE ─── */}
      <Section tight className="grid gap-5 lg:grid-cols-3">
        <PhotoCard src="/images/moodboard/mood-freeze.jpg" alt="Michél Meier Breakdance World Champion" priority className="min-h-[480px] lg:col-span-2">
          <h1 className="font-display max-w-2xl text-balance text-4xl font-bold uppercase leading-[0.96] tracking-[-0.01em] sm:text-6xl">
            Michél Meier. <span className="text-primary">{about.headline}</span>
          </h1>
          <p className="max-w-xl text-lg italic text-white/85">„{about.quote}“</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black">
              <a href={wa.talk} target="_blank" rel="noreferrer">
                <MessageCircle /> {t.firstTalk}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-none border-white/35 bg-transparent px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-white/10 hover:text-white">
              <a href={contact.cal} target="_blank" rel="noreferrer" data-cal-link="michelmeier/30min">
                {isEn ? 'Book 30-Min. Slot' : '30 Min. Slot buchen'} <ArrowRight />
              </a>
            </Button>
          </div>
        </PhotoCard>

        <Card className="justify-between rounded-none shadow-none">
          <CardContent className="flex flex-col gap-4">
            <Badge variant="secondary" className="w-fit rounded-none text-[10px] font-extrabold uppercase tracking-[0.2em]">
              {isEn ? 'PROFILE & CODEX' : 'PROFIL & CODEX'}
            </Badge>
            <h2 className="text-2xl font-extrabold">{isEn ? '30+ Years of Movement Practice' : '30+ Jahre Bewegungserfahrung'}</h2>
            <p className="text-muted-foreground">{about.intro}</p>
            <p className="text-muted-foreground">{about.bio}</p>
            <ul className="mt-2 flex flex-col gap-2.5">
              {proofs.map((p) => (
                <li key={p} className="flex gap-2.5 text-sm font-medium">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                    <Check className="size-3.5" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <p className="pt-2 text-sm font-bold text-primary">{isEn ? '→ No dogmas. Real life proof.' : '→ Keine Dogmen. Reine Praxis.'}</p>
          </CardContent>
        </Card>
      </Section>

      {/* ─── TIMELINE ─── */}
      <Section>
        <SectionHeader
          eyebrow={isEn ? 'Journey' : 'Werdegang'}
          title={t.aboutYears}
          lead={
            isEn
              ? 'From the early stages of competitive movement to the systematic origin of M³ Performance.'
              : 'Vom frühen Leistungssport über kritische Verletzungen bis zur Geburt des M³ Performance Systems.'
          }
        />
        <ol className="relative grid gap-6 border-l-2 border-primary/30 pl-6 md:grid-cols-2 md:border-l-0 md:pl-0 lg:grid-cols-3">
          {about.stations.map((s) => (
            <li key={s.years} className="relative md:border md:bg-card md:p-6">
              <span className="absolute -left-[33px] top-1 size-4 rounded-full border-4 border-background bg-primary md:hidden" />
              <span className="text-xs font-extrabold tracking-[0.12em] text-m1">{s.years}</span>
              <h3 className="mt-1 text-lg font-extrabold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ─── VALUES ─── */}
      <Section>
        <SectionHeader
          eyebrow={isEn ? 'Principles' : 'Prinzipien'}
          title={t.aboutValues}
          lead={
            isEn
              ? 'The non-negotiable principles that guide every single intervention and coaching relationship.'
              : 'Die unverrückbaren Leitlinien, nach denen Michél jedes Coaching und jede Betreuung führt.'
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {about.values.map((v) => (
            <Card key={v.title} className="rounded-none border bg-card shadow-none transition-colors hover:border-foreground/40">
              <CardContent className="flex flex-col gap-3">
                <span className="grid size-11 place-items-center border border-border text-gold">
                  <ValueIcon name={v.icon} />
                </span>
                <h3 className="text-lg font-extrabold">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* ─── SHOWREEL ─── */}
      <Section>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <MichelShow className="shadow-xl" />
          <div className="flex flex-col gap-4">
            <Eyebrow>{t.michelEyebrow}</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t.michelH}</h2>
            <p className="text-muted-foreground">{t.michelLead}</p>
            <p className="text-muted-foreground">{t.michelLead2}</p>
            <blockquote className="border-l-4 border-primary pl-4 text-lg font-semibold italic text-gold">„{t.michelQuote}“</blockquote>
            <p className="text-sm text-muted-foreground">{t.michelMeta}</p>
          </div>
        </div>
      </Section>

      <CtaBand
        image="/images/moodboard/mood-pushup.jpg"
        title={isEn ? 'Work Directly with Michél.' : 'Direkt mit Michél arbeiten.'}
        lead={
          isEn
            ? 'Get your baseline assessed or schedule your direct 20-30 min intro call.'
            : 'Starte mit deiner persönlichen 360° Standortbestimmung oder buche direkt ein 30 Min. Orientierungsgespräch.'
        }
      >
        <Button asChild size="lg" className="h-13 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black">
          <Link to="/buchen">
            {t.bookMichel} <ArrowRight />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-13 rounded-none border-white/35 bg-transparent px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-white/10 hover:text-white">
          <a href={contact.cal} target="_blank" rel="noreferrer" data-cal-link="michelmeier/30min">
            {isEn ? 'Book 30-Min. Slot (Cal.com)' : '30 Min. Slot buchen (Cal.com)'}
          </a>
        </Button>
      </CtaBand>
    </Page>
  )
}
