import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { BackLink } from '../components/BackLink'
import { CheckList } from '../components/PillarStartContent'
import { useUi } from '../copy'
import { useLocale } from '../locale'
import { byTier } from '../tierSort'
import { useContent } from '../useContent'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  CtaBand,
  InfoCard,
  ModuleTile,
  Page,
  PhotoCard,
  PillarTag,
  Section,
  SectionHeader,
  pillarMeta,
  type Pillar,
} from '@/components/site/primitives'

export function ModulePage() {
  const { slug } = useParams()
  const t = useUi()
  const { lang } = useLocale()
  const isEn = lang === 'en'
  const { contact, modules, pillars, process } = useContent()
  const mod = modules.find((m) => m.slug === slug)
  if (!mod) return <Navigate to="/" replace />
  const pillar = pillars.find((p) => p.id === mod.pillar)
  const accent = (['m1', 'm2', 'm3'].includes(mod.pillar) ? mod.pillar : undefined) as Pillar | undefined
  const meta = accent ? pillarMeta[accent] : undefined
  const related = modules
    .filter((m) => m.pillar === mod.pillar && m.slug !== mod.slug)
    .slice()
    .sort(byTier)
    .slice(0, 3)
  const fallback = pillar ? `/${pillar.slug}` : '/#module'

  return (
    <Page>
      <div className="container-page mb-4">
        <BackLink fallback={fallback} />
      </div>

      {/* ─── HERO + OUTCOME ─── */}
      <Section tight className="grid gap-5 lg:grid-cols-3">
        <PhotoCard
          src={mod.image.replace('.webp', '.jpg')}
          alt={mod.title}
          priority
          accent={accent}
          className="min-h-[460px] lg:col-span-2"
        >
          <div className="flex flex-wrap items-center gap-2">
            {accent && <PillarTag pillar={accent} />}
            <Badge variant="secondary" className="rounded-none bg-white/15 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
              {mod.badge}
            </Badge>
          </div>
          <h1 className="font-display max-w-2xl text-balance text-4xl font-bold uppercase leading-[0.96] tracking-[-0.01em] sm:text-6xl">
            {pillar?.mark && !mod.title.includes(pillar.mark) ? `${pillar.mark} · ` : ''}
            {mod.title}
          </h1>
          <p className="max-w-xl text-lg text-white/85">{mod.kicker}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black">
              <a href={mod.wa} target="_blank" rel="noreferrer">
                <MessageCircle /> {t.writeMe}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-none border-white/35 bg-transparent px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-white/10 hover:text-white"
            >
              <a href={contact.cal} target="_blank" rel="noreferrer" data-cal-link="michelmeier/30min">
                {isEn ? 'Book 30-Min. Slot (Cal.com)' : '30 Min. Slot buchen (Cal.com)'} <ArrowRight />
              </a>
            </Button>
          </div>
        </PhotoCard>

        <InfoCard
          accent={accent}
          badge={isEn ? 'Core deliverable' : 'Das Resultat'}
          title={mod.outcome}
          footer={
            <span className={meta ? meta.text : 'text-gold'}>
              {isEn ? '→ Fully integrated with Michél' : '→ Persönliche Begleitung durch Michél'}
            </span>
          }
        >
          <p className="text-muted-foreground">{mod.text}</p>
          {'priceLabel' in mod && mod.priceLabel && (
            <div className="rounded-xl bg-muted/60 px-4 py-3 text-sm font-bold">
              {isEn ? 'Investment: ' : 'Investition: '}
              <span className="text-primary">{mod.priceLabel}</span>
            </div>
          )}
          <div className="mt-2">
            <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              {isEn ? 'Target audience' : 'Für wen'}
            </span>
            <CheckList items={mod.forWhom.slice(0, 3)} />
          </div>
        </InfoCard>
      </Section>

      {/* ─── PROCESS ROADMAP ─── */}
      <Section>
        <SectionHeader
          accent={accent}
          eyebrow={isEn ? 'Roadmap' : 'Ablauf'}
          title={t.processH}
          lead={
            isEn
              ? 'Structured sequence from baseline analysis to sustained physical execution.'
              : 'Klar strukturierter Ablauf von der Diagnostik bis zur festen Verankerung im Alltag.'
          }
        />
        <div className="grid gap-5 md:grid-cols-3">
          {process.map((s) => (
            <div key={s.n} className="relative flex flex-col gap-3 border bg-card p-6">
              <div className="flex items-center justify-between">
                <span className={`text-xs font-extrabold uppercase tracking-[0.14em] ${meta ? meta.text : 'text-gold'}`}>
                  {isEn ? `Step 0${s.n}` : `Schritt 0${s.n}`}
                </span>
                <span className="text-4xl font-extrabold text-foreground/10">0{s.n}</span>
              </div>
              <h3 className="text-lg font-extrabold">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ─── INCLUDES + PILLAR CONTEXT ─── */}
      <Section className="grid gap-5 md:grid-cols-2">
        <InfoCard accent={accent} badge={isEn ? 'Module scope' : 'Was enthalten ist'} title={t.includesH}>
          <CheckList items={mod.includes} />
        </InfoCard>

        {pillar && (
          <InfoCard
            accent={accent}
            badge={isEn ? 'System pillar' : 'Säulen-Kontext'}
            title={`${t.partOf} ${pillar.mark} · ${pillar.name}`}
          >
            <p className="text-muted-foreground">{pillar.lead}</p>
            <blockquote className="border-l-4 border-primary pl-4 text-sm italic">„{pillar.quote}“</blockquote>
            <div className="mt-auto pt-4">
              <Button asChild variant="outline" className="rounded-none text-xs font-extrabold uppercase tracking-[0.16em]">
                <Link to={`/${pillar.slug}`}>
                  {t.openPillarBtn} <ArrowRight />
                </Link>
              </Button>
            </div>
          </InfoCard>
        )}
      </Section>

      {/* ─── RELATED MODULES ─── */}
      {related.length > 0 && (
        <Section>
          <SectionHeader
            accent={accent}
            eyebrow={isEn ? 'Synergy' : 'Synergie'}
            title={t.related}
            lead={
              isEn
                ? 'Complementary modules from the same pillar to expand your capacity.'
                : 'Ergänzende Bausteine aus derselben Säule für maximale Synergie.'
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((m) => (
              <ModuleTile
                key={m.slug}
                to={`/${m.slug}`}
                image={m.image}
                title={m.title}
                kicker={m.kicker}
                meta={'priceLabel' in m && m.priceLabel ? m.priceLabel : undefined}
                cta={t.detailsArrow.replace(/\s*→\s*$/, '')}
                accent={accent}
              />
            ))}
          </div>
        </Section>
      )}

      <CtaBand
        image="/images/moodboard/mood-elevate.jpg"
        title={mod.outcome}
        lead={
          isEn
            ? 'Start directly with this module, or open the matching pillar.'
            : 'Starte direkt mit diesem Modul oder öffne die passende Säule.'
        }
      >
        <Button asChild size="lg" className="h-13 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black">
          <a href={mod.wa} target="_blank" rel="noreferrer">
            <MessageCircle /> {t.writeMe}
          </a>
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="h-13 rounded-none border-white/35 bg-transparent px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-white/10 hover:text-white"
        >
          <Link to={pillar ? `/${pillar.slug}` : '/'}>{t.openPillar}</Link>
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="h-13 rounded-none border-white/35 bg-transparent px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-white/10 hover:text-white"
        >
          <a href={contact.cal} target="_blank" rel="noreferrer" data-cal-link="michelmeier/30min">
            {isEn ? '30-Min. Call (Cal.com)' : '30 Min. Slot (Cal.com)'}
          </a>
        </Button>
      </CtaBand>
    </Page>
  )
}
