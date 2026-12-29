import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLocale } from '../locale'
import { Button } from '@/components/ui/button'
import { Img } from '@/components/Img'
import { pillarMeta, type Pillar } from '@/components/site/primitives'

const pillarCards: { key: Pillar; img: string; de: string; en: string; altDe: string }[] = [
  { key: 'm1', img: '/images/moodboard/mood-kitchen-day@2x.jpg', de: 'Metabolismus & Zellenergie', en: 'Metabolism & Cellular Energy', altDe: 'M¹ Food – Metabolismus & Zellenergie' },
  { key: 'm2', img: '/images/michel-work-training.jpg', de: 'Biomechanik & Schmerzfreiheit', en: 'Biomechanics & Pain Freedom', altDe: 'M² Move – Biomechanik & Schmerzfreiheit' },
  { key: 'm3', img: '/images/moodboard/mood-books-day@2x.jpg', de: 'Mindset & neuronale Klarheit', en: 'Mindset & Neural Clarity', altDe: 'M³ Repeat – Mindset & neuronale Klarheit' },
]

export function Home() {
  const { lang } = useLocale()
  const isEn = lang === 'en'

  return (
    <main className="bg-background text-foreground">
      {/* ─── FULL-BLEED EDITORIAL HERO ─── */}
      <section className="relative isolate flex min-h-[calc(100svh-3.5rem)] flex-col justify-end overflow-hidden bg-neutral-950 text-white sm:min-h-[calc(100svh-4rem)]">
        <div className="absolute inset-0 -z-10 [&_img]:hero-img [&_img]:size-full [&_img]:object-cover [&_img]:object-[center_28%]">
          <Img src="/images/moodboard/mood-freeze@2x.jpg" alt="M³ Performance — Michél Meier" priority max />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-black/15" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />

        <div className="container-page pb-12 pt-20 sm:pb-24 sm:pt-28">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-primary">
            {isEn ? 'M³ PERFORMANCE · COHORT 01 STARTS JANUARY 4' : 'M³ PERFORMANCE · GRUPPE 01 STARTET AM 4. JANUAR'}
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-balance text-5xl font-bold uppercase leading-[0.94] tracking-[-0.01em] sm:text-7xl lg:text-8xl">
            {isEn ? (
              <>
                PERFORMANCE
                <br />
                <span className="text-white/60">THROUGH HEALTH.</span>
              </>
            ) : (
              <>
                LEISTUNG
                <br />
                <span className="text-white/60">DURCH GESUNDHEIT.</span>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            {isEn
              ? 'Metabolism. Biomechanics. Mindset. Personal training and 90-day performance coaching by Michél Meier.'
              : 'Stoffwechsel. Biomechanik. Mindset. Personal Training und 90-Tage-Coaching mit Michél Meier.'}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-13 w-full rounded-none bg-white px-8 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black sm:h-14 sm:w-auto"
            >
              <Link to="/90-tage-challenge">
                {isEn ? '90-Day Challenge — Jan 4' : '90-Tage-Challenge — 4. Jan'} <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-13 w-full rounded-none border-white/30 bg-transparent px-8 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-white/10 hover:text-white sm:h-14 sm:w-auto"
            >
              <Link to="/buchen">{isEn ? '1:1 Mentoring' : '1:1 Begleitung'}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ─── THE 3 PILLARS TRIPTYCH ─── */}
      <section id="pillars" className="py-14 sm:py-24">
        <div className="container-page">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
                {isEn ? 'THE SYSTEM' : 'DAS SYSTEM'}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
                {isEn ? 'Three Pillars. One Standard.' : 'Drei Säulen. Ein System.'}
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              {isEn
                ? 'Choose the pillar where your bottleneck sits — or run all three together in the 90-Day Challenge.'
                : 'Starte bei deinem größten Engpass — oder verbinde alle drei Säulen in der 90-Tage-Challenge.'}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {pillarCards.map((p) => {
              const m = pillarMeta[p.key]
              return (
                <Link
                  key={p.key}
                  to={m.to}
                  className="group relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden bg-neutral-950 p-6 text-white sm:min-h-[460px] sm:p-7"
                >
                  <div className="absolute inset-0 -z-10 [&_img]:editorial-img [&_img]:size-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105">
                    <Img src={p.img} alt={p.altDe} />
                  </div>
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
                    {m.sup} · {m.name}
                  </span>
                  <h3 className="mt-2 text-3xl font-extrabold tracking-tight">{m.name}</h3>
                  <p className="mt-1 text-sm text-white/75">{isEn ? p.en : p.de}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-white">
                    {isEn ? 'Explore' : 'Entdecken'}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA BAND ─── */}
      <section className="bg-neutral-950 py-20 text-white sm:py-24">
        <div className="container-page flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-primary">
              {isEn ? 'FIRST GROUP · JANUARY 4 · €99/MONTH' : '1. GRUPPE · 4. JANUAR · 99 €/MONAT'}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
              {isEn ? 'Ready to raise your standard?' : 'Bereit für deinen neuen Standard?'}
            </h2>
          </div>
          <Button
            asChild
            size="lg"
            className="h-14 shrink-0 rounded-none bg-white px-8 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-primary hover:text-black"
          >
            <Link to="/90-tage-challenge">
              {isEn ? 'Reserve Jan 4 Spot' : 'Platz für 4. Januar sichern'} <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
