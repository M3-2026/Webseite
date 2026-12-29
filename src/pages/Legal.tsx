import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { BackLink } from '../components/BackLink'
import { useUi } from '../copy'
import { legal } from '../legal'
import { useLocale } from '../locale'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Page, Section, SectionHeader } from '@/components/site/primitives'

type Kind = 'imprint' | 'privacy'

export function Imprint() {
  return <LegalPage kind="imprint" />
}

export function Privacy() {
  return <LegalPage kind="privacy" />
}

function LegalPage({ kind }: { kind: Kind }) {
  const { lang } = useLocale()
  const t = useUi()
  const page = legal[lang][kind]
  const other = kind === 'imprint' ? { to: '/datenschutz', label: t.privacy } : { to: '/impressum', label: t.imprint }

  return (
    <Page>
      <div className="container-page mb-4">
        <BackLink fallback="/" />
      </div>

      <Section tight>
        <div className="mx-auto max-w-3xl">
          <SectionHeader
            as="h1"
            eyebrow={lang === 'en' ? 'Legal' : 'Rechtliches'}
            title={page.title}
            lead={page.lead}
          />
          <div className="border bg-card p-6 sm:p-10">
            <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:font-extrabold prose-headings:tracking-tight">
              {page.sections.map((block) => (
                <article key={block.h} className="mb-8 last:mb-0">
                  <h2>{block.h}</h2>
                  {block.p.map((text) => (
                    <p key={text.slice(0, 48)}>{text}</p>
                  ))}
                </article>
              ))}
            </div>
            <Separator className="my-8" />
            <Button asChild variant="outline" className="rounded-none text-xs font-extrabold uppercase tracking-[0.16em]">
              <Link to={other.to}>
                {other.label} <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </Section>
    </Page>
  )
}
