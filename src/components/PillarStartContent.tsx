import { Check } from 'lucide-react'
import { Img } from './Img'
import { useLocale } from '../locale'
import { useContent } from '../useContent'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { InfoCard, Section, SectionHeader, type Pillar } from '@/components/site/primitives'
import { cn } from '@/lib/utils'

const asPillar = (id: string) => (['m1', 'm2', 'm3'].includes(id) ? (id as Pillar) : undefined)

export function CheckList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-col gap-2.5', className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
            <Check className="size-3.5" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Image + copy card (used for "when this pillar comes first" and proofs). */
function IlluCard({ image, badge, title, text, accent, wide }: { image: string; badge?: string; title: string; text: string; accent?: Pillar; wide?: boolean }) {
  const portrait = /michel-trainer|aud-exec/.test(image)
  return (
    <InfoCard accent={accent} className={cn('p-0 sm:p-0', wide && 'md:flex-row md:items-stretch')}>
      <div
        className={cn(
          'overflow-hidden bg-muted [&_img]:size-full [&_img]:object-cover',
          wide ? 'aspect-[16/9] md:aspect-auto md:w-2/5' : 'aspect-[16/9]',
          portrait && '[&_img]:object-top',
        )}
      >
        <Img src={image} alt="" />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-3 p-6 sm:p-8">
        {badge && <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">{badge}</span>}
        <h3 className="text-xl font-extrabold">{title}</h3>
        <p className="text-muted-foreground">{text}</p>
      </div>
    </InfoCard>
  )
}

export function PillarStartContent({ pillarId }: { pillarId: string }) {
  const { lang } = useLocale()
  const isEn = lang === 'en'
  const { audience, audits, compass, startProof } = useContent()
  const audit = audits.find((item) => item.id === pillarId)
  const entry = compass.find((item) => item.id === pillarId)
  const people = audience.filter((item) => item.pillar === pillarId)
  const proofs = startProof.filter((item) => item.pillar === pillarId)
  const accent = asPillar(pillarId)

  if (!audit) return null

  return (
    <>
      <Section id="einstieg" tight className="grid gap-5 md:grid-cols-2">
        <InfoCard badge={audit.badge} title={audit.title} accent={accent}>
          <p className="text-muted-foreground">{audit.text}</p>
          <p className="font-bold">{audit.focus}</p>
          <div className="mt-auto rounded-xl bg-muted/60 p-4">
            <p className="mb-3 text-sm font-extrabold">{isEn ? 'Audit scope and outcomes' : 'Prüffelder und Ziel-Outcomes'}</p>
            <CheckList items={audit.points} />
          </div>
        </InfoCard>

        {entry && (
          <IlluCard image={entry.image} badge={isEn ? 'When this pillar comes first' : 'Wann diese Säule zuerst kommt'} title={entry.title} text={entry.text} />
        )}
      </Section>

      {proofs.length > 0 && (
        <Section tight className="grid gap-5">
          {proofs.map((proof) => (
            <IlluCard key={proof.title} image={proof.image} title={proof.title} text={proof.text} wide />
          ))}
        </Section>
      )}

      {people.length > 0 && (
        <Section>
          <SectionHeader
            accent={accent}
            eyebrow={isEn ? 'Profiles and practice' : 'Zielgruppen und Praxis'}
            title={isEn ? 'Who this pillar is built for.' : 'Für wen diese Säule gebaut ist.'}
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {people.map((person) => (
              <article key={person.title} className="flex flex-col gap-4 border bg-card p-6">
                <div className="flex items-center gap-4">
                  <div className="size-16 shrink-0 overflow-hidden rounded-full ring-2 ring-primary/40 [&_img]:size-full [&_img]:object-cover">
                    <Img src={person.image} alt={person.persona || person.title} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{person.persona}</span>
                    <h3 className="font-extrabold leading-snug">{person.title}</h3>
                  </div>
                </div>
                <Accordion type="single" collapsible>
                  <AccordionItem value="chat" className="border-t border-b-0">
                    <AccordionTrigger className="text-sm font-bold">{isEn ? 'Case dialogue' : 'Praxis-Dialog'}</AccordionTrigger>
                    <AccordionContent className="flex flex-col gap-3">
                      <p className="max-w-[90%] rounded-2xl rounded-bl-sm bg-muted p-3 text-sm">{person.dailyLife}</p>
                      <p className="ml-auto max-w-[90%] rounded-2xl rounded-br-sm bg-primary/15 p-3 text-sm">{person.approach}</p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </article>
            ))}
          </div>
        </Section>
      )}
    </>
  )
}

export function PillarFaq({ pillarId }: { pillarId: string }) {
  const { lang } = useLocale()
  const isEn = lang === 'en'
  const { faqs } = useContent()
  const questions = faqs.filter((item) => item.pillar === pillarId || item.pillar === 'all')

  if (questions.length === 0) return null

  return (
    <Section id="faq">
      <div className="grid gap-8 lg:grid-cols-3">
        <SectionHeader eyebrow="FAQ" title={isEn ? 'Questions about this pillar' : 'Fragen zu dieser Säule'} className="lg:sticky lg:top-24 lg:self-start" />
        <Accordion type="single" collapsible className="border-t lg:col-span-2">
          {questions.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger className="text-base font-bold">{item.q}</AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  )
}
