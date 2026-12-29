import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, Clock, MessageCircle } from 'lucide-react'
import { BackLink } from '../components/BackLink'
import { useUi } from '../copy'
import { useLocale } from '../locale'
import { useContent } from '../useContent'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  CtaBand,
  InfoCard,
  ModuleTile,
  Page,
  PhotoCard,
  PillarTag,
  Section,
  SectionHeader,
  type Pillar,
} from '@/components/site/primitives'

function formatDate(iso: string, lang: string) {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${iso}T00:00:00`))
}

export function Article() {
  const { slug } = useParams()
  const t = useUi()
  const { lang } = useLocale()
  const isEn = lang === 'en'
  const { contact, pillars, posts, wa } = useContent()
  const post = posts.find((p) => p.slug === slug)
  if (!post) return <Navigate to="/blog" replace />
  const pillar = pillars.find((p) => p.id === post.pillar)
  const accent = (pillar && ['m1', 'm2', 'm3'].includes(pillar.id) ? pillar.id : undefined) as Pillar | undefined
  const related = posts.filter((p) => p.pillar === post.pillar && p.slug !== post.slug)

  return (
    <Page>
      <div className="container-page mb-4">
        <BackLink fallback="/blog" />
      </div>

      {/* ─── HERO + PILLAR CONTEXT ─── */}
      <Section tight className="grid gap-5 lg:grid-cols-3">
        <PhotoCard
          src={post.image.replace('.webp', '.jpg')}
          alt={post.title}
          priority
          accent={accent}
          className="min-h-[440px] lg:col-span-2"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/85">
            {accent && <PillarTag pillar={accent} />}
            <span>{formatDate(post.date, lang)}</span>
            <span className="inline-flex items-center gap-1">
              · <Clock className="size-3.5" /> {post.minutes} {t.blogMin} {isEn ? 'read' : 'Lesezeit'}
            </span>
          </div>
          <h1 className="font-display max-w-2xl text-balance text-3xl font-bold uppercase leading-[0.98] tracking-[-0.01em] sm:text-5xl">
            {post.title}
          </h1>
          <p className="max-w-xl text-base text-white/85 sm:text-lg">{post.excerpt}</p>
        </PhotoCard>

        {pillar ? (
          <InfoCard
            accent={accent}
            badge={isEn ? 'System pillar' : 'Säulen-Kontext'}
            title={`${pillar.mark} · ${pillar.name}`}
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
        ) : (
          <InfoCard badge="M³ Journal" title={t.blog}>
            <p className="text-muted-foreground">{t.blogLead}</p>
          </InfoCard>
        )}
      </Section>

      {/* ─── ARTICLE BODY ─── */}
      <Section>
        <article className="mx-auto max-w-3xl border bg-card p-6 sm:p-12">
          <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:font-extrabold prose-headings:tracking-tight prose-p:leading-relaxed">
            {post.sections.map((block) => {
              const heading = 'h' in block ? block.h : undefined
              return (
                <div key={heading ?? block.p.slice(0, 24)} className="mb-8 last:mb-0">
                  {heading && <h2>{heading}</h2>}
                  <p>{block.p}</p>
                </div>
              )
            })}
          </div>

          <Separator className="my-8" />

          <div className="flex flex-wrap gap-3">
            {pillar && (
              <Button asChild className="rounded-none bg-foreground text-xs font-extrabold uppercase tracking-[0.16em] text-background hover:bg-primary hover:text-black">
                <Link to={`/${pillar.slug}`}>
                  {pillar.mark} · {pillar.name} {isEn ? 'deep dive' : 'vertiefen'} <ArrowRight />
                </Link>
              </Button>
            )}
            <Button asChild variant="outline" className="rounded-none text-xs font-extrabold uppercase tracking-[0.16em]">
              <Link to="/blog">{t.blogAll}</Link>
            </Button>
          </div>
        </article>
      </Section>

      {/* ─── RELATED POSTS ─── */}
      {related.length > 0 && (
        <Section>
          <SectionHeader
            accent={accent}
            eyebrow={isEn ? 'Read next' : 'Weiterlesen'}
            title={t.blogRelated}
            lead={
              isEn
                ? 'More relevant insights and protocols from this pillar.'
                : 'Weitere vertiefende Artikel und Protokolle aus dieser Säule.'
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ModuleTile
                key={item.slug}
                to={`/blog/${item.slug}`}
                image={item.image}
                title={item.title}
                kicker={item.excerpt}
                meta={`${item.minutes} ${t.blogMin}`}
                cta={`${formatDate(item.date, lang)} · ${t.blogRead}`}
                accent={accent}
              />
            ))}
          </div>
        </Section>
      )}

      <CtaBand
        image="/images/moodboard/mood-pushup.jpg"
        title={`${t.ctaBefore} ${t.ctaGold} ${t.ctaAfter}`}
        lead={t.pillarCtaLead}
      >
        <Button asChild size="lg" className="h-13 rounded-none bg-white px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black">
          <a href={wa.talk} target="_blank" rel="noreferrer">
            <MessageCircle /> {t.ctaTalk}
          </a>
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="h-13 rounded-none border-white/35 bg-transparent px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-white/10 hover:text-white"
        >
          <a href={contact.cal} target="_blank" rel="noreferrer" data-cal-link="michelmeier/30min">
            {isEn ? 'Book 30-Min. Slot (Cal.com)' : '30 Min. Slot buchen (Cal.com)'} <ArrowRight />
          </a>
        </Button>
      </CtaBand>
    </Page>
  )
}
