import { useState } from 'react'
import { Check } from 'lucide-react'
import { BackLink } from '../components/BackLink'
import { BentoDisclosure } from '../components/BentoDisclosure'
import { PillarFaq, PillarStartContent, CheckList } from '../components/PillarStartContent'
import { useUi } from '../copy'
import { useLocale } from '../locale'
import { useContent } from '../useContent'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  CardBadge,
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
} from '@/components/site/primitives'
import { cn } from '@/lib/utils'

function NumberedAccordion({ items, prefix }: { items: readonly { readonly title: string; readonly text: string }[]; prefix: string }) {
  return (
    <Accordion type="single" collapsible>
      {items.map((it, idx) => (
        <AccordionItem key={it.title} value={it.title}>
          <AccordionTrigger className="font-bold">
            <span className="flex items-center gap-3">
              <span className="text-xs font-extrabold text-m3">
                {prefix}0{idx + 1}
              </span>
              {it.title}
            </span>
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground">{it.text}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export function MentalPage() {
  const t = useUi()
  const { lang } = useLocale()
  const isEn = lang === 'en'
  const { contact, modules, pillars, posts } = useContent()
  const pillar = pillars.find((p) => p.id === 'm3')!
  const related = modules.filter((m) => m.pillar === 'm3')
  const relatedPosts = posts.filter((p) => p.pillar === 'm3')
  const prompts = 'prompts' in pillar ? pillar.prompts : []
  const [activePrompt, setActivePrompt] = useState<number>(0)
  const waHref = contact.wa(isEn ? `Hi Michél, I'm interested in ${pillar.mark}.` : `Hallo Michél, ich interessiere mich für ${pillar.mark}.`)

  return (
    <Page>
      <div className="container-page mb-4">
        <BackLink fallback="/#start" />
      </div>

      {/* ─── HERO + SIGNALS ─── */}
      <Section tight className="grid gap-5 lg:grid-cols-3">
        <PhotoCard
          src="/images/moodboard/mood-books-day@2x.jpg"
          alt="Bücher über gesundes Leben: Schlaf, Ernährung, Bewegung, Alltag"
          priority
          accent="m3"
          className="min-h-[460px] lg:col-span-2"
        >
          <PillarTag pillar="m3" className="w-fit" />
          <h1 className="font-display max-w-2xl text-balance text-4xl font-bold uppercase leading-[0.96] tracking-[-0.01em] sm:text-6xl">
            {pillar.name}. <span className="text-m3">{pillar.title}</span>
          </h1>
          <p className="max-w-xl text-lg text-white/85">{pillar.subline}</p>
          <div className="mt-3">
            <Button asChild size="lg" className="h-12 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black">
              <a href={waHref} target="_blank" rel="noreferrer">
                <WhatsAppIcon /> {isEn ? 'Message me' : 'Schreib mir'}
              </a>
            </Button>
          </div>
        </PhotoCard>

        <InfoCard
          accent="m3"
          badge={isEn ? 'Neuro-stress profile' : 'Neuronale Resilienz'}
          title={`${pillar.label} · ${t.mentalSignalsH}`}
          footer={<span className="text-m3">{isEn ? '→ Mindset trained like physical muscle' : '→ Trainiert wie ein biologischer Muskel'}</span>}
        >
          <p className="text-muted-foreground">{pillar.body}</p>
          <CheckList items={pillar.signals} />
        </InfoCard>
      </Section>

      <PillarStartContent pillarId="m3" />

      {/* ─── DRILL ─── */}
      {prompts.length > 0 && (
        <Section>
          <SectionHeader accent="m3" eyebrow="Drill" title={t.mentalDrillH} lead={t.mentalDrillLead} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {prompts.map((p, idx) => {
              const sel = activePrompt === idx
              return (
                <button
                  key={p.q}
                  type="button"
                  onClick={() => setActivePrompt(idx)}
                  aria-pressed={sel}
                  className={cn(
                    'flex min-h-40 flex-col justify-between gap-4 border p-5 text-left transition-colors',
                    sel ? 'border-m3 bg-m3 text-white' : 'bg-card hover:border-foreground/40',
                  )}
                >
                  <div>
                    <span className={cn('text-[11px] font-extrabold tracking-[0.12em]', sel ? 'text-white/70' : 'text-m3')}>PROMPT 0{idx + 1}</span>
                    <h3 className="mt-2 font-bold leading-snug">{p.q}</h3>
                  </div>
                  <span className={cn('inline-flex items-center gap-1.5 text-xs font-bold', sel ? 'text-white' : 'text-muted-foreground')}>
                    {sel ? (
                      <>
                        <Check className="size-3.5" /> {isEn ? 'Active reflection' : 'Ausgewählt'}
                      </>
                    ) : isEn ? 'Reflect on this →' : 'Ansehen →'}
                  </span>
                </button>
              )
            })}
          </div>
          {prompts[activePrompt] && (
            <div key={activePrompt} className="mt-5 animate-rise border border-m3/40 bg-m3-soft p-6 sm:p-8">
              <CardBadge accent="m3">{isEn ? 'System impulse & protocol' : 'M³ System-Impuls'}</CardBadge>
              <h3 className="mt-3 text-xl font-extrabold">{prompts[activePrompt].q}</h3>
              <p className="mt-2 text-muted-foreground">{prompts[activePrompt].hint}</p>
            </div>
          )}
        </Section>
      )}

      {/* ─── MODULES ─── */}
      {related.length > 0 && (
        <Section>
          <SectionHeader
            accent="m3"
            eyebrow={isEn ? 'Offers' : 'Angebote'}
            title={isEn ? 'Matching Mental Performance Modules' : 'Passende Module in M³ Mindset & Mental Performance'}
            lead={
              isEn
                ? 'Targeted modules for decision architecture, sleep optimization, and system hold.'
                : 'Gezielte Formate für Entscheidungsarchitektur, Schlaf-Impulse und langfristiges System Hold.'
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
                accent="m3"
              />
            ))}
          </div>
        </Section>
      )}

      {/* ─── KNOWLEDGE ─── */}
      <Section className="grid gap-5 md:grid-cols-2">
        <InfoCard badge={isEn ? 'Neuro-physiology' : 'Neuro-Physiologie'} title={t.mentalScienceH}>
          <NumberedAccordion items={pillar.science} prefix="" />
        </InfoCard>
        <InfoCard badge={isEn ? 'Operating rules' : 'M³ Mindset-Regeln'} title={t.mentalPrinciplesH}>
          <NumberedAccordion items={pillar.principles} prefix={isEn ? 'R' : 'R'} />
        </InfoCard>
        <InfoCard badge={isEn ? 'Real life resilience' : 'Alltags-Resilienz'} title={pillar.experience.title}>
          <blockquote className="border-l-4 border-m3 pl-4 italic">„{pillar.experience.quote}“</blockquote>
          <BentoDisclosure
            title={isEn ? 'Deep Dive: Real Life Codex' : 'Hintergrund: Praxis-Codex & Methodik'}
            subtitle={isEn ? 'High pressure leadership & decision economy' : 'Führung unter Druck & Entscheidungsökonomie'}
            className="bg-muted/40 shadow-none"
          >
            <p>{pillar.experience.text}</p>
          </BentoDisclosure>
        </InfoCard>
        <InfoCard badge={isEn ? 'Insights & journal' : 'Vertiefende Artikel'} title={t.blogMore}>
          {relatedPosts.length > 0 ? (
            <div className="flex flex-col gap-3">
              {relatedPosts.map((post) => (
                <PostRow key={post.slug} to={`/blog/${post.slug}`} title={post.title} meta={`${post.minutes} ${t.blogMin} · ${post.excerpt.slice(0, 60)}…`} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">{isEn ? 'More insights in the journal.' : 'Weitere Artikel im Journal.'}</p>
          )}
        </InfoCard>
      </Section>

      <PillarFaq pillarId="m3" />

      <CtaBand image="/images/moodboard/mood-pushup.jpg" title={`${t.ctaBefore} ${t.ctaGold} ${t.ctaAfter}`} lead={t.pillarCtaLead}>
        <Button asChild size="lg" className="h-13 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black">
          <a href={waHref} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> {isEn ? 'Message me' : 'Schreib mir'}
          </a>
        </Button>
      </CtaBand>
    </Page>
  )
}
