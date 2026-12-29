import { Navigate, useParams } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { BackLink } from '../components/BackLink'
import { PillarFaq, PillarStartContent, CheckList } from '../components/PillarStartContent'
import { useUi } from '../copy'
import { useLocale } from '../locale'
import { byTier } from '../tierSort'
import { useContent } from '../useContent'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { BentoDisclosure } from '../components/BentoDisclosure'
import {
  CtaBand,
  InfoCard,
  ModuleTile,
  Page,
  PhotoCard,
  PillarTag,
  PostRow,
  Section,
  SectionHeader,
  WhatsAppIcon,
  pillarMeta,
  type Pillar,
} from '@/components/site/primitives'

export function PillarPage() {
  const { slug } = useParams()
  const t = useUi()
  const { lang } = useLocale()
  const isEn = lang === 'en'
  const { contact, modules, pillars, posts, wa } = useContent()

  const pillarSlugMap: Record<string, string> = {
    metabolism: 'metabolism',
    stoffwechsel: 'metabolism',
    m1: 'metabolism',
    movement: 'movement',
    biomechanics: 'movement',
    biomechanik: 'movement',
    m2: 'movement',
    'mental-performance': 'mental-performance',
    mental: 'mental-performance',
    mindset: 'mental-performance',
    m3: 'mental-performance',
  }
  const s = (slug || '').toLowerCase()
  const resolvedSlug = pillarSlugMap[s] || s
  const pillar = pillars.find((p) => p.slug === resolvedSlug || p.id === resolvedSlug)
  if (!pillar) return <Navigate to="/" replace />
  const related = modules.filter((m) => m.pillar === pillar.id).slice().sort(byTier)
  const relatedPosts = posts.filter((p) => p.pillar === pillar.id)
  const accent = pillar.id as Pillar
  const meta = pillarMeta[accent]

  const moodMap: Record<string, string> = {
    m1: '/images/moodboard/mood-kitchen.jpg',
    m2: '/images/michel-work-training.jpg',
    m3: '/images/moodboard/mood-focus.jpg',
  }
  const heroImage = moodMap[pillar.id] || '/images/moodboard/mood-kitchen.jpg'

  return (
    <Page>
      <div className="container-page mb-4">
        <BackLink fallback="/#start" />
      </div>

      {/* ─── HERO + SIGNALS ─── */}
      <Section tight className="grid gap-5 lg:grid-cols-3">
        <PhotoCard src={heroImage} alt={`${pillar.mark} ${pillar.name}`} priority accent={accent} className="min-h-[460px] lg:col-span-2">
          <PillarTag pillar={accent} className="w-fit" />
          <h1 className="font-display max-w-2xl text-balance text-4xl font-bold uppercase leading-[0.96] tracking-[-0.01em] sm:text-6xl">
            {pillar.name}. <span className={meta.text}>{pillar.title}</span>
          </h1>
          <p className="max-w-xl text-lg text-white/85">{pillar.subline}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black">
              <a
                href={contact.wa(isEn ? `Hi Michél, I'm interested in ${pillar.mark}.` : `Hallo Michél, ich interessiere mich für ${pillar.mark}.`)}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon /> {isEn ? 'Message me' : 'Schreib mir'}
              </a>
            </Button>
          </div>
        </PhotoCard>

        <InfoCard
          accent={accent}
          badge={isEn ? 'Core focus & signals' : 'Fokus & Körpersignale'}
          title={`${pillar.label} · ${t.signalsH}`}
          footer={<span className={meta.text}>{isEn ? '→ Solved in the 90-Day Trajectory' : '→ Gelöst im 90-Tage-Fahrplan'}</span>}
        >
          <p className="text-muted-foreground">{pillar.body}</p>
          <CheckList items={pillar.signals} />
        </InfoCard>
      </Section>

      <PillarStartContent pillarId={pillar.id} />

      {/* ─── MODULES ─── */}
      <Section>
        <SectionHeader
          accent={accent}
          eyebrow={isEn ? 'Offers' : 'Angebote'}
          title={
            pillar.id === 'm1'
              ? isEn ? 'The M¹ package' : 'Das M¹-Paket'
              : isEn ? `Matching Modules in Pillar ${pillar.mark}` : `Passende Module & Angebote in Säule ${pillar.mark}`
          }
          lead={
            pillar.id === 'm1'
              ? isEn
                ? 'These offers are parts of one package. The booking focus is the package. Each part can also be booked on its own.'
                : 'Diese Angebote sind Bausteine des gesamten M¹-Pakets. Der Schwerpunkt liegt auf dem Paket. Jeder Baustein ist auch einzeln buchbar.'
              : isEn
                ? 'Targeted interventions, structured protocols, and 1:1 coaching specifically engineered for this pillar.'
                : 'Gezielte Einzelbausteine, strukturierte Protokolle und 1:1 Betreuungen für messbare Resultate.'
          }
        />
        {related.length > 0 ? (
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
        ) : (
          <p className="text-muted-foreground">{t.noModules}</p>
        )}
      </Section>

      {/* ─── KNOWLEDGE ─── */}
      <Section className="grid gap-5 md:grid-cols-2">
        <InfoCard badge={isEn ? 'Physiological principles' : 'Biologische Logik'} title={t.scienceH}>
          <Accordion type="single" collapsible>
            {pillar.science.map((sc, idx) => (
              <AccordionItem key={sc.title} value={sc.title}>
                <AccordionTrigger className="gap-3 font-bold">
                  <span className="flex items-center gap-3">
                    <span className={`text-xs font-extrabold ${meta.text}`}>0{idx + 1}</span>
                    {sc.title}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{sc.text}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </InfoCard>

        <InfoCard badge={isEn ? 'Core tenets' : 'Leitprinzipien'} title={t.principlesH}>
          <Accordion type="single" collapsible>
            {pillar.principles.map((pr, idx) => (
              <AccordionItem key={pr.title} value={pr.title}>
                <AccordionTrigger className="gap-3 font-bold">
                  <span className="flex items-center gap-3">
                    <span className={`text-xs font-extrabold ${meta.text}`}>{isEn ? 'P' : 'P'}0{idx + 1}</span>
                    {pr.title}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{pr.text}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </InfoCard>

        <InfoCard badge={isEn ? 'Practice over theory' : 'Praxis-Erfahrung'} title={pillar.experience.title}>
          <blockquote className="border-l-4 border-primary pl-4 italic">„{pillar.experience.quote}“</blockquote>
          <BentoDisclosure
            title={isEn ? 'Deep Dive: Michél’s Case & Findings' : 'Hintergrund: Michéls Fall & Befund'}
            subtitle={isEn ? 'Bandscheibenvorfall C6/C7 and the systematic way back' : 'Bandscheibenvorfall C6/C7 und der Weg zurück'}
            className="bg-muted/40 shadow-none"
          >
            <p>{pillar.experience.text}</p>
          </BentoDisclosure>
        </InfoCard>

        <InfoCard badge={isEn ? 'Insights & journal' : 'Vertiefende Artikel'} title={t.blogMore}>
          {relatedPosts.length > 0 ? (
            <div className="flex flex-col gap-3">
              {relatedPosts.map((post) => (
                <PostRow
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  title={post.title}
                  meta={`${post.minutes} ${t.blogMin} · ${post.excerpt.slice(0, 60)}…`}
                />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">{isEn ? 'More insights in the journal.' : 'Weitere Artikel im Journal.'}</p>
          )}
        </InfoCard>
      </Section>

      <PillarFaq pillarId={pillar.id} />

      <CtaBand image="/images/moodboard/mood-mobility.jpg" title={`${t.ctaBefore} ${t.ctaGold} ${t.ctaAfter}`} lead={t.pillarCtaLead}>
        <Button asChild size="lg" className="h-13 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black">
          <a href={wa.talk} target="_blank" rel="noreferrer">
            <MessageCircle /> {t.ctaTalk}
          </a>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-13 rounded-none border-white/35 bg-transparent px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-white/10 hover:text-white">
          <a href={contact.cal} target="_blank" rel="noreferrer" data-cal-link="michelmeier/30min">
            {isEn ? 'Book 30-Min. Slot (Cal.com)' : '30 Min. Slot buchen (Cal.com)'} <ArrowRight />
          </a>
        </Button>
      </CtaBand>
    </Page>
  )
}
