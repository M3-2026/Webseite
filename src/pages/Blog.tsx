import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { BackLink } from '../components/BackLink'
import { CheckList } from '../components/PillarStartContent'
import { useUi } from '../copy'
import { useLocale } from '../locale'
import { useContent } from '../useContent'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  CtaBand,
  InfoCard,
  ModuleTile,
  Page,
  PhotoCard,
  PillarTag,
  Section,
  pillarMeta,
  type Pillar,
} from '@/components/site/primitives'

function formatDate(iso: string, lang: string) {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${iso}T00:00:00`))
}

export function Blog() {
  const t = useUi()
  const { lang } = useLocale()
  const isEn = lang === 'en'
  const { contact, pillars, posts } = useContent()
  const [filter, setFilter] = useState<string>('all')

  const topics = isEn
    ? ['M¹ Metabolism & Cellular Energy', 'M² Biomechanics & Fascial Chains', 'M³ Decision Economy & Deep Sleep']
    : ['M¹ Stoffwechsel & Zellenergie', 'M² Biomechanik & Faszienketten', 'M³ Entscheidungsökonomie & Tiefschlaf']

  const visiblePillars = filter === 'all' ? pillars : pillars.filter((p) => p.id === filter)

  return (
    <Page>
      <div className="container-page mb-4">
        <BackLink fallback="/" home={false} />
      </div>

      {/* ─── HERO + EDITORIAL ─── */}
      <Section tight className="grid gap-5 lg:grid-cols-3">
        <PhotoCard
          src="/images/moodboard/mood-focus.jpg"
          alt="M³ Performance Journal"
          priority
          className="min-h-[440px] lg:col-span-2"
        >
          <h1 className="font-display max-w-2xl text-balance text-4xl font-bold uppercase leading-[0.96] tracking-[-0.01em] sm:text-6xl">{t.blogH}</h1>
          <p className="max-w-xl text-lg text-white/85">{t.blogLead}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black">
              <Link to="/buchen">
                {t.bookMichel} <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-none border-white/35 bg-transparent px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-white/10 hover:text-white"
            >
              <a href={contact.cal} target="_blank" rel="noreferrer" data-cal-link="michelmeier/30min">
                <Calendar className="size-4" />
                {isEn ? 'Book 30-Min. Slot (Cal.com)' : '30 Min. Slot buchen (Cal.com)'}
              </a>
            </Button>
          </div>
        </PhotoCard>

        <InfoCard
          badge={isEn ? 'Deep dives & science' : 'Wissen aus der Praxis'}
          title={isEn ? 'No Theory. Biological Logic.' : 'Kein Hype. Reine Biologie.'}
          footer={
            <span className="inline-flex items-center gap-1.5 text-gold">
              <Clock className="size-4" />
              {isEn ? 'Read in 3–5 minutes' : 'Lesedauer 3–5 Minuten pro Artikel'}
            </span>
          }
        >
          <p className="text-muted-foreground">
            {isEn
              ? 'In-depth essays and protocols breaking down metabolism, fascia architecture, and decision resilience:'
              : 'Fundierte Einblicke und konkrete Handlungsmuster zu Stoffwechsel, Biomechanik und mentaler Klarheit:'}
          </p>
          <CheckList items={topics} />
        </InfoCard>
      </Section>

      {/* ─── FILTER TABS ─── */}
      <Section tight className="pb-2">
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList className="h-auto flex-wrap gap-0 rounded-none border bg-transparent p-0">
            <TabsTrigger value="all" className="rounded-none border-r px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.16em] data-[state=active]:bg-foreground data-[state=active]:text-background">
              {isEn ? 'All Pillars' : 'Alle Säulen'}
            </TabsTrigger>
            {pillars.map((p) => {
              const m = pillarMeta[p.id as Pillar]
              return (
                <TabsTrigger key={p.id} value={p.id} className="rounded-none border-r px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.16em] last:border-r-0 data-[state=active]:bg-foreground data-[state=active]:text-background">
                  <span className={m.text}>{m.sup}</span>&nbsp;{m.name}
                </TabsTrigger>
              )
            })}
          </TabsList>
        </Tabs>
      </Section>

      {/* ─── PILLAR JOURNAL GROUPS ─── */}
      {visiblePillars.map((pillar) => {
        const group = posts.filter((p) => p.pillar === pillar.id)
        const accent = pillar.id as Pillar
        return (
          <Section key={pillar.id}>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <PillarTag pillar={accent} className="w-fit" />
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {pillar.name} · {pillar.title}
                </h2>
                <p className="max-w-2xl text-muted-foreground">{pillar.lead}</p>
              </div>
              <Button asChild variant="outline" className="rounded-none text-xs font-extrabold uppercase tracking-[0.16em]">
                <Link to={`/${pillar.slug}`}>
                  {t.blogPillar} <ArrowRight />
                </Link>
              </Button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.map((post) => (
                <ModuleTile
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  image={post.image}
                  title={post.title}
                  kicker={post.excerpt}
                  meta={`${post.minutes} ${t.blogMin}`}
                  cta={`${formatDate(post.date, lang)} · ${t.blogRead}`}
                  accent={accent}
                />
              ))}
            </div>
          </Section>
        )
      })}

      <CtaBand
        image="/images/moodboard/mood-elevate.jpg"
        title={isEn ? 'From Knowledge to Application.' : 'Vom Wissen zur Umsetzung.'}
        lead={
          isEn
            ? 'Start your 360° read on the matching pillar, or schedule a 20–30 min intro call with Michél.'
            : 'Starte auf der passenden Säule oder sprich direkt mit Michél.'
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
